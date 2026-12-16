# Changed — Bundle Modifications Report (Part 014 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `14 / 83` (**302** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (134 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 111. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1154-L1155` → after: `L11691-L11714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11691-L11714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11691-L11714) · [Before (L1154-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1154-L1155)

```diff
-       const FD = UD;
-       return UD = void 0, null !== (JD = uD(DD)) && void 0 !== JD ? JD : FD
+       let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const wI = (0, mI.r)(iI),
+         MI = (0, pI.i)(wI);
+       if (null === MI) return null;
+       if ((null === (JI = EI) || void 0 === JI ? void 0 : JI.config) !== MI || EI.state.hasHyperRank !== II || gI !== (0, mI.c)()) {
+         gI = (0, mI.c)();
+         const JI = {
+           seasonId: MI.seasonId,
+           seasonNumber: MI.seasonNumber,
+           xp: 0,
+           endsInMs: MI.endsAtMs - wI,
+           claimEndsInMs: MI.endsAtMs + MI.claimGraceMs - wI,
+           hasHyperRank: II,
+           claimedFree: [],
+           claimedHyper: [],
+           xpBoost: null
+ ... (8 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1159-L1163` → after: `L11727-L11728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11727-L11728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11727-L11728) · [Before (L1159-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1159-L1163)

```diff
-       try {
-         const JD = uD(DD);
-         void 0 !== JD && (UD = JD, (0, sD.f)((0, kD.p)(JD.reason, JD.message)))
-       } catch (JD) {
-         console.warn("Couldn't keep the WebGPU loss's cause", JD)
+       rI = null === II ? null : {
+         ...II
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1168-L1173` → after: `L11733-L11736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11733-L11736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11733-L11736) · [Before (L1168-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1168-L1173)

```diff
-       var JD;
-       const FD = null === DD || void 0 === DD || null === (JD = DD.B_) || void 0 === JD ? void 0 : JD.call(DD),
-         kD = null === DD || void 0 === DD ? void 0 : DD.e_();
-       if (void 0 === kD) return;
-       const sD = new Error(kD);
-       return void 0 !== FD && (sD.reason = FD), sD
+       return null === rI ? II : {
+         horizontal: Math.min(II.horizontal, rI.horizontal),
+         vertical: Math.min(II.vertical, rI.vertical)
+       }
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1177-L1181` → after: `L11740-L11741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11740-L11741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11740-L11741) · [Before (L1177-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1177-L1181)

```diff
-       return DD instanceof Error ? DD : void 0
-     }
- 
-     function zD(DD, JD) {
-       return "lost" !== DD && "frames_refused" !== DD ? {} : (0, kD.p)("frames_refused" === DD ? DD : null === JD || void 0 === JD ? void 0 : JD.reason, null === JD || void 0 === JD ? void 0 : JD.message)
+       const [JI, iI] = (0, pI.e)(II);
+       return null === rI ? [JI, iI] : [Math.max(II[0], Math.min(JI, rI.horizontal)), Math.max(II[1], Math.min(iI, rI.vertical))]
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1184-L1217` → after: `L11744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11744) · [Before (L1184-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1184-L1217)

```diff
-   41476: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD,
-       d: () => UD
-     });
-     var kD = FD(41482);
-     const sD = new WeakSet;
-     const UD = {
-         webgpu: async () => (function() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === DD || sD.has(DD.prototype)) return;
-           sD.add(DD.prototype);
-           const JD = DD.prototype.requestDevice;
-           DD.prototype.requestDevice = function(DD) {
-             var FD;
-             const sD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.requiredLimits) && void 0 !== FD ? FD : {},
- ... (18 more removed lines; see GitHub link above)
+   38894: (II, JI, iI) => {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1219` → after: `L11746-L11747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11746-L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11746-L11747) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1219)

```diff
-       e: () => pD
+       b: () => gI,
+       f: () => wI
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1221-L1225` → after: `L11749-L11752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11749-L11752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11749-L11752) · [Before (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1221-L1225)

```diff
-     var kD = FD(905),
-       sD = FD(105),
-       UD = FD(786);
-     const xD = new Set(["android", "ios"]);
-     let dD = null;
+     var pI = iI(12);
+     const rI = 24,
+       mI = "farNametags",
+       EI = 1e5;
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1228-L1249` → after: `L11755-L11756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11755-L11756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11755-L11756) · [Before (L1228-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1228-L1249)

```diff
-       return dD ??= function() {
-         let DD = null;
-         try {
-           var JD, FD, sD;
-           const xD = document.createElement("canvas"),
-             dD = {
-               powerPreference: UD.d
-             };
-           if (DD = null !== (JD = xD.getContext("webgl2", dD)) && void 0 !== JD ? JD : xD.getContext("webgl", dD), !DD) return null;
-           const uD = DD.getExtension("WEBGL_debug_renderer_info");
-           if (!uD) return "unknown";
-           const pD = String(null !== (FD = DD.getParameter(uD.UNMASKED_RENDERER_WEBGL)) && void 0 !== FD ? FD : "");
-           return "" === pD ? "unknown" : (0, kD.m)(String(null !== (sD = DD.getParameter(uD.UNMASKED_VENDOR_WEBGL)) && void 0 !== sD ? sD : ""), pD)
-         } catch {
-           return null
-         } finally {
- ... (6 more removed lines; see GitHub link above)
+       var II;
+       return null === (II = pI.d.get("showDistantNametags")) || void 0 === II || II
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1252-L1258` → after: `L11759-L11765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11759-L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11759-L11765) · [Before (L1252-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1252-L1258)

```diff
-     function pD(DD) {
-       const JD = (0, sD.pageOperatingSystem)();
-       return null === JD ? null : function(DD, JD, FD) {
-         const sD = "software_adapter" === DD.reason ? null : DD.adapter,
-           UD = null === sD || "" === sD.vendor ? null : (0, kD.i)(sD.vendor, sD.architecture);
-         return null !== UD && "other_intel" !== UD ? UD : xD.has(JD) ? null : FD()
-       }(DD, JD, uD)
+     function wI() {
+       var II;
+       return null !== (II = function() {
+         const II = new URLSearchParams(window.location.search).get(mI),
+           JI = null === II || "" === II ? NaN : Number(II);
+         return Number.isFinite(JI) && JI >= 0 ? Math.min(JI, EI) : null
+       }()) && void 0 !== II ? II : gI() ? 0 : rI
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1261` → after: `L11768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11768) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1261)

```diff
-   38580: (DD, JD, FD) => {
+   38906: (II, JI, iI) => {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1264-L1265` → after: `L11771-L11772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11771-L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11771-L11772) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1264-L1265)

```diff
-       i: () => zD,
-       m: () => pD
+       g: () => uI,
+       k: () => MI
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1267-L1270` → after: `L11774-L11777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11774-L11777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11774-L11777) · [Before (L1267-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1267-L1270)

```diff
-     var kD = FD(905),
-       sD = FD(105),
-       UD = FD(777),
-       xD = FD(1028);
+     var pI = iI(991),
+       rI = iI(114),
+       mI = iI(836),
+       EI = iI(1082);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1279` → after: `L11786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11786) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1279)

```diff
-         if ((0, xD.d)("webgl_default")) return;
+         if ((0, EI.c)("webgl_default")) return;
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1282-L1283` → after: `L11789-L11790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11789-L11790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11789-L11790) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1282-L1283)

```diff
-       const FD = (0, kD.q)();
-       return null !== FD && DD.has(FD) ? DD => (0, kD.o)((0, UD.c)(DD).vendor, FD) : void 0
+       const iI = (0, pI.n)();
+       return null !== iI && II.has(iI) ? II => (0, pI.k)((0, mI.c)(II).vendor, iI) : void 0
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1294` → after: `L11801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11801) · [Before (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1294)

```diff
-         const FD = await (0, UD.j)(JD, {
+         const iI = await (0, mI.i)(JI, {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1298` → after: `L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11805) · [Before (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1298)

```diff
-         return "string" !== typeof FD && FD.compatibility && !(0, UD.f)(FD.adapter)
+         return "string" !== typeof iI && iI.compatibility && !(0, mI.g)(iI.adapter)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1304` → after: `L11811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11811) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1304)

```diff
-   41437: (DD, JD, FD) => {
+   39130: (II, JI, iI) => {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1306-L1307` → after: `L11813-L11814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11813-L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11813-L11814) · [Before (L1306-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1306-L1307)

```diff
-       c: () => dD,
-       f: () => uD
+       d: () => rI,
+       e: () => EI
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1309-L1310` → after: `L11816-L11996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11816-L11996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11816-L11996) · [Before (L1309-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1309-L1310)

```diff
-     var kD = FD(786);
-     let sD = !1;
+     const pI = [{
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
+ ... (165 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1312-L1322` → after: `L11998-L12018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11998-L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L11998-L12018) · [Before (L1312-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1312-L1322)

```diff
-     function UD() {
-       let DD = null;
-       try {
-         return DD = document.createElement("canvas").getContext("webgl2"), null !== DD
-       } catch {
-         return !1
-       } finally {
-         try {
-           var JD, FD;
-           null === (JD = DD) || void 0 === JD || null === (FD = JD.getExtension("WEBGL_lose_context")) || void 0 === FD || FD.loseContext()
-         } catch {}
+     function rI(II) {
+       let JI, iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof II) {
+         if (!Number.isFinite(II)) return "0";
+         if (Math.abs(II) < 100) {
+           const JI = II < 0 ? "-" : "",
+             iI = Math.abs(II);
+           return iI >= 10 ? `${JI}${iI.toFixed(1).replace(/\.0$/,"")}` : `${JI}${iI.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         JI = BigInt(Math.floor(II))
+       } else JI = II;
+       const rI = JI < 0n ? -JI : JI,
+         mI = JI < 0n ? "-" : "",
+         EI = rI.toString();
+       if (EI.length <= iI) return `${mI}${EI}`;
+       const gI = 3 * Math.floor((EI.length - 1) / 3);
+ ... (5 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1326-L1327` → after: `L12043-L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR12043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L12043-L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L12043-L12056) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1326-L1327)

```diff
-     function xD() {
-       "hidden" === document.visibilityState && (sD = !1, document.removeEventListener("visibilitychange", xD))
+     function EI(II) {
+       const JI = Math.abs(II),
+         iI = II < 0 ? "-" : "";
+       for (const {
+           threshold: pI,
+           suffix: rI
+         }
+         of mI)
+         if (JI >= pI) {
+           const II = JI / pI;
+           if (II >= 1e3) return `${iI}${JI.toExponential(2).replace("e+","e")}`;
+           let mI;
+           return mI = II >= 100 ? Math.floor(II).toString() : II >= 10 ? II.toFixed(1).replace(/\.0$/, "") : II.toFixed(2).replace(/\.?0+$/, ""), `${iI}${mI}${rI}`
+         } return `${iI}${JI}`
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1330-L1331` → after: `L12065-L12066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR12065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L12065-L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L12065-L12066) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1330-L1331)

```diff
-     function dD() {
-       sD || "visible" !== document.visibilityState || !(0, kD.t)() && !UD() || (sD = !0, document.addEventListener("visibilitychange", xD))
+     function rI(II) {
+       return [Math.max(pI.g.maxChunkHorizAddDistance, II[0]), Math.max(pI.g.maxChunkVertAddDistance, II[1])]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1334-L1335` → after: `L12109-L12110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR12109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L12109-L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L12109-L12110) · [Before (L1334-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1334-L1335)

```diff
-     function uD() {
-       return sD || UD()
+     function xI(II) {
+       return Math.ceil(II / 16384 * 1e3)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1337` → after: `L12112-L12120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L12112-L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/285.js#L12112-L12120) · [Before (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/285.js#L1337)

```diff
-   }
+   },
+   39027: () => {},
+   38995: () => {},
+   39300: () => {},
+   38682: () => {},
+   38786: () => {},
+   38804: () => {},
+   39164: () => {},
+   38915: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L6)

```diff
-   38704: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => UD
+   38668: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       coreDevTools: () => rI,
+       devTools: () => mI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L102` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/286.js#L9) · [Before (L8-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L102)

```diff
-     var kD = FD(6745),
-       sD = FD(6733);
- 
-     function UD(DD) {
-       let {
-         children: JD,
-         showing: FD,
-         globallyUniqueKey: UD,
-         alwaysMountChildren: xD = !1,
-         doGameplayStartStopOnShow: dD = !0,
-         keepsMovement: uD = !1
-       } = DD;
-       return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
-     }
-   },
-   39071: (DD, JD, FD) => {
- ... (79 more removed lines; see GitHub link above)
+     var pI = iI(1689);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L104-L106` → after: `L11-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/286.js#L11-L23) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/286.js#L104-L106)

```diff
-       top: null,
-       bottom: null,
-       belowToasts: null
+       tools: iI(38673).d,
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
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L108-L196` → after: `L25-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L25-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/286.js#L25-L49) · [Before (L108-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/286.js#L108-L196)

```diff
- 
-     function cD(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
-         FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [dD, pD] = (0, kD.useState)(ID), zD = (0, kD.useRef)(null);
-       return (0, kD.useLayoutEffect)((() => {
-         if (!DD) return;
-         const kD = new ResizeObserver((() => {
-           nD()
-         }));
-         kD.observe(DD), JD && JD !== DD && kD.observe(JD);
-         let dD = [],
-           tD = null;
- 
-         function GD(DD, JD, FD) {
- ... (73 more removed lines; see GitHub link above)
+     const mI = new class {
+       constructor() {
+         this.host = rI
+       }
+       setHost(II) {
+         this.host = null !== II && void 0 !== II ? II : rI
+       }
+       supports(II) {
+         return this.host.tools.has(II)
+       }
+       downloadScene(II, JI) {
+         return this.host.downloadScene(II, JI)
+       }
+       setAmbientLightIntensity(II) {
+         return this.host.setAmbientLightIntensity(II)
+       }
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287];
+ export const ids = [286, 287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   38742: (DD, JD, FD) => {
+   38673: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => pI
+     });
+     const pI = new Set(["chunkBorders"])
+   },
+   38668: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L6-L30` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/287.js#L12-L13) · [Before (L6-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/287.js#L6-L30)

```diff
-       MAX_BLOCK_ID: () => kD,
-       armourReductionOf: () => oD,
-       clipSizeOf: () => HD,
-       creativeAltNames: () => uJ,
-       creativeCategoryOf: () => DJ,
-       creativeItemCategories: () => dD,
-       creativeItemCategoryIcons: () => uD,
-       creativeItemIds: () => AD,
-       dashImpulseOf: () => gD,
-       descriptionOf: () => ND,
-       displayNameOf: () => MD,
-       dropsNothing: () => lD,
-       enchantmentPerksOf: () => wD,
-       gunTypeOf: () => PD,
-       harvestsNullLevelOf: () => OD,
-       isDevOnlyItem: () => sJ,
- ... (9 more removed lines; see GitHub link above)
+       coreDevTools: () => rI,
+       devTools: () => mI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L32-L58` → after: `L15-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/287.js#L15-L28) · [Before (L32-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/287.js#L32-L58)

```diff
-     const kD = 8832,
-       sD = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       UD = "S-$SW$$R&$WX2$)$'$)$4$)$X*$I6$-$%$%$FU1$[U1$%%%$]5$b7$VY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$SP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$XG4$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       xD = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       dD = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       uD = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
-         materials: "Iron Bar",
- ... (11 more removed lines; see GitHub link above)
+     var pI = iI(1689);
+     const rI = {
+       tools: iI(38673).d,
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L60-L68` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/287.js#L30-L33) · [Before (L60-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/287.js#L60-L68)

```diff
-     }
- 
-     function eD(DD, JD, FD) {
-       const kD = tD(DD);
-       let sD = null,
-         UD = [];
-       return DD => {
-         const xD = kD(DD);
-         if (0 !== xD) return null === sD && (sD = JD.split(zD.l), UD = new Array(sD.length)), UD[xD - 1] ??= FD(sD[xD - 1])
+     };
+     const mI = new class {
+       constructor() {
+         this.host = rI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L70-L180` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/287.js#L35-L36) · [Before (L70-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/287.js#L70-L180)

```diff
-     }
- 
-     function yD(DD) {
-       return DD
-     }
- 
-     function hD(DD) {
-       return DD === zD.d ? null : (0, zD.v)(DD)
-     }
-     const rD = eD("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       GD = eD("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$,(#%$+##$#4+#+ … [truncated]
-       BD = new Map,
-       LD = new Map;
-     let SD = -1;
- 
-     function fD(DD, JD, FD) {
- ... (95 more removed lines; see GitHub link above)
+       setHost(II) {
+         this.host = null !== II && void 0 !== II ? II : rI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L182-L229` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/287.js#L38-L39) · [Before (L182-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/287.js#L182-L229)

```diff
-       return WD
-     }
- 
-     function DJ(DD) {
-       return ED(DD)
-     }
- 
-     function JJ(DD, JD) {
-       var FD;
-       return 0 !== ((null !== (FD = YD(DD)) && void 0 !== FD ? FD : 0) & JD)
-     }
- 
-     function FJ(DD) {
-       return JJ(DD, zD.c.OnlyInSearch)
-     }
- 
- ... (32 more removed lines; see GitHub link above)
+       supports(II) {
+         return this.host.tools.has(II)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L231-L232` → after: `L41-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/287.js#L41-L56) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/287.js#L231-L232)

```diff
-       return dJ
-     }
+       downloadScene(II, JI) {
+         return this.host.downloadScene(II, JI)
+       }
+       setAmbientLightIntensity(II) {
+         return this.host.setAmbientLightIntensity(II)
+       }
+       capturePhoto(II, JI, iI) {
+         return this.host.capturePhoto(II, JI, iI)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, pI.Q)((() => {
+       mI.setHost(rI)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L1306` → after: `L4-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L32) · [Before (L4-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L1306)

```diff
-   42173: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
-     });
-     var kD = FD(11944),
-       sD = FD(2772),
-       UD = FD(1855);
- 
-     function xD(DD) {
-       (0, sD.e)("shotDamageToShow", DD);
-       const JD = (0, kD.l)(DD);
-       (0, UD.f)("yourAttackHit", JD), (0, UD.f)("localGunHitmarker", DD), (0, UD.f)("damagedByOtherPlayer", JD)
-     }
-   },
-   42128: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (1287 more removed lines; see GitHub link above)
+   42109: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       isMoreOptionsInFooter: () => YI,
+       isOnboardingShort: () => RI,
+       showOnboardingPopup: () => QI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(1658),
+       wI = iI(1857),
+       MI = iI(2976),
+       uI = iI(2008),
+       xI = iI(1674),
+       kI = iI(1182),
+ ... (13 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1310` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L36-L37) · [Before (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1310)

```diff
-         loss: [JD, FD, kD]
+         open: JI,
+         onToggle: iI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1314-L1328` → after: `L41-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L41-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L41-L52) · [Before (L1314-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1314-L1328)

```diff
-       } = (0, BD.I)();
-       return (0, cD.jsxs)(AD.e, {
-         as: "span",
-         level: 2,
-         surface: "card",
-         className: "BedwarsDeathChip SmallTextBold",
-         children: ["" !== kD && (0, cD.jsx)("span", {
-           className: "BedwarsDeathItem",
-           children: (0, cD.jsx)(fD.c, {
-             itemName: `${kD} ${JD}`,
-             amount: 0
-           })
-         }), sD(`${CD}tool_${JD}`), ": ", (0, cD.jsx)("s", {
-           children: FD
-         }), "" !== kD && ` \u2192 ${kD}`]
+       } = (0, EI.D)();
+       return (0, cI.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": JI,
+         "aria-controls": JI ? nI : void 0,
+         onClick: () => {
+           JI || (0, eI.g)("more"), iI()
+         },
+         children: [pI("homePage:onboardingMoreOptions"), (0, cI.jsx)(yI.d, {
+           name: JI ? "caret-up" : "caret-down"
+         })]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1335-L1337` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L89-L92) · [Before (L1335-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1335-L1337)

```diff
-         store: FD,
-         actions: sD,
-         showing: UD
+         label: JI,
+         colours: iI,
+         picked: pI,
+         onPick: rI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1341-L1364` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L96) · [Before (L1341-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1341-L1364)

```diff
-       } = (0, BD.I)(), dD = (0, qD.f)(FD, "hud").wire, uD = (0, qD.f)(FD, "eliminations"), pD = (0, qD.f)(FD, "leaderboard"), zD = TD(FD), jD = (0, SD.i)(), [tD, eD] = (0, kD.useState)(null);
-       (0, kD.useLayoutEffect)((() => {
-         const DD = null === tD || void 0 === tD ? void 0 : tD.parentElement;
-         if (!tD || !DD) return;
-         const JD = () => {
-           DD.style.setProperty("--bwCardWidth", `${tD.offsetWidth+1}px`);
-           const JD = [...DD.querySelectorAll(".RespawnActionLabel")].some((DD => DD.offsetHeight > 1.6 * parseFloat(getComputedStyle(DD).fontSize)));
-           DD.classList.toggle("BedwarsEliminatedWrapped", JD)
-         };
-         JD();
-         const FD = new ResizeObserver(JD);
-         FD.observe(tD), FD.observe(DD);
-         const kD = DD.querySelector(".BedwarsEliminatedActions");
-         return kD && FD.observe(kD), () => {
-           FD.disconnect()
-         }
- ... (8 more removed lines; see GitHub link above)
+       } = (0, EI.D)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1366-L1409` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L98-L100) · [Before (L1366-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1366-L1409)

```diff
-         className: "BedwarsEliminated",
-         children: [(0, cD.jsxs)(AD.e, {
-           level: 2,
-           surface: "panel",
-           ref: eD,
-           className: "BedwarsEliminatedCard",
-           children: [zD && (0, cD.jsx)(iD, {
-             result: zD
-           }), !zD && (0, cD.jsxs)(cD.Fragment, {
-             children: [(0, cD.jsxs)("div", {
-               className: "BedwarsEliminatedTitle FullyFancyText",
-               children: [(0, cD.jsx)(hD.e, {
-                 name: "skull"
-               }), xD(`${CD}eliminated`)]
-             }), (0, cD.jsxs)("div", {
-               className: "BedwarsEliminatedPlace FullyFancyText",
- ... (28 more removed lines; see GitHub link above)
+         className: "OnboardingColours",
+         children: [(0, cI.jsx)("div", {
+           className: "OnboardingColoursLabel",
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1454-L1457` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L135-L137) · [Before (L1454-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1454-L1457)

```diff
-         wire: JD,
-         myTeam: FD,
-         secondsLeft: sD,
-         close: UD
+         moreOptions: JI,
+         onToggleMoreOptions: iI,
+         moreOptionsBelowPresets: rI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1461-L1481` → after: `L141-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L141-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L141-L233) · [Before (L1461-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1461-L1481)

```diff
-       } = (0, BD.I)(), dD = (0, HJ.e)(), pD = (0, aJ.h)(), [zD] = (0, kD.useState)((() => performance.now())), jD = (0, mJ.j)(zD), [, tD, , eD, yD, rD, LD, fD, nD, qD] = JD;
-       return (0, cD.jsx)(gJ.d, {
-         close: UD,
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         className: "BedwarsResultsScreen MatchResultsScreen",
-         children: (0, cD.jsxs)("section", {
-           className: uD()("BedwarsResults", "win" === tD ? "Won" : "Lost"),
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": "bedwarsResultsTitle",
-           children: [(0, cD.jsxs)("header", {
-             id: "bedwarsResultsTitle",
-             className: "BedwarsResultsTop",
-             children: [(0, cD.jsx)(SD.d, {
-               children: bD(xD, JD)
- ... (5 more removed lines; see GitHub link above)
+       } = (0, EI.D)(), {
+         userContext: wI,
+         isUserContextUpdating: MI
+       } = (0, KI.b)(), [, uI] = (0, pI.useReducer)((II => II + 1), 0), xI = (0, pI.useRef)({}), kI = (0, pI.useRef)(null), PI = (0, pI.useRef)({}), LI = (0, ZI.b)(), XI = {
+         ...wI.getPlayerCosmetics(),
+         ...kI.current
+       }, yI = (0, pI.useRef)(null);
+       (0, pI.useEffect)((() => {
+         var II;
+         JI && (null === (II = yI.current) || void 0 === II || II.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [JI]);
+       const NI = (II, JI) => {
+           (0, qI.d)(II, Object.entries(JI)), LI.current ? uI() : II.publishUpdateIfCurrent()
+         },
+ ... (77 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1483-L1509` → after: `L235-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L235-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L235-L248) · [Before (L1483-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1483-L1509)

```diff
-             })]
-           }), (0, cD.jsxs)("div", {
-             className: "BedwarsResultsMid",
-             children: [rD && (0, cD.jsx)(OJ, {
-               mvp: rD
-             }), "spectated" !== tD && (0, cD.jsxs)("div", {
-               className: "BedwarsResultsYou",
-               children: [(0, cD.jsx)(SD.h, {
-                 surface: "hud",
-                 value: String(fD),
-                 label: xD(`${CD}finalKills`)
-               }), (0, cD.jsx)(SD.h, {
-                 surface: "hud",
-                 value: String(nD),
-                 label: xD(`${CD}bedsBroken`)
-               }), (0, cD.jsx)(SD.h, {
- ... (11 more removed lines; see GitHub link above)
+             }, iI)
+           }))
+         }), rI && (0, cI.jsx)(CI, {
+           open: JI,
+           onToggle: iI
+         }), JI && (0, cI.jsxs)("div", {
+           ref: yI,
+           id: nI,
+           className: "OnboardingMore",
+           children: [(0, cI.jsx)("div", {
+             className: "OnboardingMorePreview",
+             children: (0, cI.jsx)(hI.b, {
+               cosmetics: XI
+             })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1511-L1534` → after: `L250-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L250-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L250-L269) · [Before (L1511-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1511-L1534)

```diff
-             className: "BedwarsResultsActions",
-             children: [(0, cD.jsxs)(GD.S, {
-               onClick: NJ.h,
-               disabled: !jD,
-               touchPressOn: "pointerup",
-               children: [(0, cD.jsx)(hD.e, {
-                 name: "door-open"
-               }), " ", xD(`${CD}leave`)]
-             }), (0, cD.jsx)(GD.h, {
-               onClick: UD,
-               disabled: !jD,
-               touchPressOn: "pointerup",
-               children: xD("sessionBasedGame:stayInLobby")
-             }), (0, cD.jsxs)(GD.q, {
-               className: "BedwarsResultsPlayAgain",
-               onClick: dD,
- ... (8 more removed lines; see GitHub link above)
+             className: "OnboardingMoreColours",
+             children: [(0, cI.jsx)(GI, {
+               label: gI("homePage:onboardingEyeColour"),
+               colours: AI,
+               picked: null === fI || void 0 === fI ? void 0 : fI[1],
+               onPick: II => {
+                 var JI;
+                 (0, eI.g)("eyes"), xI.current.eyes = II, jI({
+                   eyes: WI("eyes", null !== (JI = null === fI || void 0 === fI ? void 0 : fI[0]) && void 0 !== JI ? JI : "0", II)
+                 })
+               }
+             }), (0, cI.jsx)(GI, {
+               label: gI("homePage:onboardingSkinColour"),
+               colours: VI,
+               picked: null === sI || void 0 === sI ? void 0 : sI[1],
+               onPick: II => {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1539` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L272) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1539)

```diff
-         })
+         })]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1545` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L280-L283) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1545)

```diff
-         mvp: [JD, FD, kD, , , sD, UD]
+         disabled: JI,
+         loading: iI,
+         onPress: pI,
+         held: rI
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1549-L1570` → after: `L287-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L287-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L287-L295) · [Before (L1549-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1549-L1570)

```diff
-       } = (0, BD.I)(), dD = (0, SD.n)();
-       return (0, cD.jsxs)(AD.e, {
-         level: 3,
-         surface: "panel",
-         className: "BedwarsResultsMvp",
-         style: (0, ID.m)(kD),
-         children: [(0, cD.jsx)("span", {
-           className: "BedwarsResultsCrown",
-           children: (0, cD.jsx)(hD.e, {
-             name: "crown"
-           })
-         }), (0, cD.jsx)("div", {
-           className: "BedwarsResultsMvpHead",
-           children: (0, cD.jsx)(SD.c, {
-             playerId: JD
-           })
- ... (6 more removed lines; see GitHub link above)
+       } = (0, EI.D)();
+       return (0, cI.jsxs)("div", {
+         className: mI()("OnboardingSignIn", {
+           OnboardingSignInHeld: rI
+         }),
+         "aria-hidden": rI || void 0,
+         children: [(0, cI.jsx)(yI.d, {
+           className: "OnboardingSignInIcon",
+           name: "user"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1572-L1576` → after: `L297-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L297-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L297-L304) · [Before (L1572-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1572-L1576)

```diff
-           className: "BedwarsResultsMvpStats SmallTextBold",
-           children: xD(`${CD}mvpStats`, {
-             finalKills: String(sD),
-             beds: String(UD)
-           })
+           className: "OnboardingSignInText",
+           children: gI("appPrompts:signInTitleOptional")
+         }), (0, cI.jsx)(uI.g, {
+           className: "OnboardingSignInButton",
+           disabled: JI || rI,
+           loading: iI,
+           onClick: pI,
+           children: gI("appPrompts:signInAction")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1588-L1591` → after: `L317-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L317-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L317-L457) · [Before (L1588-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1588-L1591)

```diff
-       } = (0, BD.I)();
-       return (0, cD.jsxs)("li", {
-         className: uD()("BedwarsResultsPlace SmallTextBold", {
-           Mine: kD
+       } = (0, EI.D)(), {
+         userContext: iI,
+         isUserContextUpdating: rI
+       } = (0, KI.b)(), mI = rI ? null : iI.getPlayerName(), gI = (0, pI.useRef)(null), [wI, MI] = (0, pI.useState)((() => null === mI ? (0, tI.h)() : null)), [xI, kI] = (0, pI.useState)(null), [PI, DI] = (0, pI.useState)(!1), [LI, XI] = (0, pI.useState)(!1), HI = (0, pI.useRef)(" … [truncated]
+         gI.current && (gI.current.value = II), MI(II)
+       }, VI = (0, pI.useRef)(!1);
+       (0, pI.useEffect)((() => {
+         var II, JI;
+         !LI && VI.current && (VI.current = !1, null === (II = gI.current) || void 0 === II || II.focus(), null === (JI = gI.current) || void 0 === JI || JI.select())
+       }), [LI]);
+       const bI = (0, pI.useRef)(null);
+       (0, pI.useEffect)((() => {
+         var II;
+         null !== xI && (null === (II = bI.current) || void 0 === II || II.scrollIntoView({
+           block: "nearest"
+         }))
+ ... (125 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1593-L1603` → after: `L459-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L459-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L459-L471) · [Before (L1593-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1593-L1603)

```diff
-         style: (0, ID.m)(JD),
-         children: [(0, cD.jsxs)("span", {
-           className: "BedwarsResultsPlaceNumber",
-           children: ["#", FD]
-         }), (0, cD.jsx)(mD, {
-           team: JD
-         }), (0, cD.jsx)("span", {
-           className: "BedwarsResultsPlaceTeam",
-           children: (0, ID.i)(sD, JD)
-         })]
-       })
+         submit: () => {
+           if (!LI && null !== FI) {
+             if (null === mI) {
+               if (fI(FI)) return;
+               return VI.current = document.activeElement === gI.current, nI.current = !0, XI(!0), void kI(null)
+             }
+             sI(FI)
+           }
+         },
+         busy: LI,
+         ready: null !== FI,
+         hadFocus: PI
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1607-L1627` → after: `L475-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L475-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L475-L506) · [Before (L1607-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1607-L1627)

```diff
-       var JD, FD;
-       let {
-         store: sD,
-         mode: xD
-       } = DD;
-       const dD = "lobby" !== (null !== (JD = null === (FD = (0, qD.f)(sD, "hud").wire) || void 0 === FD ? void 0 : FD[0]) && void 0 !== JD ? JD : "lobby");
-       return (0, iJ.e)(dD), (0, kD.useEffect)((() => {
-         const DD = (0, UD.L)((DD => (0, cD.jsx)(EJ, {
-             store: sD,
-             state: DD,
-             noTierLossKey: xD.noTierLossKey
-           })), {
-             closesOnRespawn: !0
-           }),
-           JD = (0, UD.D)(((DD, JD) => (0, cD.jsx)(MJ, {
-             store: sD,
- ... (5 more removed lines; see GitHub link above)
+       return II < 500
+     }
+ 
+     function RI(II) {
+       return II < 320
+     }
+ 
+     function QI() {
+       const II = {
+           finished: !1,
+           signIn: !1
+         },
+         JI = {
+           press: null
+         };
+       return wI.NotificationProvider.showCustomPopup({
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1635-L1641` → after: `L512-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L512-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L512-L614) · [Before (L1635-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1635-L1641)

```diff
-       return (0, cD.jsxs)(cD.Fragment, {
-         children: [(0, cD.jsx)(TJ, {
-           ...DD
-         }), (0, cD.jsx)(XJ, {
-           ...DD
-         }), (0, cD.jsx)(lD, {
-           ...DD
+       let {
+         onFinish: JI,
+         doneRef: iI
+       } = II;
+       const {
+         t: rI
+       } = (0, EI.D)(), [wI, MI] = (0, pI.useState)(!1), PI = (0, pI.useRef)(!1), DI = OI((() => {
+         JI(PI.current)
+       })), LI = II => {
+         PI.current = II, MI(II), DI.submit()
+       };
+       (0, pI.useEffect)((() => {
+         !DI.busy && wI && MI(!1)
+       }), [DI.busy, wI]);
+       const XI = DI.busy ? wI ? "signIn" : "done" : null,
+         HI = II => ({
+ ... (87 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1678` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L619) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1678)

```diff
-   38779: (DD, JD, FD) => {
+   39341: (II, JI, iI) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1684-L1693` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L622) · [Before (L1684-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1684-L1693)

```diff
-       f: () => dD,
-       h: () => jD,
-       i: () => pD,
-       m: () => xD,
-       o: () => hD,
-       p: () => rD,
-       s: () => LD,
-       t: () => eD,
-       u: () => tD,
-       y: () => uD
+       h: () => EI
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1695-L1702` → after: `L624-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L624-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L624-L628) · [Before (L1695-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1695-L1702)

```diff
-     var kD = FD(424);
-     const sD = "bedwarsHud:",
-       UD = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function xD(DD) {
-       if ("" !== DD) return {
-         "--team": (0, kD.W)(DD),
-         "--teamText": (0, kD._)(DD)
+     var pI = iI(2679),
+       rI = iI(2066);
+     const mI = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1704-L1717` → after: `L630-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L630-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L630-L669) · [Before (L1704-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1704-L1717)

```diff
-     }
- 
-     function dD(DD) {
-       return `${(0,kD.U)(DD)} Bed`
-     }
- 
-     function uD(DD) {
-       const JD = /^_?(\w+) Bed$/.exec(DD);
-       return JD ? (0, kD.K)(JD[1]) : null
-     }
- 
-     function pD(DD, JD) {
-       return DD(`${sD}team_${JD}`)
-     }
+       save(II, JI) {
+         II !== this.userContext && this.sendHeld(), this.userContext = II;
+         for (const [pI, rI] of JI) this.pending.set(pI, rI);
+         if (null !== this.timer) return;
+         const iI = this.lastSentAt + 1100 - Date.now();
+         iI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), iI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+       send(II) {
+         const JI = Array.from(this.pending, (II => {
+ ... (24 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1719-L1726` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L671-L672) · [Before (L1719-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1719-L1726)

```diff
-     function zD(DD, JD) {
-       return [...DD.filter((DD => {
-         let [FD] = DD;
-         return FD === JD
-       })), ...DD.filter((DD => {
-         let [FD] = DD;
-         return FD !== JD
-       }))]
+     function EI() {
+       return mI.whenSaved()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1730` → after: `L676-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L676-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L676-L682) · [Before (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1730)

```diff
-       return DD(`${sD}phase_${JD}`)
+       for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
+       if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
+       else
+         for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
+           EI: iI,
+           gI: rI
+         })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1734-L1750` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L705) · [Before (L1734-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1734-L1750)

```diff
-       switch (DD) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "centreGensRare":
-           return "Rare Lucky Block";
-         case "outerGensSuper":
-           return "Super Lucky Block";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-         case "slowerRespawns":
-           return null
- ... (1 more removed lines; see GitHub link above)
+       return wI[II]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1754` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L709) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1754)

```diff
-       return "slowerRespawns" === DD ? "hourglass" : "shield-halved"
+       return (0, gI.c)(II) ? "outdated" : II instanceof pI.b ? 429 === II.httpCode ? "busy" : "server" : "offline"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1759-L1761` → after: `L713-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L713-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L713-L718) · [Before (L1759-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1759-L1761)

```diff
-       return yD.has(JD) ? DD(`${sD}upgrade_${JD}`, {
-         level: (0, kD.O)(FD)
-       }) : DD("alarm" === JD && FD >= 2 ? `${sD}upgrade_recallAlarm` : `${sD}upgrade_${JD}`)
+       return (0, EI.postJsonWithMetricsCookiesAndJsonResponse)(`${mI.clientSideServerUrls.indexUrl}${JI}`, iI, {
+         retries: 3
+       }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", JI, II), {
+         outcome: "failed",
+         failure: uI(II)
+       })))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1765-L1772` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L722) · [Before (L1765-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1765-L1772)

```diff
-       return DD.chest ? null : UD.map((JD => {
-         let FD = 0;
-         for (const sD of DD.player) {
-           var kD;
-           if ((null === sD || void 0 === sD ? void 0 : sD.name) === JD) FD += null !== (kD = sD.amount) && void 0 !== kD ? kD : 1
-         }
-         return FD
-       })).join(",")
+       return "outcome" in II && "failed" === II.outcome
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1776` → after: `L726-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L726-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L726-L729) · [Before (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1776)

```diff
-       return DD.split(",").map(Number)
+       return console.error("Error when trying to get with new name from DB", II), {
+         outcome: "refused",
+         message: II
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1778-L1787` → after: `L731-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L731-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L731-L736) · [Before (L1778-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1778-L1787)

```diff
- 
-     function BD(DD, JD) {
-       const FD = null === JD ? void 0 : GD(JD);
-       return Object.fromEntries(UD.map(((JD, kD) => {
-         var sD;
-         const UD = DD[JD],
-           xD = null !== (sD = null === UD || void 0 === UD ? void 0 : UD.amount) && void 0 !== sD ? sD : 0,
-           dD = null === UD || void 0 === UD ? void 0 : UD.inventoryAmount;
-         return [JD, FD && void 0 !== dD ? Math.max(0, xD + FD[kD] - dD) : xD]
-       })))
+     async function PI(II) {
+       const JI = await xI(II, "/index/name/random", {});
+       return kI(JI) ? JI : "err" in JI ? eI(JI.err) : (II.setPlayerName(JI.name), {
+         outcome: "changed",
+         name: JI.name
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1789-L1795` → after: `L738-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L738-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L738-L747) · [Before (L1789-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1789-L1795)

```diff
- 
-     function LD(DD, JD) {
-       const FD = GD(JD);
-       return UD.every(((JD, kD) => {
-         var sD;
-         return (null === (sD = DD[JD]) || void 0 === sD ? void 0 : sD.inventoryAmount) === FD[kD]
-       }))
+     async function DI(II, JI) {
+       const iI = await xI(II, "/index/name/update", {
+         name: JI
+       });
+       return kI(iI) ? iI : "err" in iI ? eI(iI.err) : iI.nameExists ? {
+         outcome: "taken"
+       } : (II.setPlayerName(JI), {
+         outcome: "changed",
+         name: JI
+       })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1807-L1808` → after: `L750-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L750-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L750-L764) · [Before (L1807-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1807-L1808)

```diff
-     function dD() {
-       let DD;
+     function LI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const pI = 1 === JI ? 1 : 10 ** (JI - 1),
+         mI = String(pI + Math.floor(iI() * (10 ** JI - pI)));
+       return `${II.slice(0,rI.j-JI)}${mI}`
+     }
+     const XI = [1, 2, 3, 4];
+     async function HI(II, JI) {
+       const iI = await DI(II, JI);
+       if ("taken" !== iI.outcome) return iI;
+       for (const pI of XI) {
+         const iI = LI(JI, pI),
+           rI = await DI(II, iI);
+         if ("taken" !== rI.outcome) return rI
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1810-L1817` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/288.js#L766) · [Before (L1810-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/288.js#L1810-L1817)

```diff
-         onCreate(JD) {
-           DD = JD
-         },
-         altVetoBlocks: xD,
-         onPlayerAttemptAltAction(JD, FD, kD, xD, dD, uD) {
-           var pD;
-           if ((0, sD.c)(DD.getMetaInfo(dD).rootName) && !DD.isEntityInteractable(uD) && (0, UD.f)(null === (pD = DD.dN(JD)) || void 0 === pD ? void 0 : pD.typeObj.type)) return "preventAction"
-         }
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   41208: (DD, JD, FD) => {
+   38759: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L6-L8)

```diff
-       e: () => qD,
-       h: () => ID,
-       j: () => CD
+       e: () => WI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L10-L55` → after: `L8-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L134) · [Before (L10-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L10-L55)

```diff
-     var kD = FD(41196),
-       sD = FD(6220),
-       UD = FD(41215),
-       xD = FD(6234);
-     const dD = new(FD(41221).b)(new URL(FD.p + FD.u(44), FD.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var uD = FD(1104),
-       pD = FD(105);
-     const zD = 3e4,
-       jD = 1e4;
-     let tD = null,
-       eD = !1,
-       yD = 0;
-     const hD = new Map;
- ... (30 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(38774),
+       mI = iI(12),
+       EI = iI(1566),
+       gI = iI(4752),
+       wI = iI(7304),
+       MI = iI(2014),
+       uI = iI(2985),
+       xI = iI(2021),
+       kI = iI(4334),
+       eI = iI(2008),
+       PI = iI(1674),
+       DI = iI(2346),
+       LI = iI(2987),
+       XI = iI(3028),
+       HI = iI(1481),
+ ... (111 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L57-L75` → after: `L136-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L136-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L136-L297) · [Before (L57-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L57-L75)

```diff
-         }));
-         return (0, uD.i)(JD, zD, `did not start in ${zD/1e3} s`).catch((JD => {
-           throw DD.terminate(), JD
-         }))
-       })(), tD
-     }
-     const SD = 480,
-       fD = {
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
-       };
- 
-     function nD(DD, JD) {
-       try {
- ... (3 more removed lines; see GitHub link above)
+         }), [II]), null !== II && void 0 !== II ? II : JI ? "on" : null
+       }(), {
+         userContext: cI,
+         isUserContextUpdating: WI
+       } = (0, HI.b)(), {
+         gameState: GI
+       } = (0, mI.o)(["gameState"]), jI = (0, XI.b)(), [oI, fI] = (0, pI.useState)((() => function(II) {
+         if (null === II) return "";
+         const JI = (0, rI.l)(II);
+         return null === JI ? II : (0, rI.h)(JI)
+       }(JI))), [sI, tI] = (0, pI.useState)({
+         kind: "enter"
+       }), [SI, TI] = (0, pI.useState)(!1), [dI, aI] = (0, pI.useState)(null), [OI, YI] = (0, pI.useState)(null), [RI, QI] = (0, pI.useState)(0), UI = (0, pI.useRef)(null), lI = (0, pI.useRef)(new Set), vI = (0, rI.l)(oI), zI = cI.isLoggedIn();
+       (0, pI.useEffect)((() => {
+         aI(null)
+       }), [zI]), (0, pI.useEffect)((() => {
+ ... (146 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L89-L183` → after: `L300-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L300-L303) · [Before (L89-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L89-L183)

```diff
-     }
- 
-     function ID(DD, JD, FD, sD) {
-       return new Promise((UD => {
-         let dD = !1;
-         const zD = sD => {
-           (0, kD.d)((() => {
-             if (!JD() || !DD.isConnected) return void UD();
-             const kD = qD(DD),
-               tD = cD(kD);
-             if (null === tD) return void UD();
-             if ("ej" === FD.wanted(tD.height)) return FD.ej(), void UD();
-             const SD = (0, xD.m)(),
-               ID = () => {
-                 sD > 1 && JD() ? zD(sD - 1) : UD()
-               },
- ... (79 more removed lines; see GitHub link above)
+       const pJ = null !== vI && vI !== OI,
+         rJ = () => {
+           pJ && (aI(null), tI({
+             kind: "confirm"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L186-L199` → after: `L306-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L306-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L306-L397) · [Before (L186-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L186-L199)

```diff
-         zD(sD)
-       }))
-     }
- 
-     function cD(DD) {
-       let {
-         width: JD,
-         height: FD
-       } = DD;
-       if (JD <= 0 || FD <= 0) return null;
-       const kD = Math.min(1, SD / FD);
-       return {
-         width: Math.max(1, Math.round(JD * kD)),
-         height: Math.max(1, Math.round(FD * kD))
+       return (0, NI.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         "data-replay-mask-input": !0,
+         children: [(0, NI.jsx)(PI.b, {
+           children: KI("giftCardRedeem:title")
+         }), (0, NI.jsx)(DI.e, {
+           className: "GiftCardRedeemInput",
+           domRef: UI,
+           defaultValue: oI,
+           placeholderText: KI("giftCardRedeem:codePlaceholder"),
+           ariaLabel: KI("giftCardRedeem:codeLabel"),
+           maxLength: 32,
+           autoCapitalize: "characters",
+           autoCorrect: "off",
+           enterKeyHint: "go",
+           onValueChange: II => {
+ ... (76 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L204-L217` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L402) · [Before (L204-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L204-L217)

```diff
-       const JD = cD(DD);
-       if (null === JD) return null;
-       const {
-         canvas: FD,
-         x: kD,
-         width: sD,
-         y: xD,
-         height: dD
-       } = DD, uD = document.createElement("canvas");
-       uD.width = JD.width, uD.height = JD.height;
-       const pD = uD.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return pD ? (pD.drawImage(FD, kD, xD, sD, dD, 0, 0, uD.width, uD.height), (0, UD.b)(pD.getImageData(0, 0, uD.width, uD.height).data) ? uD.toDataURL("image/webp", .85) : null) : null
+       return "invalid" === II.reason || "notYetRedeemable" === II.reason
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L220-L225` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L405) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L220-L225)

```diff
-   41215: (DD, JD, FD) => {
-     function kD(DD) {
-       for (let JD = 3; JD < DD.length; JD += 4)
-         if (0 !== DD[JD]) return !0;
-       return !1
-     }
+   38764: (II, JI, iI) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L227-L228` → after: `L407-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L407-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L407-L422) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L227-L228)

```diff
-       b: () => kD
-     })
+       b: () => rI,
+       e: () => pI,
+       i: () => mI,
+       j: () => gI,
+       k: () => EI
+     });
+     const pI = "/index/gift-cards/redeem",
+       rI = "/index/gift-cards/purchased",
+       mI = "giftCardRedeem:tooFast";
+ 
+     function EI(II) {
+       return "notRequired" !== (null === II || void 0 === II ? void 0 : II.cancellationWaiver)
+     }
+     const gI = {
+       cancellationWaiver: "1"
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L230` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L424) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L230)

```diff
-   38869: (DD, JD, FD) => {
+   38774: (II, JI, iI) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L232-L233` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L426-L428) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L232-L233)

```diff
-       e: () => UD,
-       i: () => pD
+       d: () => rI,
+       h: () => gI,
+       l: () => EI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L235-L440` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L430-L431) · [Before (L235-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L235-L440)

```diff
-     var kD = FD(1984),
-       sD = FD(4706);
- 
-     function UD(DD) {
-       var JD;
-       return {
-         ...sD.c.store,
-         yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
-       }
-     }
- 
-     function xD(DD, JD) {
-       DD instanceof Promise ? DD.then(JD).catch((DD => {
-         console.error("Couldn't open the preview", DD)
-       })) : JD(DD)
-     }
- ... (190 more removed lines; see GitHub link above)
+     const pI = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       rI = 16,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L442-L473` → after: `L433-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L433-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L433-L438) · [Before (L442-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L442-L473)

```diff
-     let xD = 0,
-       dD = [],
-       uD = !1,
-       pD = !1,
-       zD = Number.NEGATIVE_INFINITY,
-       jD = [];
- 
-     function tD() {
-       0 === xD && (uD = !1, pD = !1), xD++;
-       let DD = !1;
-       return () => {
-         DD || (DD = !0, xD--)
-       }
-     }
- 
-     function eD() {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function EI(II) {
+       const JI = II.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (JI.length !== rI) return null;
+       for (const iI of JI)
+         if (!pI.includes(iI)) return null;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L478-L585` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/289.js#L443-L445) · [Before (L478-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/289.js#L478-L585)

```diff
-       uD = DD
-     }
- 
-     function GD() {
-       return xD > 0
-     }
- 
-     function BD(DD) {
-       return (0, kD.d)(DD), !(xD + dD.length > 0 && (uD || DD - zD < 1e3 / Math.min(xD > 0 ? sD : 1 / 0, ...dD.map((DD => DD.fps))) - UD)) && (zD = DD, !0)
-     }
- 
-     function LD(DD) {
-       return jD.push(DD), () => {
-         jD = jD.filter((JD => JD !== DD))
-       }
-     }
- ... (92 more removed lines; see GitHub link above)
+       const JI = [];
+       for (let iI = 0; iI < II.length; iI += mI) JI.push(II.slice(iI, iI + mI));
+       return JI.join("-")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   41807: (DD, JD, FD) => {
+   38882: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6` → after: `L6-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L6)

```diff
-       d: () => UD
+       c: () => uJ,
+       e: () => WJ,
+       i: () => lJ,
+       k: () => UJ,
+       n: () => zJ,
+       r: () => FJ,
+       s: () => VJ,
+       v: () => bJ,
+       z: () => jJ,
+       C: () => vJ,
+       D: () => GJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8-L9` → after: `L18-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L18-L54) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L8-L9)

```diff
-     var kD = FD(66),
-       sD = FD(5516);
+     var pI = iI(991),
+       rI = iI(12),
+       mI = iI(114),
+       EI = iI(2228),
+       gI = iI(6994),
+       wI = iI(5931),
+       MI = iI(5939),
+       uI = iI(6087),
+       xI = iI(6085),
+       kI = iI(32);
+     const {
+       windows: eI,
+       target: PI,
+       stepDown: DI,
+       stepUp: LI,
+       noGain: XI,
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L12-L76` → after: `L57-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L57-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L57-L216) · [Before (L12-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L12-L76)

```diff
-       const UD = (0, kD.useRef)(null),
-         {
-           width: xD,
-           height: dD
-         } = (0, sD.e)(DD);
-       (0, kD.useEffect)((() => {
-         const FD = JD(DD.current);
-         return UD.current = FD, () => {
-           FD.close(), UD.current = null
-         }
-       }), [DD, JD]), (0, kD.useEffect)((() => {
-         xD <= 0 || dD <= 0 || UD.current.resize(xD, dD)
-       }), [xD, dD]), (0, kD.useEffect)((() => {
-         UD.current.show(FD)
-       }), [FD])
-     }
- ... (49 more removed lines; see GitHub link above)
+       const {
+         fast: pI,
+         masked: rI,
+         longFrame: mI,
+         paced: EI
+       } = II;
+       return !mI && (pI && !EI || JI) ? rI && !iI ? "hold" : "rise" : rI ? II.dropping ? "break" : "hold" : (mI ? pI || JI : pI && !iI) ? "hold" : "break"
+     }
+     const CI = eI.windowMs,
+       FI = eI.settleMs,
+       NI = eI.graceMs,
+       AI = eI.minIntervals,
+       VI = 1e3 * AI / CI,
+       bI = Math.floor(1e4 / CI),
+       WI = XI.backoffMs,
+       GI = XI.maxMs;
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L80-L97` → after: `L220-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L220-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L220-L338) · [Before (L80-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L80-L97)

```diff
-     }
-     const dD = xD([0, 0, 0], [0, 0, 0], .07),
-       uD = (0, sD.c)((0, kD.h)(dD), "mobIdle"),
-       pD = xD([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       zD = xD([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       jD = (0, sD.c)((0, kD.h)(pD), "gunReady"),
-       tD = (0, sD.c)((0, kD.h)(zD), "gunAimed")
-   },
-   41780: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => sD,
-       f: () => UD
-     });
-     const kD = new WeakMap;
- 
-     function sD(DD, JD) {
- ... (2 more removed lines; see GitHub link above)
+       watch(II, JI, iI, pI, rI, mI) {
+         const EI = this.climbed;
+         null !== EI && !pI && !rI && ++EI.heldWindows >= LI.heldWindows && (this.climbed = null, this.record(mI, II, "held"), this.hooks.held(this.step)), pI ? (this.dropRun += JI, this.dropRunFpsSum += II * JI, this.dropRunMasked ||= rI, rI || (this.dropRunClean += JI, this.drop … [truncated]
+         const gI = null !== this.climbed ? LI : DI;
+         if (this.dropRun >= (this.dropRunMasked ? gI.maskedWindows : gI.dropWindows)) {
+           const JI = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
+             iI = this.dropRunClean >= DI.dropWindows && JI < this.noGainFps[this.step] * XI.heavierShare;
+           this.resetDropRun();
+           const pI = this.climbed;
+           return void(null !== pI ? (this.failUp(this.step, pI.from, II, mI), this.climbed = pI.below) : this.step < this.lowest && (iI || this.waitOver(mI)) && (this.climbing = !1, this.phase = {
+             kind: "down",
+             from: this.step,
+             fromFps: JI,
+             early: !this.waitOver(mI),
+             judged: 0,
+             fpsSum: 0,
+ ... (103 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L101-L110` → after: `L342-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L342-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L342-L345) · [Before (L101-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L101-L110)

```diff
-       return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
-     }
-   },
-   38869: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => UD,
-       i: () => pD
-     });
-     var kD = FD(1984),
-       sD = FD(4706);
+       const iI = Math.floor(II + 1e-6),
+         pI = null !== (JI = tI[iI]) && void 0 !== JI ? JI : "many";
+       return II - iI < .001 ? pI : `${pI} plus`
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L113-L222` → after: `L348-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L348-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L348-L372) · [Before (L113-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L113-L222)

```diff
-       var JD;
-       return {
-         ...sD.c.store,
-         yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
-       }
-     }
- 
-     function xD(DD, JD) {
-       DD instanceof Promise ? DD.then(JD).catch((DD => {
-         console.error("Couldn't open the preview", DD)
-       })) : JD(DD)
-     }
-     class dD {
-       constructor(DD) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, xD(DD, (DD => {
-           this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
- ... (94 more removed lines; see GitHub link above)
+       let {
+         fps: JI,
+         targetFps: iI
+       } = II;
+       if (null === JI || null === iI || iI <= 0) return "fps unread";
+       const {
+         cleanShare: pI,
+         dropShare: rI
+       } = MI.c.target;
+       return JI >= iI * pI ? "fps at target" : JI < iI * rI ? "fps dropping" : "fps near target"
+     }
+ 
+     function dI(II) {
+       let {
+         dpr: JI,
+         displayScale: iI
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L226-L237` → after: `L376-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L376-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L376-L423) · [Before (L226-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L226-L237)

```diff
-         this.host = null, this.makeDefault = null
-       }
-       setHost(DD) {
-         this.host = DD
-       }
-       setDefaultHost(DD) {
-         this.makeDefault = DD
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+         this.sent = new Set, this.governorSent = 0
+       }
+       take(II) {
+         const JI = !sI.includes(II);
+         return !(this.sent.has(II) || JI && this.governorSent >= 3) && (this.sent.add(II), JI && this.governorSent++, !0)
+       }
+     };
+     var YI = iI(38888),
+       RI = iI(3174),
+       QI = iI(6145),
+       UI = iI(6964);
+     const lI = "autoGraphics",
+       vI = "autoGraphicsProbe",
+       zI = 6048e5,
+       BI = "startScale";
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L239-L258` → after: `L425-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L425-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L425-L838) · [Before (L239-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L239-L258)

```diff
-         return this.host
-       }
-       openMob(DD) {
-         return new dD(this.current().openMob(DD))
-       }
-       openPet(DD) {
-         return new dD(this.current().openPet(DD))
-       }
-       openMobLineup(DD) {
-         return new dD(this.current().openMobLineup(DD))
-       }
-       client() {
-         return this.current().client
-       }
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
- ... (4 more removed lines; see GitHub link above)
+       }
+       return iJ
+     }
+ 
+     function rJ() {
+       return pJ().share
+     }
+ 
+     function mJ() {
+       return pJ().byUrl ? vI : lI
+     }
+ 
+     function EJ() {
+       const II = kI.g.getItem(mJ());
+       return "object" !== typeof II || null === II || "string" !== typeof II.gpu ? null : II
+     }
+ ... (398 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L261` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L841) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L261)

```diff
-   38865: (DD, JD, FD) => {
+   38888: (II, JI, iI) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L263-L265` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L843) · [Before (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L263-L265)

```diff
-       d: () => kD.e,
-       g: () => xD,
-       j: () => kD.i
+       b: () => mI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L267-L328` → after: `L845-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L845-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L845-L865) · [Before (L267-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L267-L328)

```diff
-     var kD = FD(38869);
-     class sD {
-       constructor(DD) {
-         this.load = DD, this.loaded = null, this.loading = null
-       }
-       run(DD) {
-         return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
-           throw this.loading = null, DD
-         })), this.loading.then(DD))
-       }
-     }
-     class UD {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(132), FD.e(319), FD.e(257), FD.e(164), FD.e(3 … [truncated]
-       }
-       openMob(DD) {
- ... (46 more removed lines; see GitHub link above)
+     var pI = iI(114),
+       rI = iI(841);
+ 
+     function mI(II, JI, iI) {
+       if ("webgpu" === II) return iI ? ((0, pI.seedGpuVendor)(iI), {
+         vendor: iI,
+         renderer: ""
+       }) : null;
+       try {
+         const iI = function(II, JI) {
+           if ("transferControlToOffscreen" in JI) return "webgl" === II ? JI.getContext("webgl2") : JI.getContext("webgl");
+           return JI.getContext("webgl2")
+         }(II, JI);
+         "webgl" === II && iI && (0, rI.z)(iI);
+         const mI = null === iI || void 0 === iI ? void 0 : iI.getExtension("WEBGL_debug_renderer_info");
+         if (iI && mI) {
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L330-L356` → after: `L867-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L867-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/290.js#L867-L871) · [Before (L330-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/290.js#L330-L356)

```diff
-         }))), [JD]),
-         jD = function(DD) {
-           const [JD, FD] = (0, kD.useState)([]);
-           return (0, kD.useEffect)((() => {
-             FD(DD.map((() => !1)));
-             const JD = DD.map(((DD, JD) => {
-               let {
-                 showAfterMs: kD
-               } = DD;
-               return window.setTimeout((() => {
-                 FD((DD => DD.map(((DD, FD) => DD || FD === JD))))
-               }), kD)
-             }));
-             return () => {
-               for (const DD of JD) window.clearTimeout(DD)
-             }
- ... (11 more removed lines; see GitHub link above)
+         }
+         iI && (0, rI.C)(String(iI.getParameter(iI.VENDOR)), String(iI.getParameter(iI.RENDERER)))
+       } catch {}
+       return null
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L38)

```diff
-   68876: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       MobPreview: () => jD
-     });
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(41807),
-       dD = FD(38865),
-       uD = FD(41772),
-       pD = FD(1349);
- 
-     function zD(DD) {
-       return dD.j.openMob(DD)
-     }
-     const jD = (0, kD.memo)((function(DD) {
- ... (19 more removed lines; see GitHub link above)
+   41798: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L40` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L7) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L40)

```diff
-       d: () => UD
+       b: () => pI,
+       f: () => rI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L42-L61` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L9-L10) · [Before (L42-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L42-L61)

```diff
-     var kD = FD(66),
-       sD = FD(5516);
- 
-     function UD(DD, JD, FD) {
-       const UD = (0, kD.useRef)(null),
-         {
-           width: xD,
-           height: dD
-         } = (0, sD.e)(DD);
-       (0, kD.useEffect)((() => {
-         const FD = JD(DD.current);
-         return UD.current = FD, () => {
-           FD.close(), UD.current = null
-         }
-       }), [DD, JD]), (0, kD.useEffect)((() => {
-         xD <= 0 || dD <= 0 || UD.current.resize(xD, dD)
- ... (4 more removed lines; see GitHub link above)
+     const pI = "renderer",
+       rI = "bloxdRenderer"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L63` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L12) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L63)

```diff
-   41772: (DD, JD, FD) => {
+   41789: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L65-L67` → after: `L14-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L14-L50) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L65-L67)

```diff
-       d: () => tD,
-       h: () => jD,
-       k: () => uD
+       c: () => ei,
+       f: () => Xi,
+       g: () => cJ,
+       j: () => oJ,
+       k: () => jJ,
+       l: () => gi,
+       m: () => ZJ,
+       n: () => hJ,
+       o: () => xi,
+       s: () => ii,
+       v: () => ri,
+       z: () => ui,
+       A: () => Mi,
+       B: () => Li,
+       D: () => tJ,
+       G: () => WJ,
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L69-L95` → after: `L52-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L52-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L52-L186) · [Before (L69-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L69-L95)

```diff
-     var kD = FD(41788),
-       sD = FD(41780);
- 
-     function UD(DD, JD) {
-       let [FD, kD, sD] = DD;
-       return [0, .5, 1].map((DD => ({
-         timeFraction: DD,
-         rotation: {
-           oJ: "catmull-rom-spline",
-           point: [FD, kD, sD + (.5 === DD ? JD : 0)]
-         }
-       })))
-     }
- 
-     function xD(DD, JD, FD) {
-       return {
- ... (11 more removed lines; see GitHub link above)
+     var pI = iI(866),
+       rI = iI(453),
+       mI = iI(986),
+       EI = iI(991),
+       gI = iI(12),
+       wI = iI(1746),
+       MI = iI(1702),
+       uI = iI(7026),
+       xI = iI(41798),
+       kI = iI(5848),
+       eI = iI(114),
+       PI = iI(853),
+       DI = iI(870),
+       LI = iI(1051),
+       XI = iI(32),
+       HI = iI(1042),
+ ... (119 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L97-L104` → after: `L188-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L188-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L188-L193) · [Before (L97-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L97-L104)

```diff
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((DD => ({
-               timeFraction: DD,
-               rotation: {
-                 oJ: "catmull-rom-spline",
-                 point: [0, .25 === DD ? .12 : .75 === DD ? -.12 : 0, 0]
-               }
-             })))
+           fragment: {
+             module: pI,
+             entryPoint: "fs",
+             targets: [{
+               format: iI
+             }]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L106-L107` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L195-L196) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L106-L107)

```diff
-           ArmLeftMesh: {
-             timeline: UD(DD, FD)
+           primitive: {
+             topology: "triangle-list"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L109-L110` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L198-L199) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L109-L110)

```diff
-           ArmRightMesh: {
-             timeline: UD(JD, -FD)
+           multisample: {
+             count: 4
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L112` → after: `L201-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L201-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L201-L241) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L112)

```diff
-         }
+         }),
+         mI = (JI, iI) => {
+           const pI = II.createBuffer({
+             size: iI.byteLength,
+             usage: JI | GPUBufferUsage.COPY_DST
+           });
+           return II.queue.writeBuffer(pI, 0, iI), pI
+         },
+         EI = mI(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
+         gI = mI(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
+         wI = mI(GPUBufferUsage.VERTEX, new Uint8Array(OI.flatMap((II => {
+           let {
+             color: JI
+           } = II;
+           return [...JI]
+         })))),
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L115-L128` → after: `L281-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L281-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L281-L316) · [Before (L115-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L115-L128)

```diff
-     const dD = xD([0, 0, 0], [0, 0, 0], .07),
-       uD = (0, sD.c)((0, kD.h)(dD), "mobIdle"),
-       pD = xD([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       zD = xD([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       jD = (0, sD.c)((0, kD.h)(pD), "gunReady"),
-       tD = (0, sD.c)((0, kD.h)(zD), "gunAimed")
-   },
-   38869: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => UD,
-       i: () => pD
-     });
-     var kD = FD(1984),
-       sD = FD(4706);
+     async function lI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tI,
+         pI = null,
+         rI = !1;
+       const mI = async () => {
+         const iI = await II.requestAdapter({
+           powerPreference: CI.d
+         });
+         if (null === iI) return "error";
+         const mI = await iI.requestDevice();
+         if (rI) return mI.destroy(), "timeout";
+         pI = mI;
+         const EI = pI.lost.then((() => "error")),
+           gI = await Promise.race([UI(pI, JI), EI]);
+         return "error" === gI ? "error" : function(II) {
+           return !(II.length < dI * sI) && RI.every((JI => {
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L130-L134` → after: `L318-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L318-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L318-L322) · [Before (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L130-L134)

```diff
-     function UD(DD) {
-       var JD;
-       return {
-         ...sD.c.store,
-         yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
+     function zI() {
+       try {
+         return new URLSearchParams(window.location.search).has(vI)
+       } catch {
+         return !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L138-L141` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L335-L336) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L138-L141)

```diff
-     function xD(DD, JD) {
-       DD instanceof Promise ? DD.then(JD).catch((DD => {
-         console.error("Couldn't open the preview", DD)
-       })) : JD(DD)
+     function rJ(II) {
+       return II.includes("Web page caused context loss and was blocked")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L143-L147` → after: `L338-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L338-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L338-L349) · [Before (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L143-L147)

```diff
-     class dD {
-       constructor(DD) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, xD(DD, (DD => {
-           this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
-         }))
+ 
+     function mJ() {
+       const II = document.createElement("canvas");
+       let JI = "";
+       II.addEventListener("webglcontextcreationerror", (II => {
+         JI = II.statusMessage
+       }));
+       try {
+         var iI, pI;
+         null === (iI = II.getContext("webgl")) || void 0 === iI || null === (pI = iI.getExtension("WEBGL_lose_context")) || void 0 === pI || pI.loseContext()
+       } catch (rI) {
+         return String(rI)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L149-L151` → after: `L351-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L351-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L351-L361) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L149-L151)

```diff
-       show(DD) {
-         var JD;
-         this.view = DD, null === (JD = this.opened) || void 0 === JD || JD.show(DD)
+       return JI
+     }
+ 
+     function EJ(II) {
+       let JI;
+       try {
+         JI = II.getContext("webgl", {
+           powerPreference: CI.d
+         })
+       } catch {
+         JI = null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L153-L158` → after: `L363-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L363-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L363-L369) · [Before (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L153-L158)

```diff
-       resize(DD, JD) {
-         var FD;
-         this.size = {
-           width: DD,
-           height: JD
-         }, null === (FD = this.opened) || void 0 === FD || FD.resize(DD, JD)
+       if (null === JI) return null;
+       let iI = null;
+       try {
+         const II = JI.getParameter(JI.MAX_TEXTURE_SIZE);
+         iI = "number" === typeof II && II > 0 ? II : null
+       } catch {
+         iI = null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L160` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L371) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L160)

```diff
-       close() {
+       try {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L162-L163` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L373-L375) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L162-L163)

```diff
-         this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
-       }
+         null === (pI = JI.getExtension("WEBGL_lose_context")) || void 0 === pI || pI.loseContext()
+       } catch {}
+       return iI
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L165-L172` → after: `L377-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L377-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L377-L461) · [Before (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L165-L172)

```diff
-     class uD {
-       constructor(DD) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), xD(DD, (DD => {
-           if (this.closed) DD.close();
-           else {
-             this.opened = DD, null !== this.size && DD.resize(...this.size);
-             for (const [JD, FD] of this.cosmetics) DD.setCosmetic(JD, FD);
-             null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.parked && DD.setParked(!0)
+     const gJ = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       wJ = "mali_valhall",
+       MJ = "mali_bifrost",
+       uJ = "adreno_6",
+       xJ = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const kJ = new Set(["nvidia_pre_turing"]),
+       eJ = new Set(["intel_gen7_8"]),
+       PJ = new Set(["intel_gen11"]);
+ 
+     function DJ(II, JI) {
+       return eJ.has(JI) || "chrome_os" === II && PJ.has(JI)
+     }
+     const LJ = new Map([
+ ... (69 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L174` → after: `L463-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L463-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L463-L547) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L174)

```diff
-         }))
+           if (null === JI) return [iJ];
+           const pI = [];
+           try {
+             for (const rI of iI.extensions) null === JI.getExtension(rI) && pI.push(rI);
+             for (const [rI, mI] of Object.entries(iI.limits)) {
+               const II = JI[rI],
+                 iI = "number" === typeof II ? JI.getParameter(II) : null;
+               ("number" !== typeof iI || iI < mI) && pI.push(`limit:${rI}`)
+             }
+             const II = JI.getShaderPrecisionFormat(JI.VERTEX_SHADER, JI.HIGH_FLOAT);
+             (null === II || II.precision < iI.vertexHighFloatBits) && pI.push("precision:vertex_high_float")
+           } catch {
+             pI.push(pJ)
+           }
+           try {
+             var rI;
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L176-L177` → after: `L549-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L549-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L549-L583) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L176-L177)

```diff
-       get dev() {
-         return this.opened.dev
+     }
+ 
+     function nJ() {
+       var II, JI;
+       return null !== (II = null === (JI = NJ(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === JI ? void 0 : JI.asked) && void 0 !== II ? II : null
+     }
+     let CJ = null;
+ 
+     function FJ() {
+       return CJ
+     }
+ 
+     function NJ() {
+       let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, wI.r)("render") && "webgl1" === (0, wI.n)("renderer")) return {
+         asked: "webgl1",
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L179-L181` → after: `L585-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L585-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L585-L592) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L179-L181)

```diff
-       isReady() {
-         var DD, JD;
-         return null !== (DD = null === (JD = this.opened) || void 0 === JD ? void 0 : JD.isReady()) && void 0 !== DD && DD
+       return null
+     }
+ 
+     function AJ(II) {
+       try {
+         return II()
+       } catch {
+         return null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L183-L185` → after: `L594-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L594-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L594-L600) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L183-L185)

```diff
-       setCosmetic(DD, JD) {
-         var FD;
-         this.cosmetics.set(DD, JD), null === (FD = this.opened) || void 0 === FD || FD.setCosmetic(DD, JD)
+     }
+ 
+     function VJ(II) {
+       try {
+         return II()
+       } catch {
+         return !1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L187-L189` → after: `L602-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L602-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L602-L705) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L187-L189)

```diff
-       setNametag(DD) {
-         var JD;
-         null === (JD = this.opened) || void 0 === JD || JD.setNametag(DD)
+     }
+ 
+     function bJ(II) {
+       return "lite" === II ? "webgpu" : "webgl2" === II || "babylon" === II ? "webgl" : null
+     }
+ 
+     function WJ(II) {
+       return "none" === II || "compatibility_mode" === II
+     }
+     async function GJ() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cJ();
+       const JI = await async function(II) {
+         var JI, iI, pI, rI, mI, gI, wI, MI, uI, xI;
+         const kI = fJ(II),
+           {
+             source: eI
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L191-L193` → after: `L707-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L707-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L707-L763) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L191-L193)

```diff
-       playEmote(DD) {
-         var JD;
-         null === (JD = this.opened) || void 0 === JD || JD.playEmote(DD)
+     }
+ 
+     function jJ(II, JI, iI) {
+       let {
+         intelGen9: pI,
+         webGlArm: rI,
+         webGlDefaultFamily: mI
+       } = JI;
+       return "default" !== II ? null : pI && iI.intelGen9OnWebGl() ? "intel_gen9" : null !== rI && iI.gpuClassOnWebGl(rI) ? "gpu_class_webgl" : mI ? "gpu_wasm_arm" : null
+     }
+ 
+     function oJ(II, JI) {
+       let {
+         source: iI
+       } = JI;
+       return "pack" === iI || "claim" === iI ? void 0 : (0, oI.k)(iI, II.defaultCompatibility)
+ ... (41 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L195-L197` → after: `L765-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L765-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L765-L773) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L195-L197)

```diff
-       setArmour(DD) {
-         var JD;
-         this.armour = DD, null === (JD = this.opened) || void 0 === JD || JD.setArmour(DD)
+     }
+     let sJ = !1;
+     async function tJ(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cJ();
+       if (null === II) return null;
+       const iI = await GJ(JI);
+       return sJ = !("missing" in iI) && "webgpu" === iI.backend && "claim" === iI.source, "missing" in iI ? iI : {
+         ...iI,
+         load: II[iI.backend]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L199` → after: `L775-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L775-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L775-L791) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L199)

```diff
-       setParked(DD) {
+     }
+ 
+     function SJ(II, JI, iI) {
+       var pI;
+       return "webgpu" === II.backend && (null !== (pI = Ji(II, JI, "indirectDraws", "off", "on")) && void 0 !== pI ? pI : TJ(II, iI))
+     }
+ 
+     function TJ(II, JI) {
+       return "vega_webgpu_no_indirect" === II.vegaArm || (!(null === II.adapter || !(0, qI.u)(II.adapter, JI) || "gen9_no_indirect" !== PI.c.intel_gen9_indirect_v1) || (!(null === II.adapter || !(0, qI.r)(II.adapter, JI)) || null))
+     }
+     async function dJ(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cJ().gpu,
+         pI = arguments.length > 3 ? arguments[3] : void 0;
+       const rI = SJ(II, JI, pI);
+       if (null !== rI) return rI;
+       if (null === iI) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L201` → after: `L793-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L793-L798) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L201)

```diff
-         this.parked = DD, null === (JD = this.opened) || void 0 === JD || JD.setParked(DD)
+         const II = await (0, VI.i)(iI.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async II => (null !== II && await (0, FI.e)(II), II))), Pi, `the low-power requestAdapter didn't settle in ${Pi/1e3} s`);
+         return (0, qI.r)(null !== (mI = null === II || void 0 === II ? void 0 : II.info) && void 0 !== mI ? mI : {}, pI)
+       } catch (EI) {
+         return EI instanceof VI.d
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L203-L205` → after: `L800-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L800-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L800-L841) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L203-L205)

```diff
-       setStill(DD) {
-         var JD;
-         this.still = DD, null === (JD = this.opened) || void 0 === JD || JD.setStill(DD)
+     }
+ 
+     function aJ(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, eI.pageOperatingSystem)();
+       if ("webgpu" !== II.backend) return !1;
+       const rI = Ji(II, JI, "terrainFetch", "texture", "storage");
+       return null !== rI ? rI : null !== II.adapter && ((0, qI.m)(II.adapter, iI) || (0, qI.k)(II.adapter, pI))
+     }
+ 
+     function OJ(II, JI) {
+       if ("webgpu" !== II.backend) return !1;
+       const iI = Ji(II, JI, "skyOrder", "early", "last");
+       return null !== iI ? iI : null !== II.adapter && (0, EI.i)(II.adapter.vendor, II.adapter.architecture) === wJ
+     }
+     const YJ = new Set(["android", "chrome_os", "linux"]);
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L207-L209` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L843-L844) · [Before (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L207-L209)

```diff
-       setOrbit(DD) {
-         var JD;
-         null === (JD = this.opened) || void 0 === JD || JD.setOrbit(DD)
+       if ("webgpu" === II.backend) {
+         return (!0 === Ji(II, JI, "gpuWorkDoneTrim", "on", "off") ? jI.l : 0) | ("vega_webgpu_pacing" === II.vegaArm ? jI.o : 0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L211-L213` → after: `L846-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L846-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L846-L912) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L211-L213)

```diff
-       resetCamera() {
-         var DD;
-         null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
+       return 0
+     }
+ 
+     function zJ(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, eI.pageOperatingSystem)();
+       if ("webgl" !== II.backend) return 0;
+       const pI = Ji(II, JI, "vaoPool", "1", "0");
+       if (!(null !== pI && void 0 !== pI ? pI : "ios" === iI)) return 0;
+       const rI = !0 === Ji(II, JI, "vaoPoolSize", "256", "64");
+       return jI.r | (rI ? jI.q : 0)
+     }
+ 
+     function BJ(II, JI) {
+       return "webgpu" !== II.backend || JI && (null === II.adapter || !(0, HI.S)(II.adapter))
+     }
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L215-L217` → after: `L914-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L914-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L914-L956) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L215-L217)

```diff
-       setZoom(DD) {
-         var JD;
-         null === (JD = this.opened) || void 0 === JD || JD.setZoom(DD)
+     }
+ 
+     function Mi(II) {
+       return !!ui(II) || II instanceof Error && !(II instanceof WebAssembly.RuntimeError) && II.message.startsWith(`${NI.n.RenderSurfaceUnusable}:`)
+     }
+ 
+     function ui(II) {
+       const {
+         name: JI,
+         message: iI
+       } = null !== II && void 0 !== II ? II : {};
+       return "InvalidStateError" === JI && "string" === typeof iI && iI.startsWith("GPUDevice.")
+     }
+ 
+     function xi(II) {
+       const JI = II;
+ ... (27 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L219-L221` → after: `L958-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L958-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L958-L965) · [Before (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L219-L221)

```diff
-       async untilDrawn(DD) {
-         var JD;
-         await this.ready, await (null === (JD = this.opened) || void 0 === JD ? void 0 : JD.untilDrawn(DD))
+     }
+     async function Xi(II, JI, iI, pI, rI, mI) {
+       if ("function" !== typeof II.EJI) throw new Error("this core has no set_renderer");
+       const EI = await Li(JI, ei, iI, rI, pI, mI);
+       try {
+         II.EJI(EI)
+       } catch (gI) {
+         throw Hi(EI), gI
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L223-L227` → after: `L967-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L967-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L967-L1032) · [Before (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L223-L227)

```diff
-       drawWaitState() {
-         var DD, JD, FD;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (DD = null === (JD = (FD = this.opened).drawWaitState) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : {}
+     }
+ 
+     function Hi(II) {
+       try {
+         II.free()
+       } catch {}
+     }
+   },
+   41801: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => pI
+     });
+     const pI = {
+       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
+       limits: {
+         MAX_VERTEX_ATTRIBS: 16,
+ ... (50 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L229-L231` → after: `L1034-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1034-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1034-L1035) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L229-L231)

```diff
-       cantDraw() {
-         var DD, JD, FD;
-         return null !== (DD = null === (JD = this.opened) || void 0 === JD || null === (FD = JD.cantDraw) || void 0 === FD ? void 0 : FD.call(JD)) && void 0 !== DD && DD
+       UH() {
+         return this.module.UH()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L233-L235` → after: `L1037-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1037-L1038) · [Before (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L233-L235)

```diff
-       resize() {
-         for (var DD, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
-         this.size = FD, null === (DD = this.opened) || void 0 === DD || DD.resize(...FD)
+       loaded(II) {
+         return this.module.fJI(EI[II])
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L237-L239` → after: `L1040-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1040-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1040-L1049) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L237-L239)

```diff
-       close() {
-         var DD;
-         this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
+       ensure(II) {
+         if (this.loaded(II)) return Promise.resolve();
+         const JI = this.loading[II] ??= eI(II).then((JI => {
+           var iI;
+           const rI = this.module.sJI(EI[II], JI);
+           if (rI !== gI) throw rI === MI && (0, pI.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${II} look's file was refused (${null!==(iI=xI[rI])&&void 0!==iI?iI:rI})`)
+         }));
+         return JI.catch((() => {
+           this.loading[II] === JI && delete this.loading[II]
+         })), JI
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L242-L247` → after: `L1052-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1052-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1052-L1085) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L242-L247)

```diff
-     const pD = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(DD) {
-         this.host = DD
+ 
+     function DI(II) {
+       const JI = II;
+       return "function" !== typeof JI.sJI || "function" !== typeof JI.fJI ? null : new PI(JI)
+     }
+   },
+   41815: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => pI,
+       g: () => EI,
+       h: () => rI,
+       l: () => mI
+     });
+     const pI = 1e4;
+ 
+     function rI(II) {
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L249-L250` → after: `L1087-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1087-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1087-L1103) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L249-L250)

```diff
-       setDefaultHost(DD) {
-         this.makeDefault = DD
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const II = Date.now();
+         return new Promise((JI => {
+           let iI = null;
+           const rI = II => {
+               this.wake = null, null !== iI && clearTimeout(iI), JI(II)
+             },
+             mI = () => {
+               if (this.restoredSeen) return void rI("restored");
+               null !== iI && clearTimeout(iI);
+               const JI = Date.now() - II,
+                 EI = this.lossSeen ? pI : 1e3;
+               JI >= EI ? rI(this.lossSeen ? "not_restored" : "no_loss_event") : iI = setTimeout(mI, EI - JI)
+             };
+           this.wake = mI, mI()
+ ... (1 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L252-L257` → after: `L1105-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1105-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1105-L1107) · [Before (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L252-L257)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       stop() {
+         var II, JI;
+         this.wake = null, null === (II = this.target) || void 0 === II || II.removeEventListener("webglcontextlost", this.onLost), null === (JI = this.target) || void 0 === JI || JI.removeEventListener("webglcontextrestored", this.onRestored)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L259-L260` → after: `L1109-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1109-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1109-L1236) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L259-L260)

```diff
-       openMob(DD) {
-         return new dD(this.current().openMob(DD))
+     }
+   },
+   41821: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => uI,
+       h: () => wI,
+       l: () => MI,
+       o: () => eI,
+       q: () => kI,
+       r: () => xI,
+       v: () => DI,
+       z: () => PI
+     });
+     var pI = iI(853),
+       rI = iI(114);
+     const mI = 1,
+ ... (112 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L262-L263` → after: `L1238-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1238-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1238-L1260) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L262-L263)

```diff
-       openPet(DD) {
-         return new dD(this.current().openPet(DD))
+     }
+ 
+     function jI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, eI.g)(),
+           override: () => (0, eI.N)(!1)
+         },
+         JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GI;
+       try {
+         const iI = JI();
+         if (null === iI) return !1;
+         const pI = (0, eI.zb)(II);
+         if (!("gpu" in pI) || pI.heldBack && (!II.windows() || !(0, eI.n)(iI.family))) return !1;
+         if ("windows" === iI.os && "qualcomm" === iI.vendor && void 0 === (0, eI.j)(II, pI)) return !1;
+         const rI = "windows" === iI.os && "intel_gen9" === iI.family,
+           mI = {
+ ... (7 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L265-L266` → after: `L1262-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1262-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1262-L1280) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L265-L266)

```diff
-       openMobLineup(DD) {
-         return new dD(this.current().openMobLineup(DD))
+     }
+     var oI = iI(41883),
+       fI = iI(2322),
+       sI = iI(1076);
+ 
+     function tI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (II) {
+         case "override":
+           return `override:${null!==JI&&void 0!==JI?JI:"unknown"}`;
+         case "setting":
+           return `setting:${(0,sI.k)(!1,iI)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L268-L269` → after: `L1282-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1282-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1282-L1351) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L268-L269)

```diff
-       client() {
-         return this.current().client
+     }
+     var SI = iI(41829);
+     const TI = "wasmJoinBuild";
+     let dI = null,
+       aI = null,
+       OI = null;
+ 
+     function YI(II) {
+       OI = II
+     }
+     let RI = !1;
+ 
+     function QI() {
+       RI = !0
+     }
+ 
+ ... (54 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L271-L272` → after: `L1353-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1353-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1353-L1480) · [Before (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L271-L272)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       return dI
+     }
+ 
+     function wJ() {
+       return aI
+     }
+ 
+     function MJ(II) {
+       return II ? II.load() : Promise.resolve().then((function() {
+         var II = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw II.code = "MODULE_NOT_FOUND", II
+       })).then((II => II.bloxdWasmClient))
+     }
+ 
+     function uJ(II) {
+       uI.g.setItem(TI, II)
+ ... (112 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L274-L275` → after: `L1482-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1482-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1482-L1506) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L274-L275)

```diff
-       openCharacter(DD, JD) {
-         return new uD(this.current().openCharacter(DD, JD))
+     }
+   },
+   41831: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => MI,
+       e: () => gI,
+       i: () => uI,
+       l: () => EI
+     });
+     var pI = iI(1058),
+       rI = iI(1069);
+     let mI;
+ 
+     function EI(II) {
+       var JI;
+       const iI = mI;
+ ... (9 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L279` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1604) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L279)

```diff
-   38865: (DD, JD, FD) => {
+   38906: (II, JI, iI) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L281` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1606) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L281)

```diff
-       d: () => kD.e,
+       e: () => wI,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L283` → after: `L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1608) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L283)

```diff
-       j: () => kD.i
+       k: () => MI
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L285-L293` → after: `L1610-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1610-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1610-L1623) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L285-L293)

```diff
-     var kD = FD(38869);
-     class sD {
-       constructor(DD) {
-         this.load = DD, this.loaded = null, this.loading = null
-       }
-       run(DD) {
-         return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
-           throw this.loading = null, DD
-         })), this.loading.then(DD))
+     var pI = iI(991),
+       rI = iI(114),
+       mI = iI(836),
+       EI = iI(1082);
+     const gI = new Set;
+ 
+     function wI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gI;
+       if (EI.g) return;
+       const JI = (0, rI.pageOperatingSystem)();
+       if ("android" !== JI && "windows" !== JI) return;
+       if ("windows" === JI) {
+         if ((0, EI.c)("webgl_default")) return;
+         return II => "qualcomm" === (0, rI.normaliseGpuVendor)((0, mI.c)(II).vendor)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L296-L307` → after: `L1628-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1628-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1628-L1643) · [Before (L296-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L296-L307)

```diff
-     class UD {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(132), FD.e(319), FD.e(257), FD.e(164), FD.e(3 … [truncated]
-       }
-       openMob(DD) {
-         return this.mobScene.run((JD => JD.openMobPreview(DD)))
-       }
-       openPet(DD) {
-         return this.mobScene.run((JD => JD.openPetPreview(DD)))
-       }
-       openMobLineup(DD) {
-         return this.mobScene.run((JD => JD.openMobLineupPreview(DD)))
+ 
+     function MI(II, JI) {
+       return "override" === II ? () => !0 : JI()
+     }
+     async function uI() {
+       try {
+         const II = wI(),
+           JI = navigator.gpu;
+         if (void 0 === II || void 0 === JI) return !1;
+         const iI = await (0, mI.i)(JI, {
+           seed: !1,
+           compatibility: II
+         });
+         return "string" !== typeof iI && iI.compatibility && !(0, mI.g)(iI.adapter)
+       } catch (II) {
+         return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L309-L310` → after: `L1645-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1645-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1645-L1665) · [Before (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L309-L310)

```diff
-       openCharacter(DD, JD) {
-         return this.characterScene.run((FD => FD.openCharacterPreview(DD, JD)))
+     }
+   },
+   41829: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI,
+       f: () => wI
+     });
+     var pI = iI(841);
+     let rI = !1;
+ 
+     function mI() {
+       let II = null;
+       try {
+         return II = document.createElement("canvas").getContext("webgl2"), null !== II
+       } catch {
+         return !1
+ ... (5 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L314-L315` → after: `L1669-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L1669-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/291.js#L1669-L1678) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/291.js#L314-L315)

```diff
-     function xD(DD) {
-       return kD.i.openMobLineup(DD)
+     function EI() {
+       "hidden" === document.visibilityState && (rI = !1, document.removeEventListener("visibilitychange", EI))
+     }
+ 
+     function gI() {
+       rI || "visible" !== document.visibilityState || !(0, pI.m)() && !mI() || (rI = !0, document.addEventListener("visibilitychange", EI))
+     }
+ 
+     function wI() {
+       return rI || mI()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L4)

```diff
-   41723: (DD, JD, FD) => {
+   39084: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L6` → after: `L6-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L6-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L6-L30) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L6)

```diff
-       default: () => sJ
+       MAX_BLOCK_ID: () => pI,
+       armourReductionOf: () => dI,
+       clipSizeOf: () => TI,
+       creativeAltNames: () => wJ,
+       creativeCategoryOf: () => IJ,
+       creativeItemCategories: () => gI,
+       creativeItemCategoryIcons: () => wI,
+       creativeItemIds: () => BI,
+       dashImpulseOf: () => aI,
+       descriptionOf: () => sI,
+       displayNameOf: () => fI,
+       dropsNothing: () => RI,
+       enchantmentPerksOf: () => vI,
+       gunTypeOf: () => YI,
+       harvestsNullLevelOf: () => QI,
+       isDevOnlyItem: () => rJ,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L12` → after: `L32-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L32-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L32-L52) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L12)

```diff
-     var kD = FD(66);
-     const sD = "newPlayerDeal",
-       UD = 36e5,
-       xD = [4, 12, 20, 20, 30];
-     const dD = 12 * UD;
+     const pI = 8832,
+       rI = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       mI = "S-$SW$$R&$WX2$)$'$)$4$)$X*$I6$-$%$%$FU1$[U1$%%%$]5$b7$VY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$SP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%R_6$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$% … [truncated]
+       EI = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       gI = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       wI = {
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
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L15` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L55-L59) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L15)

```diff
-       return DD - dD
+       let JI = null;
+       return iI => {
+         var pI;
+         return JI ??= (0, uI.w)(II, 10405), null !== (pI = JI[iI]) && void 0 !== pI ? pI : 0
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L20` → after: `L64-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L64-L69) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L20)

```diff
-       return JD >= kD && JD < FD && (null === DD.lastShownAt || DD.lastShownAt < kD)
+       let rI = null,
+         mI = [];
+       return II => {
+         const EI = pI(II);
+         if (0 !== EI) return null === rI && (rI = JI.split(uI.r), mI = new Array(rI.length)), mI[EI - 1] ??= iI(rI[EI - 1])
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L23-L31` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L72-L73) · [Before (L23-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L23-L31)

```diff
-     function zD(DD, JD) {
-       const {
-         arrival: FD,
-         now: kD,
-         endsAt: sD,
-         playedOnDevice: dD
-       } = JD;
-       return !(kD >= sD || !dD) && (!(!pD(DD, kD, sD) && 0 !== DD.shownCount && null !== DD.lastShownAt) || "open" === FD && kD - DD.lastShownAt >= (uD = DD.shownCount, xD[Math.min(Math.max(uD, 1), xD.length) - 1] * UD));
-       var uD
+     function PI(II) {
+       return II
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L64-L129` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L77) · [Before (L64-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L64-L129)

```diff
-       let {
-         shownView: JD,
-         close: FD,
-         shownAt: sD
-       } = DD;
-       const {
-         t: UD
-       } = (0, mD.I)(), xD = (0, TD.Q)(), {
-         purchaseUnderWay: dD,
-         notice: uD,
-         needsLogin: pD,
-         buyPack: zD
-       } = (0, aD.i)("popup", (() => {
-         FD(!1)
-       })), jD = null === xD;
-       (0, kD.useEffect)((() => {
- ... (50 more removed lines; see GitHub link above)
+       return II === uI.g ? null : (0, uI.x)(II)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L133-L139` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L106-L110) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L133-L139)

```diff
-       let {
-         arm: JD,
-         children: FD
-       } = DD;
-       return (0, kD.useEffect)((() => {
-         (0, TD.I)(!0)
-       }), []), (0, TD.T)(JD, "popup"), FD
+       const JI = LI(II);
+       return null !== JI ? JI : ZI(HI, II, (() => {
+         const JI = (0, MI.f)(II);
+         return void 0 === JI ? void 0 : (0, uI.D)(JI)
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L143-L166` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L114-L117) · [Before (L143-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L143-L166)

```diff
-       let JD = null;
-       const FD = {
-         current: 1 / 0
-       };
-       let kD = () => {};
-       fD.NotificationProvider.showCustomPopup({
-         body: sD => (kD = sD, (0, RD.jsx)(oD, {
-           arm: DD.arm,
-           children: (0, RD.jsx)(HD, {
-             shownView: DD,
-             close: DD => {
-               JD ??= DD, sD()
-             },
-             shownAt: FD
-           })
-         })),
- ... (8 more removed lines; see GitHub link above)
+       const JI = XI(II);
+       return null !== JI ? JI : ZI(qI, II, (() => {
+         var JI;
+         return null !== (JI = (0, uI.z)(fI(II))) && void 0 !== JI ? JI : void 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L175-L181` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L122) · [Before (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L175-L181)

```diff
-       const JD = Date.now() + OD;
-       return new Promise((FD => {
-         const kD = () => {
-           DD() ? (0, CD.g)() || fD.NotificationProvider.hasPopup() || (0, cD.i)() || (0, TD.s)() || (0, yD.x)() ? Date.now() > JD ? FD(!1) : setTimeout(kD, lD) : FD(!0) : FD(!1)
-         };
-         kD()
-       }))
+       return KI(II)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L187-L189` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L125-L126) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L187-L189)

```diff
-     function AD(DD, JD) {
-       var FD;
-       return (null === (FD = WD) || void 0 === FD ? void 0 : FD.accountId) === JD && WD.shownCount === DD.shownCount
+     function SI(II) {
+       return yI(II)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L192-L193` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L129-L130) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L192-L193)

```diff
-     function DJ(DD, JD, FD) {
-       return !!AD(JD, FD) && (WD = null, (0, TD.x)(FD), gD(DD), !0)
+     function TI(II) {
+       return cI(II)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L195-L222` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L132-L134) · [Before (L195-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L195-L222)

```diff
-     async function JJ(DD, JD, FD, kD) {
-       if (wD) return !1;
-       let sD;
-       wD = !0;
-       try {
-         sD = await async function(DD) {
-           const {
-             newPlayerDeal: JD,
-             counted: FD
-           } = await (0, SD.postJsonWithMetricsCookiesAndJsonResponse)(`${LD.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: DD
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: JD,
- ... (12 more removed lines; see GitHub link above)
+ 
+     function dI(II) {
+       return nI(II)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L226-L302` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L137-L138) · [Before (L226-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L226-L302)

```diff
-     function kJ(DD, JD, FD, sD, UD) {
-       var xD;
-       const {
-         gameState: dD
-       } = (0, eD.p)(["gameState"]), tD = "landingPage" === dD, {
-         pointing: yD
-       } = (0, ID.h)(), hD = (0, kD.useRef)(yD);
-       hD.current = yD;
-       const rD = (0, kD.useRef)(DD);
-       rD.current = DD;
-       const GD = (0, kD.useRef)(JD);
-       GD.current = JD;
-       const LD = (0, kD.useRef)(FD);
-       LD.current = FD;
-       const [SD, fD] = (0, kD.useState)(null), cD = (0, kD.useRef)(0), CD = (0, kD.useRef)(0), ZD = (0, kD.useRef)(!1), VD = (0, kD.useCallback)((DD => {
-         "open" === function(DD) {
- ... (61 more removed lines; see GitHub link above)
+     function aI(II) {
+       return CI(II)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L305-L394` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L141-L142) · [Before (L305-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L305-L394)

```diff
-     function sJ() {
-       const {
-         userContext: DD
-       } = (0, VD.b)(), JD = (0, hD.usePurchasesAllowed)(), [FD, UD] = (0, kD.useState)(iD.j);
-       (0, kD.useEffect)((() => (UD((0, iD.j)()), (0, iD.k)(UD))), []);
-       const xD = (0, TD.e)(DD);
-       ! function(DD, JD, FD) {
-         const [UD, xD] = (0, kD.useState)(0);
-         (0, kD.useEffect)((() => {
-           if (!JD || null === DD) return;
-           if (null !== FD) return void(0, TD.E)(DD, (0, iD.d)());
-           if (null !== (0, TD.h)(DD)) return;
-           let kD, UD = !1;
-           return (0, GD.getBillingClient)().getOfferings(sD).then((JD => {
-             let {
-               offering: FD
- ... (74 more removed lines; see GitHub link above)
+     function OI(II) {
+       return FI(II)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L417-L431` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L146) · [Before (L417-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L417-L431)

```diff
-       let {
-         endsAt: JD,
-         className: FD,
-         children: kD
-       } = DD;
-       return (0, yD.jsxs)(dD.e, {
-         level: 2,
-         as: "span",
-         className: UD()("NewPlayerDealClock", FD),
-         children: [(0, yD.jsx)(zD.e, {
-           name: "hourglass"
-         }), (0, yD.jsx)(pD.e, {
-           toTime: JD
-         }), kD]
-       })
+       return NI(II)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L435-L506` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L150) · [Before (L435-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L435-L506)

```diff
-       let {
-         offered: JD,
-         needsLogin: FD,
-         busy: kD,
-         highlight: sD,
-         lit: pD,
-         onBuy: zD
-       } = DD;
-       const {
-         t: hD
-       } = (0, xD.I)(), {
-         pack: rD
-       } = JD, GD = (0, tD.d)(JD.package), BD = hD("newPlayerDeal:split", {
-         usual: rD.usualGems.toLocaleString(),
-         bonus: (rD.gems - rD.usualGems).toLocaleString()
-       });
- ... (56 more removed lines; see GitHub link above)
+       return 0 !== VI(II)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L510-L548` → after: `L154-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L154-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L154-L186) · [Before (L510-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L510-L548)

```diff
-       let {
-         view: JD,
-         needsLogin: FD,
-         busy: sD,
-         highlight: uD,
-         lit: pD = !1,
-         limitBelow: zD = !0,
-         onBuy: jD
-       } = DD;
-       const {
-         t: tD
-       } = (0, xD.I)();
-       return (0, yD.jsxs)("div", {
-         className: UD()("NewPlayerDealPacks", JD.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [JD.packs.map(((DD, JD) => (0, yD.jsxs)(kD.Fragment, {
-           children: [JD > 0 && (0, yD.jsx)("div", {
- ... (23 more removed lines; see GitHub link above)
+       return bI(II)
+     }
+ 
+     function UI(II) {
+       return 0 !== AI(II)
+     }
+ 
+     function lI(II) {
+       const JI = WI(II);
+       if (void 0 === JI || JI.startsWith(uI.o)) return null === JI || void 0 === JI ? void 0 : JI.slice(uI.o.length);
+       const iI = (0, MI.f)(II);
+       return void 0 === iI ? void 0 : `${iI}${uI.r}${JI}`
+     }
+ 
+     function vI(II) {
+       var JI;
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L578-L581` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L190-L195) · [Before (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L578-L581)

```diff
-       return (null === DD || !(0, GD.q)(DD)) && ((0, sD.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${JD.pack.packageId}`
-       }), null !== DD && (0, GD.u)(DD), (0, rD.t)() || qD(JD.pack.gems), !0)
+       var iI;
+       return 0 !== ((null !== (iI = oI(II)) && void 0 !== iI ? iI : 0) & JI)
+     }
+ 
+     function iJ(II) {
+       return JJ(II, uI.e.OnlyInSearch)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L585-L592` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L199) · [Before (L585-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L585-L592)

```diff
-       zD.NotificationProvider.showCustomPopup({
-         body: JD => (0, SD.jsx)(ID, {
-           gems: DD,
-           close: JD
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return JJ(II, uI.e.OnlyInCategory)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L596-L619` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L203) · [Before (L596-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L596-L619)

```diff
-       let {
-         gems: JD,
-         close: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, pD.I)();
-       return (0, SD.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, SD.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, SD.jsx)(eD.e, {
-             name: "circle-check"
-           }), (0, SD.jsx)(yD.d, {
-             amount: JD
-           }), (0, SD.jsx)("span", {
- ... (8 more removed lines; see GitHub link above)
+       return JJ(II, uI.e.DevOnly)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L623-L677` → after: `L207-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L207-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L207-L227) · [Before (L623-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L623-L677)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: FD
-       } = (0, jD.b)(), sD = (DD, FD) => {
-         JD(), (0, UD.c)(DD, FD, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: dD,
-         notice: pD,
-         buy: zD
-       } = (0, xD.o)(sD), tD = (0, uD.usePageBillingEligible)(FD), eD = (0, BD.j)(), yD = null === eD ? !tD : eD.guest && !FD.isLoggedIn();
-       return {
-         purchaseUnderWay: dD,
-         notice: pD,
-         needsLogin: yD,
- ... (39 more removed lines; see GitHub link above)
+       return !JJ(II, uI.e.HiddenByDefault) && void 0
+     }
+ 
+     function EJ(II, JI, iI, pI) {
+       var rI;
+       const mI = null !== (rI = oI(II)) && void 0 !== rI ? rI : 0;
+       return 0 !== (mI & uI.e.DisabledInPublicLobbies) && JI || 0 !== (mI & uI.e.DisabledInProduction) && !0 || !iI || !pI && 0 !== (mI & uI.e.DevOnly)
+     }
+     let gJ = null;
+ 
+     function wJ() {
+       if (null === gJ) {
+         const II = EI.split(uI.r),
+           JI = new Map,
+           iI = new uI.t(mI);
+         let pI = 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L681-L682` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/292.js#L233) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/292.js#L681-L682)

```diff
-   },
-   38919: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/293.js#L4)

```diff
-   38950: (DD, JD, FD) => {
+   39416: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L8` → after: `L1835-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1835-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/293.js#L1835-L1982) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/293.js#L8)

```diff
-     const kD = 10
+     var pI = iI(468);
+     const rI = "bedwarsHud:",
+       mI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function EI(II) {
+       if ("" !== II) return {
+         "--team": (0, pI.V)(II),
+         "--teamText": (0, pI.Z)(II)
+       }
+     }
+ 
+     function gI(II) {
+       return `${(0,pI.T)(II)} Bed`
+     }
+ 
+     function wI(II) {
+ ... (132 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [293, 294];
+ export const ids = [294];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L241` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/294.js#L4) · [Before (L4-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L241)

```diff
-   41665: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => rD,
-       i: () => eD,
-       l: () => hD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(4316),
-       xD = FD(12639),
-       dD = FD(41676),
-       uD = FD(1447),
-       pD = FD(12636),
-       zD = FD(41669),
-       jD = FD(1349);
- 
- ... (222 more removed lines; see GitHub link above)
+   41613: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L244-L245` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/294.js#L7-L8) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/294.js#L244-L245)

```diff
-       f: () => yD,
-       j: () => jD
+       d: () => cI,
+       f: () => CI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L247-L272` → after: `L10-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L10-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/294.js#L10-L81) · [Before (L247-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/294.js#L247-L272)

```diff
-     var kD = FD(38950);
-     const sD = !1,
-       UD = 12e3,
-       xD = 101,
-       dD = kD.e,
-       uD = (() => {
-         const DD = (UD / 1e3) ** (1 / (xD - 2)),
-           JD = 1e3 / dD,
-           FD = [0, 0];
-         for (let kD = 2; kD <= xD; kD++) FD.push(FD[kD - 1] + Math.round(JD * DD ** (kD - 2)) * dD);
-         return FD
-       })();
- 
-     function pD(DD) {
-       return DD < xD ? uD[DD + 1] - uD[DD] : UD
-     }
- ... (10 more removed lines; see GitHub link above)
+     var pI = iI(41604),
+       rI = iI(6500),
+       mI = iI(41619),
+       EI = iI(6513);
+     const gI = new(iI(41625).d)(new URL(iI.p + iI.u(44), iI.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var wI = iI(1169),
+       MI = iI(114);
+     const uI = 3e4,
+       xI = 1e4;
+     let kI = null,
+       eI = !1,
+       PI = 0;
+     const DI = new Map;
+ ... (56 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L274-L307` → after: `L83-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L83-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/294.js#L83-L217) · [Before (L274-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/294.js#L274-L307)

```diff
-         level: JD,
-         xpIntoLevel: DD - zD(JD),
-         xpForNextLevel: pD(JD)
-       }
-     }
-     const tD = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
-         ["emerald", 60],
-         ["amethyst", 80],
-         ["ruby", 100]
-       ],
-       eD = {
- ... (18 more removed lines; see GitHub link above)
+         canvas: II,
+         x: Math.round((II.width - JI) / 2),
+         width: JI,
+         y: 0,
+         height: II.height
+       }
+     }
+ 
+     function cI(II, JI, iI, rI) {
+       return new Promise((mI => {
+         let gI = !1;
+         const uI = rI => {
+           (0, pI.e)((() => {
+             if (!JI() || !II.isConnected) return void mI();
+             const pI = yI(II),
+               kI = nI(pI);
+ ... (119 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L310-L355` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/294.js#L220-L225) · [Before (L310-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/294.js#L310-L355)

```diff
-   41676: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => uD,
-       h: () => dD,
-       i: () => tD,
-       m: () => pD,
-       o: () => eD
-     });
-     var kD = FD(132),
-       sD = FD(4316),
-       UD = FD(4323),
-       xD = FD(4307);
-     const dD = 3,
-       uD = 64,
-       pD = 20,
-       zD = 64,
- ... (30 more removed lines; see GitHub link above)
+   41619: (II, JI, iI) => {
+     function pI(II) {
+       for (let JI = 3; JI < II.length; JI += 4)
+         if (0 !== II[JI]) return !0;
+       return !1
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L359` → after: `L235-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L235-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/294.js#L235-L600) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/294.js#L359)

```diff
-     const kD = 10
+     var pI = iI(2129),
+       rI = iI(4984),
+       mI = iI(5007);
+ 
+     function EI(II) {
+       var JI;
+       return {
+         ...rI.e.store,
+         yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
+       }
+     }
+ 
+     function gI(II, JI) {
+       II instanceof Promise ? II.then(JI).catch((II => {
+         console.error("Couldn't open the preview", II)
+       })) : JI(II)
+ ... (350 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [293, 295];
+ export const ids = [295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L303) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/295.js#L4)

```diff
-   55352: (DD, JD, FD) => {
+   42162: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => mI
+     });
+     var pI = iI(66),
+       rI = iI(5779);
+ 
+     function mI(II, JI, iI) {
+       const mI = (0, pI.useRef)(null),
+         {
+           width: EI,
+           height: gI
+         } = (0, rI.c)(II);
+       (0, pI.useEffect)((() => {
+         const iI = JI(II.current);
+         return mI.current = iI, () => {
+ ... (284 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L6-L9` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/295.js#L305-L306) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/295.js#L6-L9)

```diff
-       GameAchievementsPanel: () => TD,
-       default: () => bD
-     });
-     FD(41656);
+       FrontlineMvpLineup: () => uI
+     });
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L11` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/295.js#L308) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/295.js#L11)

```diff
-       sD = FD(1319),
+       rI = iI(1427),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L13-L31` → after: `L310-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/295.js#L310-L314) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/295.js#L13-L31)

```diff
-       xD = FD(1299),
-       dD = FD(12639),
-       uD = FD(44587),
-       pD = FD(1447),
-       zD = FD(44573),
-       jD = FD(1530),
-       tD = FD(1862),
-       eD = FD(1788),
-       yD = FD(44600),
-       hD = FD(44657),
-       rD = (FD(44679), FD(4323)),
-       GD = FD(12636),
-       BD = FD(44634),
-       LD = FD(44647),
-       SD = FD(44665),
-       fD = FD(41669),
- ... (3 more removed lines; see GitHub link above)
+       EI = iI(39196),
+       gI = iI(42143),
+       wI = iI(42162),
+       MI = iI(1453);
+     const uI = (0, pI.memo)((function(II) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L33` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/295.js#L316) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/295.js#L33)

```diff
-         view: JD,
+         players: JI,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L36-L42` → after: `L319-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L319-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/295.js#L319-L356) · [Before (L36-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/295.js#L36-L42)

```diff
-       const {
-         t: kD
-       } = (0, pD.I)(), sD = (0, fD.q)(kD, JD);
-       return null !== sD && (0, nD.jsx)("span", {
-         className: UD()("AchievementProgressNote", FD),
-         title: kD("achievements:progressLimitDetail"),
-         children: sD
+       const rI = (0, pI.useRef)(null),
+         uI = (0, pI.useMemo)((() => JI.map((II => {
+           let {
+             cosmetics: JI,
+             size: iI,
+             heldGun: pI
+           } = II;
+           return {
+             cosmetics: JI,
+             size: iI,
+             fn: pI.name,
+             animation: pI.aimed ? gI.e : gI.f
+           }
+         }))), [JI]),
+         xI = function(II) {
+           const [JI, iI] = (0, pI.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L44-L266` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/295.js#L358) · [Before (L44-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/295.js#L44-L266)

```diff
-     }
-     var ID = FD(44625);
- 
-     function cD(DD) {
-       let {
-         view: JD,
-         context: FD
-       } = DD;
-       const {
-         t: kD,
-         selectedLanguage: sD
-       } = (0, pD.I)(), xD = null === JD.unlockedAt, dD = (0, fD.k)(kD, JD), uD = xD || JD.toClaim ? (0, fD.S)(kD, sD.code, JD.xp) : null, zD = FD.rarities.get(JD.key), tD = (0, LD.l)(kD, sD.code, JD, Date.now()), yD = null === FD.claims && JD.scope !== rD.W ? kD("achievements:cla … [truncated]
-         game: (0, fD.u)(kD, JD.scope)
-       }) : kD("achievements:toClaimTag");
-       return (0, nD.jsxs)(jD.e, {
-         level: 2,
- ... (207 more removed lines; see GitHub link above)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   38972: (DD, JD, FD) => {
+   69286: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       MobPreview: () => xI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(42162),
+       gI = iI(39196),
+       wI = iI(42143),
+       MI = iI(1453);
+ 
+     function uI(II) {
+       return gI.g.openMob(II)
+     }
+     const xI = (0, pI.memo)((function(II) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L6-L117` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/296.js#L40-L60) · [Before (L6-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/296.js#L6-L117)

```diff
-       b: () => SD,
-       e: () => fD,
-       h: () => LD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1988),
-       xD = FD(693),
-       dD = FD(4090),
-       uD = FD(1447),
-       pD = FD(2227),
-       zD = FD(1862),
-       jD = FD(2845),
-       tD = FD(2342),
-       eD = FD(2445),
-       yD = FD(4494),
- ... (96 more removed lines; see GitHub link above)
+       d: () => mI
+     });
+     var pI = iI(66),
+       rI = iI(5779);
+ 
+     function mI(II, JI, iI) {
+       const mI = (0, pI.useRef)(null),
+         {
+           width: EI,
+           height: gI
+         } = (0, rI.c)(II);
+       (0, pI.useEffect)((() => {
+         const iI = JI(II.current);
+         return mI.current = iI, () => {
+           iI.close(), mI.current = null
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L120` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/296.js#L63) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/296.js#L120)

```diff
-   38955: (DD, JD, FD) => {
+   42143: (II, JI, iI) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L123-L281` → after: `L66-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L66-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/296.js#L66-L95) · [Before (L123-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/296.js#L123-L281)

```diff
-       h: () => lD,
-       l: () => PD,
-       m: () => vD
-     });
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(4956),
-       dD = FD(4706),
-       uD = FD(702);
-     var pD = FD(1447),
-       zD = FD(1748),
-       jD = FD(4915),
-       tD = FD(5123),
-       eD = FD(5147),
-       yD = FD(4987),
- ... (143 more removed lines; see GitHub link above)
+       f: () => xI,
+       j: () => wI
+     });
+     var pI = iI(42152),
+       rI = iI(42145);
+ 
+     function mI(II, JI) {
+       let [iI, pI, rI] = II;
+       return [0, .5, 1].map((II => ({
+         timeFraction: II,
+         rotation: {
+           ci: "catmull-rom-spline",
+           point: [iI, pI, rI + (.5 === II ? JI : 0)]
+         }
+       })))
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L283-L324` → after: `L97-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L97-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/296.js#L97-L129) · [Before (L283-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/296.js#L283-L324)

```diff
-           children: [(0, ED.jsx)(bD.b, {}), yD("seasonPass:saveForLater")]
-         }), null !== SD && (0, ED.jsxs)("div", {
-           className: "SeasonPassRewardPreviewError SmallTextBold",
-           children: [(0, ED.jsx)(hD.e, {
-             name: "triangle-exclamation"
-           }), " ", yD(SD)]
-         })]
-       })
-     }
-     var HD = FD(5141),
-       oD = FD(4632);
-     let gD = null;
- 
-     function vD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       PD((0, ED.jsx)(QD, {
- ... (26 more removed lines; see GitHub link above)
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((II => ({
+               timeFraction: II,
+               rotation: {
+                 ci: "catmull-rom-spline",
+                 point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
+               }
+             })))
+           },
+           ArmLeftMesh: {
+             timeline: mI(II, iI)
+           },
+           ArmRightMesh: {
+             timeline: mI(JI, -iI)
+           }
+         }
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L328-L533` → after: `L133-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L133-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/296.js#L133-L242) · [Before (L328-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/296.js#L328-L533)

```diff
-       let {
-         reward: FD,
-         rewardKey: sD,
-         confirmedSkipPrice: dD
-       } = DD;
-       const {
-         t: uD,
-         selectedLanguage: zD
-       } = (0, pD.I)(), {
-         userContext: GD
-       } = (0, SD.b)(), BD = (0, eD.d)("listen"), fD = "loaded" === BD.status ? BD.view : null, ID = (0, jD.v)(FD), cD = (0, kD.useMemo)((() => null === ID ? (0, jD.p)(FD) : null), [FD, ID]), {
-         tier: CD,
-         track: ZD
-       } = sD, VD = null !== fD && CD === fD.config.tierCount, bD = null !== (JD = null === fD || void 0 === fD ? void 0 : fD.tileState(sD)) && void 0 !== JD ? JD : null, TD = (0, yD.e)((0, jD.k)(FD)), iD = (0, HD.y)(), mD = "superGemBonus" === FD.kind && "claimed" === bD ? FD.bun … [truncated]
-         bonuses: KD,
-         loading: YD
- ... (190 more removed lines; see GitHub link above)
+       return {
+         ...rI.e.store,
+         yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
+       }
+     }
+ 
+     function gI(II, JI) {
+       II instanceof Promise ? II.then(JI).catch((II => {
+         console.error("Couldn't open the preview", II)
+       })) : JI(II)
+     }
+     class wI {
+       constructor(II) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
+           this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
+         }))
+ ... (94 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L536-L575` → after: `L245-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L245-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/296.js#L245-L276) · [Before (L536-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/296.js#L536-L575)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
-       }
-       save(DD, JD) {
-         DD !== this.userContext && this.sendHeld(), this.userContext = DD;
-         for (const [kD, sD] of JD) this.pending.set(kD, sD);
-         if (null !== this.timer) return;
-         const FD = this.lastSentAt + 1100 - Date.now();
-         FD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), FD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
-       }
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
-       }
- ... (24 more removed lines; see GitHub link above)
+         this.host = null, this.makeDefault = null
+       }
+       setHost(II) {
+         this.host = II
+       }
+       setDefaultHost(II) {
+         this.makeDefault = II
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
+         }
+         return this.host
+       }
+       openMob(II) {
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L578-L591` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/296.js#L279) · [Before (L578-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/296.js#L578-L591)

```diff
- 
-     function xD() {
-       return UD.whenSaved()
-     }
- 
-     function dD(DD, JD) {
-       for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
-       if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
-       else
-         for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
-           BD: FD,
-           LD: sD
-         })
-     }
+     (0, mI.e)((() => uI.client()))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L593-L594` → after: `L281-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L281-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/296.js#L281-L320) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/296.js#L593-L594)

```diff
-   38993: () => {},
-   39001: () => {}
+   39196: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => pI.c,
+       c: () => EI,
+       g: () => pI.f
+     });
+     var pI = iI(39205);
+     class rI {
+       constructor(II) {
+         this.load = II, this.loaded = null, this.loading = null
+       }
+       run(II) {
+         return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
+           throw this.loading = null, II
+         })), this.loading.then(II))
+       }
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L4)

```diff
-   55379: (DD, JD, FD) => {
+   42112: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L6)

```diff
-       CharacterCustomisationUI: () => fJ
+       default: () => rJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L61` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L15) · [Before (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L61)

```diff
-     var kD = FD(66),
-       sD = FD(3876),
-       UD = FD(6261),
-       xD = FD(6225),
-       dD = FD(1385),
-       uD = FD(1393),
-       pD = FD(1319),
-       zD = FD.n(pD),
-       jD = FD(757),
-       tD = FD(702),
-       eD = FD(693),
-       yD = FD(414),
-       hD = FD(1447),
-       rD = FD(2428),
-       GD = FD(1984),
-       BD = FD(4429),
- ... (38 more removed lines; see GitHub link above)
+     var pI = iI(66);
+     const rI = "newPlayerDeal",
+       mI = 36e5,
+       EI = [4, 12, 20, 20, 30];
+     const gI = 12 * mI;
+ 
+     function wI(II) {
+       return II - gI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L63-L127` → after: `L17-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L17-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L17-L31) · [Before (L63-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L63-L127)

```diff
-     class aD extends ED.c {
-       constructor() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ND;
-         super("saved outfits", (async JD => {
-           const FD = DD.isFor(JD.whamm),
-             kD = new Map(DD.slots),
-             sD = await YD.b.getSavedOutfits(JD);
-           return FD ? DD.overlay(sD, kD) : sD
-         })), this.unsaved = DD, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
-       }
- ... (49 more removed lines; see GitHub link above)
+ 
+     function MI(II, JI, iI) {
+       const pI = wI(iI);
+       return JI >= pI && JI < iI && (null === II.lastShownAt || II.lastShownAt < pI)
+     }
+ 
+     function uI(II, JI) {
+       const {
+         arrival: iI,
+         now: pI,
+         endsAt: rI,
+         playedOnDevice: gI
+       } = JI;
+       return !(pI >= rI || !gI) && (!(!MI(II, pI, rI) && 0 !== II.shownCount && null !== II.lastShownAt) || "open" === iI && pI - II.lastShownAt >= (wI = II.shownCount, EI[Math.min(Math.max(wI, 1), EI.length) - 1] * mI));
+       var wI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L129-L131` → after: `L33-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L33-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L33-L61) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L129-L131)

```diff
-     const RD = new aD;
-     var HD = FD(1748),
-       oD = FD(1349);
+     var xI = iI(453),
+       kI = iI(2048),
+       eI = iI(12),
+       PI = iI(2228),
+       DI = iI(2771),
+       LI = iI(4836),
+       XI = iI(4841),
+       HI = iI(2704),
+       qI = iI(1574),
+       hI = iI(1488);
+     var ZI = iI(1857),
+       KI = iI(32),
+       yI = iI(1259),
+       cI = iI(4651),
+       nI = iI(1866),
+       CI = iI(4659),
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L135-L136` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L65-L67) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L135-L136)

```diff
-         wornOutfit: JD,
-         onApply: FD
+         shownView: JI,
+         close: iI,
+         shownAt: rI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L140-L159` → after: `L71-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L71-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L71-L92) · [Before (L140-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L140-L159)

```diff
-       } = (0, hD.I)(), {
-         accountId: UD,
-         data: xD
-       } = (0, ED.e)(RD, !1), {
-         userContext: uD
-       } = (0, dD.b)();
- 
-       function pD(DD) {
-         var FD;
-         (0, LD.e)(null !== (FD = RD.getState().data) && void 0 !== FD ? FD : [], JD, DD) ? MD.h.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): RD.save(DD, JD)
-       }
-       return (0, kD.useEffect)((() => {
-         RD.ensureLoaded()
-       }), []), null === xD || UD !== uD.whamm ? null : (0, oD.jsxs)("div", {
- ... (4 more removed lines; see GitHub link above)
+       } = (0, WI.D)(), EI = (0, VI.J)(), {
+         purchaseUnderWay: gI,
+         notice: wI,
+         needsLogin: MI,
+         buyPack: uI
+       } = (0, tI.g)("popup", (() => {
+         iI(!1)
+       })), xI = null === EI;
+       (0, pI.useEffect)((() => {
+         xI && iI(!1)
+       }), [xI, iI]);
+       const kI = null !== EI && void 0 !== EI ? EI : JI;
+       (0, pI.useLayoutEffect)((() => {
+         rI.current = performance.now()
+       }), [rI]);
+       const eI = II => {
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L161-L224` → after: `L94-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L94-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L94-L127) · [Before (L161-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L161-L224)

```diff
-           className: "CharacterPresetsGrid SavedOutfitsGrid",
-           children: xD.map(((DD, kD) => {
-             const xD = (0, LD.n)(DD);
-             return (0, oD.jsxs)("div", {
-               className: zD()("SavedOutfitSlot", {
-                 SavedOutfitSlotFilled: !xD
-               }),
-               children: [(0, oD.jsxs)("div", {
-                 ...(0, nD.gb)(),
-                 role: xD ? "button" : "link",
-                 "data-pad-focusable": !0,
-                 className: zD()("CharacterPresetCard SavedOutfitCard", {
-                   SavedOutfitCardEmpty: xD,
-                   CharacterPresetCardActive: !xD && (0, LD.i)(DD, JD)
-                 }),
-                 onClick: () => {
- ... (48 more removed lines; see GitHub link above)
+           className: "NewPlayerDealPopupSub",
+           children: mI("newPlayerDeal:samePrice")
+         }), (0, SI.jsx)(fI.e, {
+           className: "NewPlayerDealClockBig",
+           endsAt: kI.endsAt,
+           children: (0, SI.jsx)("span", {
+             className: "NewPlayerDealClockLimit",
+             children: mI("newPlayerDeal:limit")
+           })
+         }), (0, SI.jsx)(fI.f, {
+           view: kI,
+           needsLogin: MI,
+           busy: gI,
+           highlight: null,
+           lit: !0,
+           limitBelow: !1,
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L242-L247` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L134-L135) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L242-L247)

```diff
-         BD: JD,
-         LD: FD,
-         missingRanks: kD,
-         playerRanks: sD,
-         canBuy: UD,
-         closePopup: xD
+         arm: JI,
+         children: iI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L249-L313` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L137-L139) · [Before (L249-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L249-L313)

```diff
-       const {
-         t: dD
-       } = (0, hD.I)(), uD = (0, qD.o)(Date.now()), pD = eD.o.find((DD => sD.includes(DD.rank))), zD = dD((void 0 === pD ? uD : (0, qD.j)(pD.id)).nameKey), {
-         title: jD,
-         subtitle: yD,
-         textOpts: rD,
-         soldRankUnlocks: GD
-       } = function(DD, JD, FD, kD) {
-         const sD = DD.find((DD => !(0, eD.g)(eD.o, DD)));
-         if (void 0 === sD) return {
-           title: FD.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === sD) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
- ... (49 more removed lines; see GitHub link above)
+       return (0, pI.useEffect)((() => {
+         (0, VI.B)(!0)
+       }), []), (0, VI.N)(JI, "popup"), iI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L318-L320` → after: `L142-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L142-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L142-L167) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L318-L320)

```diff
-     function WD(DD, JD) {
-       const FD = (0, rD.m)(DD, JD);
-       return void 0 === (null === FD || void 0 === FD ? void 0 : FD.colourGroup) ? null : `${FD.cosmeticPack}_${DD}_${FD.colourGroup}`
+     function aI(II) {
+       let JI = null;
+       const iI = {
+         current: 1 / 0
+       };
+       let pI = () => {};
+       ZI.NotificationProvider.showCustomPopup({
+         body: rI => (pI = rI, (0, SI.jsx)(dI, {
+           arm: II.arm,
+           children: (0, SI.jsx)(TI, {
+             shownView: II,
+             close: II => {
+               JI ??= II, rI()
+             },
+             shownAt: iI
+           })
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L323-L332` → after: `L174-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L174-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L174-L181) · [Before (L323-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L323-L332)

```diff
-     function AD(DD, JD) {
-       const FD = new Set,
-         kD = new Set,
-         sD = new Set;
-       for (const UD of Object.keys(rD.h[DD])) {
-         const xD = WD(DD, UD);
-         null !== xD && ((0, wD.B)(DD, UD, JD) ? (kD.add(xD), (0, wD.G)((0, rD.m)(DD, UD).cosmeticPack, JD) || sD.add(xD)) : FD.add(xD))
-       }
-       for (const UD of FD) kD.has(UD) && sD.add(UD);
-       return sD
+     function UI(II) {
+       const JI = Date.now() + QI;
+       return new Promise((iI => {
+         const pI = () => {
+           II() ? (0, CI.e)() || ZI.NotificationProvider.hasPopup() || (0, nI.i)() || (0, VI.r)() || (0, PI.w)() ? Date.now() > JI ? iI(!1) : setTimeout(pI, RI) : iI(!0) : iI(!1)
+         };
+         pI()
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L335` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L187) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L335)

```diff
-     function DJ(DD, JD, FD) {
+     function BI(II, JI) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L337-L340` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L189) · [Before (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L337-L340)

```diff
-       const sD = (0, rD.m)(DD, JD);
-       if (void 0 === (null === sD || void 0 === sD ? void 0 : sD.colourGroup)) return null;
-       const UD = null === (kD = CD.e[sD.cosmeticPack].colourGroups) || void 0 === kD ? void 0 : kD[sD.colourGroup];
-       return !0 !== (null === UD || void 0 === UD ? void 0 : UD.showSwatchSelector) || FD.has(WD(DD, JD)) ? null : UD
+       return (null === (iI = zI) || void 0 === iI ? void 0 : iI.accountId) === JI && zI.shownCount === II.shownCount
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L343-L344` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L192-L193) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L343-L344)

```diff
-     function JJ(DD, JD, FD, kD) {
-       return !(0, wD.B)(DD, JD, FD) || kD && null !== (0, wD.p)(DD, JD, FD)
+     function IJ(II, JI, iI) {
+       return !!BI(JI, iI) && (zI = null, (0, VI.v)(iI), aI(II), !0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L346-L362` → after: `L195-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L195-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L195-L207) · [Before (L346-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L346-L362)

```diff
- 
-     function FJ(DD, JD, FD, kD) {
-       const sD = AD(DD, JD),
-         UD = [],
-         xD = Object.keys(rD.h[DD]).sort(((JD, FD) => {
-           var kD, sD, UD, xD;
-           return (null !== (kD = null === (sD = (0, rD.m)(DD, JD)) || void 0 === sD ? void 0 : sD.clientIdx) && void 0 !== kD ? kD : 0) - (null !== (UD = null === (xD = (0, rD.m)(DD, FD)) || void 0 === xD ? void 0 : xD.clientIdx) && void 0 !== UD ? UD : 0)
-         }));
-       for (const uD of xD) {
-         var dD;
-         if (!JJ(DD, uD, JD, FD)) continue;
-         const xD = DJ(DD, uD, sD),
-           pD = (0, rD.j)(uD);
-         if (null === xD || !pD) {
-           UD.push({
-             LD: uD,
- ... (1 more removed lines; see GitHub link above)
+     async function JJ(II, JI, iI, pI) {
+       if (vI) return !1;
+       let rI;
+       vI = !0;
+       try {
+         rI = await async function(II) {
+           const {
+             newPlayerDeal: JI,
+             counted: iI
+           } = await (0, hI.postJsonWithMetricsCookiesAndJsonResponse)(`${qI.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: II
+           }, {
+             retries: 1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L364-L371` → after: `L209-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L209-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L209-L217) · [Before (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L364-L371)

```diff
-           continue
-         }
-         const zD = (0, CD.j)(xD.colours),
-           jD = null !== (dD = kD[WD(DD, uD)]) && void 0 !== dD ? dD : zD;
-         (null === (0, rD.m)(DD, `${DD}_${pD[0]}_${jD}`) ? zD : jD).toString() === pD[1].toString() && UD.push({
-           LD: uD,
-           hasColours: !0
-         })
+           return {
+             newPlayerDeal: JI,
+             counted: !0 === iI
+           }
+         }(JI.shownCount)
+       } catch (mI) {
+         return console.error("New player deal: counting a showing of its popup failed", mI), !1
+       } finally {
+         vI = !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L373` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L219-L222) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L373)

```diff
-       return UD
+       return (0, VI.F)(iI, rI.newPlayerDeal), rI.counted && null !== rI.newPlayerDeal && (zI = {
+         accountId: pI,
+         shownCount: rI.newPlayerDeal.shownCount
+       }, "landingPage" === eI.d.get("gameState") && IJ(II, rI.newPlayerDeal, pI)), !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L375-L386` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L224) · [Before (L375-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L375-L386)

```diff
-     const kJ = CSS.supports("content-visibility", "auto");
- 
-     function sJ(DD, JD, FD) {
-       const sD = (0, kD.useRef)(null),
-         UD = (0, kD.useRef)(new Map),
-         xD = (0, kD.useRef)(null),
-         dD = (0, kD.useRef)(null),
-         [uD, pD] = (0, kD.useState)(new Set);
- 
-       function zD() {
-         null !== dD.current && (cancelAnimationFrame(dD.current), dD.current = null)
-       }
+     let iJ = null;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L388-L413` → after: `L226-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L226-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L226-L267) · [Before (L388-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L388-L413)

```diff
-       function jD(DD, JD, FD) {
-         if (0 === FD) return void(dD.current = null);
-         const kD = sD.current,
-           UD = kD.scrollTop;
-         kD.scrollTop += DD.getBoundingClientRect().top - kD.getBoundingClientRect().top;
-         const xD = kD.scrollTop === UD ? JD + 1 : 0;
-         dD.current = xD > 2 ? null : requestAnimationFrame((() => {
-           jD(DD, xD, FD - 1)
-         }))
-       }
-       return (0, kD.useEffect)((() => {
-         if (kJ) return;
-         const DD = new Map;
-         for (const [FD, kD] of UD.current) DD.set(kD, FD);
-         const JD = new IntersectionObserver((JD => {
-           const FD = JD.filter((DD => DD.isIntersecting));
- ... (10 more removed lines; see GitHub link above)
+     function pJ(II, JI, iI, rI, mI) {
+       var EI;
+       const {
+         gameState: gI
+       } = (0, eI.o)(["gameState"]), kI = "landingPage" === gI, {
+         pointing: PI
+       } = (0, cI.f)(), DI = (0, pI.useRef)(PI);
+       DI.current = PI;
+       const LI = (0, pI.useRef)(II);
+       LI.current = II;
+       const XI = (0, pI.useRef)(JI);
+       XI.current = JI;
+       const qI = (0, pI.useRef)(iI);
+       qI.current = iI;
+       const [hI, ZI] = (0, pI.useState)(null), nI = (0, pI.useRef)(0), CI = (0, pI.useRef)(0), FI = (0, pI.useRef)(!1), NI = (0, pI.useCallback)((II => {
+         "open" === function(II) {
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L415` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L269) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L415)

```diff
-           JD.disconnect()
+           clearTimeout(JI)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L417-L427` → after: `L271-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L271-L276) · [Before (L417-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L417-L427)

```diff
-       }), [DD]), (0, kD.useLayoutEffect)((() => {
-         var kD;
-         const sD = 0 === JD.seq ? DD[0] : DD.includes(JD.tab) ? JD.tab : null !== (kD = xD.current) && void 0 !== kD ? kD : DD[0];
-         xD.current = sD, FD(sD);
-         const dD = UD.current.get(JD.tab);
-         return 0 !== JD.seq && dD && jD(dD, 0, 30), zD
-       }), [JD]), {
-         listRef: sD,
-         listProps: {
-           onScroll: function() {
-             if (null !== dD.current) return;
+       }), [kI, AI, NI]);
+       const VI = null !== II && null !== rI && null === mI;
+       (0, pI.useEffect)((() => {
+         if (null === hI || !VI || CI.current >= hI.seq) return;
+         const II = () => nI.current === hI.seq && "landingPage" === eI.d.get("gameState"),
+           JI = setTimeout((() => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L429-L445` → after: `L278-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L278-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L278-L300) · [Before (L429-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L429-L445)

```diff
-               kD = JD.getBoundingClientRect().top,
-               uD = JD.scrollTop + JD.clientHeight >= JD.scrollHeight - 2;
-             let pD = DD[0];
-             for (const FD of DD) {
-               const DD = UD.current.get(FD);
-               DD && (uD || DD.getBoundingClientRect().top <= kD + 48) && (pD = FD)
-             }
-             pD !== xD.current && (xD.current = pD, FD(pD))
-           },
-           onWheel: zD,
-           onTouchStart: zD,
-           onPointerDown: zD,
-           onKeyDown: zD
-         },
-         isSectionDrawn: DD => kJ || uD.has(DD),
-         sectionRef: DD => JD => {
- ... (1 more removed lines; see GitHub link above)
+               iI = XI.current;
+             if (null === JI || null === iI || !II()) return;
+             CI.current = hI.seq;
+             const pI = Date.now(),
+               mI = BI(iI, rI);
+             if (!(mI || uI(iI, {
+                 arrival: hI.kind,
+                 now: pI,
+                 endsAt: JI.endsAt,
+                 playedOnDevice: KI.g.getItem(xI.ec) > 0
+               }))) return void(FI.current = !1);
+             const EI = MI(iI, pI, JI.endsAt);
+             UI(II).then((async II => {
+               const JI = LI.current;
+               II && null !== JI && XI.current === iI && (!DI.current || EI || function(II, JI) {
+                 return KI.g.getItem(lI + II) === JI
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L447` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L302) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L447)

```diff
-       }
+       }), [hI, VI, rI])
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L453-L461` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L305) · [Before (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L453-L461)

```diff
-     function uJ(DD) {
-       let {
-         emotes: JD,
-         equippedEmoteIds: FD,
-         ownedPacks: kD,
-         onUpdateLoadout: sD,
-         onEmoteSelected: UD,
-         onEquipPreviewSkin: xD
-       } = DD;
+     function rJ() {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L463-L481` → after: `L307-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L307-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L307-L318) · [Before (L463-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L463-L481)

```diff
-         t: dD
-       } = (0, hD.I)(), uD = new Set(FD), pD = FD.length >= jD.n;
-       return (0, oD.jsxs)(oD.Fragment, {
-         children: [!1, (0, oD.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, oD.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: dD("emotes:equippedCount", {
-               count: FD.length,
-               max: jD.n
-             })
-           }), (0, oD.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: dD("emotes:loadoutHint")
-           })]
-         }), (0, oD.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+         userContext: II
+       } = (0, NI.b)(), JI = (0, DI.usePurchasesAllowed)(), [iI, mI] = (0, pI.useState)(bI.h);
+       (0, pI.useEffect)((() => (mI((0, bI.h)()), (0, bI.j)(mI))), []);
+       const EI = (0, VI.b)(II);
+       ! function(II, JI, iI) {
+         const [mI, EI] = (0, pI.useState)(0);
+         (0, pI.useEffect)((() => {
+           if (!JI || null === II) return;
+           if (null !== iI) return void(0, VI.A)(II, (0, bI.d)());
+           if (null !== (0, VI.e)(II)) return;
+           let pI, mI = !1;
+           return (0, XI.getBillingClient)().getOfferings(rI).then((JI => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L483` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L320) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L483)

```diff
-               LD: jD
+               offering: iI
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L485-L543` → after: `L322-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L322-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L322-L394) · [Before (L485-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L485-L543)

```diff
-             const tD = jD,
-               eD = FD.indexOf(tD),
-               yD = -1 !== eD,
-               hD = (0, wD.B)("emote", tD, kD),
-               rD = hD || !yD && pD;
-             return (0, oD.jsxs)("div", {
-               className: zD()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
-                 SelectedCharCustomPartWrapper: yD
-               }),
-               onClick: () => {
-                 UD(tD)
-               },
-               children: [(0, oD.jsxs)("div", {
-                 className: "CharCustomPart EmoteCustomPart",
-                 children: [(0, oD.jsx)("div", {
-                   className: "EmoteCustomPartIcon",
- ... (43 more removed lines; see GitHub link above)
+             (0, VI.A)(II, null === iI ? [] : iI.packages.filter(LI.isPricedPackage))
+           }), (II => {
+             console.error("New player deal: loading its prices failed", II), mI || (pI = setTimeout((() => {
+               EI((II => II + 1))
+             }), YI))
+           })), () => {
+             mI = !0, clearTimeout(pI)
+           }
+         }), [II, JI, iI, mI])
+       }(EI, null !== (0, VI.g)(II) && (JI || null !== iI), iI);
+       const gI = (0, VI.J)();
+       return pJ(gI, (0, VI.g)(II), II, EI, iI),
+         function() {
+           const {
+             userContext: II
+           } = (0, NI.b)(), {
+ ... (57 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L545` → after: `L396-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L396-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L396-L414) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L545)

```diff
-     var pJ = FD(1530);
+   },
+   39291: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => DI,
+       f: () => XI
+     });
+     iI(39300);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(1639),
+       wI = iI(2008),
+       MI = iI(4742),
+       uI = iI(1908),
+       xI = iI(4334),
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L550-L553` → after: `L418-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L418-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L418-L420) · [Before (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L550-L553)

```diff
-         BD: FD,
-         LD: kD,
-         colourGroup: sD,
-         onPickColour: UD
+         endsAt: JI,
+         className: iI,
+         children: pI
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L555-L590` → after: `L422-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L422-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L422-L430) · [Before (L555-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L555-L590)

```diff
-       const xD = null === (JD = (0, rD.j)(kD)) || void 0 === JD ? void 0 : JD[1].toString(),
-         dD = sD.colours.map(((DD, JD) => ({
-           colour: DD,
-           index: JD
-         }))).sort(((DD, JD) => DD.colour.order - JD.colour.order));
-       return (0, oD.jsxs)(pJ.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "CharCustomisationPiecePanel",
-         children: [(0, oD.jsx)(TD.e, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: yD.D[FD]
-         }), (0, oD.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: dD.map((DD => {
- ... (20 more removed lines; see GitHub link above)
+       return (0, PI.jsxs)(gI.d, {
+         level: 2,
+         as: "span",
+         className: mI()("NewPlayerDealClock", iI),
+         children: [(0, PI.jsx)(uI.d, {
+           name: "hourglass"
+         }), (0, PI.jsx)(MI.i, {
+           toTime: JI
+         }), pI]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L598` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L436-L441) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L598)

```diff
-         name: JD
+         offered: JI,
+         needsLogin: iI,
+         busy: pI,
+         highlight: rI,
+         lit: MI,
+         onBuy: uI
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L602-L616` → after: `L445-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L445-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L445-L504) · [Before (L602-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L602-L616)

```diff
-       } = (0, hD.I)(), {
-         clientEscMenuOptions: kD
-       } = (0, ID.p)(["clientEscMenuOptions"]), sD = kD.ownCosmeticsInFirstPerson;
-       return (0, oD.jsxs)("label", {
-         className: "CharCustomisationFirstPersonToggle",
-         children: [FD("general:showInFirstPerson"), (0, oD.jsx)(tJ.d, {
-           checked: (0, jJ.e)(sD, JD),
-           onChange: DD => {
-             ID.e.setClientEscMenuOptions({
-               ownCosmeticsInFirstPerson: {
-                 ...sD,
-                 [JD]: DD.target.checked
-               }
-             })
-           }
+       } = (0, EI.D)(), {
+         pack: LI
+       } = JI, XI = (0, kI.e)(JI.package), HI = DI("newPlayerDeal:split", {
+         usual: LI.usualGems.toLocaleString(),
+         bonus: (LI.gems - LI.usualGems).toLocaleString()
+       });
+       return (0, PI.jsxs)(gI.d, {
+         level: 2,
+         className: mI()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: rI
+         }),
+         children: [(0, PI.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [MI && (0, PI.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+             "aria-hidden": !0,
+ ... (44 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L644-L647` → after: `L511-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L511-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L511-L517) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L644-L647)

```diff
-         get: {
-           kind: JD,
-           pack: FD
-         }
+         view: JI,
+         needsLogin: iI,
+         busy: rI,
+         highlight: wI,
+         lit: MI = !1,
+         limitBelow: uI = !0,
+         onBuy: xI
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L651-L661` → after: `L521-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L521-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L521-L547) · [Before (L651-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L651-L661)

```diff
-       } = (0, hD.I)();
-       return (0, oD.jsxs)(nD.P, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, yJ.f)(FD, "triedOnGet")
-         },
-         children: [(0, oD.jsx)(TD.e, {
-           name: "store"
-         }), "characters" === JD ? kD("homePage:getPack", {
-           name: (0, hJ.j)(FD)
-         }) : kD(rJ[JD])]
+       } = (0, EI.D)();
+       return (0, PI.jsxs)("div", {
+         className: mI()("NewPlayerDealPacks", JI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [JI.packs.map(((II, JI) => (0, PI.jsxs)(pI.Fragment, {
+           children: [JI > 0 && (0, PI.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, PI.jsx)("i", {})
+           }), (0, PI.jsx)(LI, {
+             offered: II,
+             needsLogin: iI,
+             busy: rI,
+             highlight: wI === II.pack.packageId,
+             lit: MI,
+             onBuy: () => {
+               xI(II)
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L664` → after: `L550-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L550-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L550-L575) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L664)

```diff
-     var BJ = FD(4407);
+   },
+   39306: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => yI,
+       g: () => nI
+     });
+     iI(39300);
+     var pI = iI(4824),
+       rI = iI(2048),
+       mI = iI(4811),
+       EI = iI(4861),
+       gI = iI(4897),
+       wI = iI(4841),
+       MI = iI(1566),
+       uI = iI(1857),
+       xI = iI(1481),
+ ... (10 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L666-L673` → after: `L577-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L577-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L577-L581) · [Before (L666-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L666-L673)

```diff
-     function LJ(DD) {
-       let {
-         locked: JD,
-         children: FD
-       } = DD;
-       return JD ? (0, oD.jsx)(SJ, {
-         children: FD
-       }) : FD
+     function KI(II, JI) {
+       return (null === II || !(0, XI.n)(II)) && ((0, rI.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${JI.pack.packageId}`
+       }), null !== II && (0, XI.s)(II), (0, LI.w)() || yI(JI.pack.gems), !0)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L677-L688` → after: `L585-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L585-L588) · [Before (L677-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L677-L688)

```diff
-       var JD;
-       let {
-         children: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, hD.I)(), {
-         userContext: sD
-       } = (0, dD.b)(), UD = null !== (JD = sD.dailyDrop) && void 0 !== JD && JD.hidden ? kD("dailyDrop:lockedFromHidden") : kD("dailyDrop:lockedFrom");
-       return (0, oD.jsx)(dJ.f, {
-         tooltipInner: (0, oD.jsx)(oD.Fragment, {
-           children: UD
+       uI.NotificationProvider.showCustomPopup({
+         body: JI => (0, hI.jsx)(cI, {
+           gems: II,
+           close: JI
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L690` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L590-L591) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L690)

```diff
-         children: FD
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L693-L694` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L594-L595) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L693-L694)

```diff
-     const fJ = (0, kD.memo)((function(DD) {
-       var JD, FD;
+ 
+     function cI(II) {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L696-L698` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L597-L598) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L696-L698)

```diff
-         sections: pD,
-         jump: ED,
-         onSectionShown: YD
+         gems: JI,
+         close: iI
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L702-L1105` → after: `L602-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L602-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L602-L612) · [Before (L702-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L702-L1105)

```diff
-       } = (0, hD.I)(), {
-         userContext: ND,
-         isUserContextUpdating: aD
-       } = (0, dD.b)(), RD = (0, sD.d)(), {
-         gameState: PD
-       } = (0, ID.p)(["gameState"]), [lD, JJ] = (0, kD.useState)({}), kJ = (0, kD.useRef)(lD);
-       kJ.current = lD;
-       const [UJ, xJ] = (0, kD.useState)({}), [dJ, pJ] = (0, kD.useState)(null), {
-         previewEmote: tJ,
-         triggerEmote: yJ
-       } = (0, SD.e)(), hJ = (0, kD.useRef)(jD.s.reduce(((DD, JD) => (DD[JD] = (0, BD.b)(JD), DD)), {})), rJ = (0, kD.useRef)(!1), SJ = (0, kD.useRef)(null), {
-         listRef: fJ,
-         listProps: nJ,
-         isSectionDrawn: qJ,
-         sectionRef: IJ
-       } = sJ(pD, ED, YD), [cJ, CJ] = (0, kD.useState)(!1), ZJ = (0, kD.useRef)(tJ);
- ... (388 more removed lines; see GitHub link above)
+       } = (0, MI.D)();
+       return (0, hI.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, hI.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, hI.jsx)(eI.d, {
+             name: "circle-check"
+           }), (0, hI.jsx)(PI.b, {
+             amount: JI
+           }), (0, hI.jsx)("span", {
+             children: pI("newPlayerDeal:added")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1107` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L614-L618) · [Before (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L1107)

```diff
-         })
+         }), (0, hI.jsx)(kI.p, {
+           className: "NewPlayerDealAddedOk",
+           onClick: iI,
+           children: pI("general:ok")
+         })]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1195-L1201` → after: `L623-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L623-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L623-L679) · [Before (L1195-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L1195-L1201)

```diff
-       var JD;
-       return null !== (JD = (0, kD.b)(xD, DD)) && void 0 !== JD ? JD : null
-     }
- 
-     function pD(DD, JD) {
-       const FD = DD[JD];
-       return void 0 === FD || null === ("pet" === JD ? dD(FD) : uD(FD)) ? null : FD
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: iI
+       } = (0, xI.b)(), rI = (II, iI) => {
+         JI(), (0, mI.d)(II, iI, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: gI,
+         notice: MI,
+         buy: uI
+       } = (0, EI.o)(rI), kI = (0, wI.usePageBillingEligible)(iI), eI = (0, HI.h)(), PI = null === eI ? !kI : eI.guest && !iI.isLoggedIn();
+       return {
+         purchaseUnderWay: gI,
+         notice: MI,
+         needsLogin: PI,
+ ... (41 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1204-L1220` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/297.js#L682) · [Before (L1204-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/297.js#L1204-L1220)

```diff
-   46524: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => UD,
-       e: () => xD
-     });
-     var kD = FD(132),
-       sD = FD(44955);
- 
-     function UD(DD, JD) {
-       return "pet" === DD || "aura" === DD ? (0, sD.d)(JD, DD) : null
-     }
- 
-     function xD(DD, JD) {
-       var FD, UD, xD;
-       return null !== (FD = null !== (UD = (0, kD.b)(DD, JD)) && void 0 !== UD ? UD : null === (xD = (0, sD.f)(JD)) || void 0 === xD ? void 0 : xD.ownInFirstPerson) && void 0 !== FD && FD
-     }
- ... (1 more removed lines; see GitHub link above)
+   39300: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   39089: (DD, JD, FD) => {
+   39331: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L9-L458` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/298.js#L8) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/298.js#L9-L458)

```diff
-     var kD = FD(6005);
- 
-     function sD() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const DD = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const JD = new BroadcastChannel(kD.g);
-         JD.postMessage({
-           stored: DD
-         }), JD.close()
-       } catch {
-         return null
-       }
-       return DD
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const pI = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [299];
+ export const ids = [298, 299];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L447) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   39107: (DD, JD, FD) => {
+   42069: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => LI,
+       g: () => eI,
+       j: () => DI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(4566),
+       EI = iI(38357),
+       gI = iI(42073),
+       wI = iI(1566),
+       MI = iI(38350),
+       uI = iI(42071),
+       xI = iI(1453);
+ 
+ ... (428 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8-L22` → after: `L451-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L451-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/299.js#L451-L479) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/299.js#L8-L22)

```diff
-       i: () => GD,
-       k: () => xD,
-       m: () => dD,
-       n: () => UD,
-       q: () => rD,
-       s: () => tD,
-       u: () => eD,
-       w: () => uD,
-       y: () => jD
-     });
-     const kD = 1179937895,
-       sD = 1313821514;
-     class UD extends Error {
-       constructor(DD) {
-         super(`GLB refused: it ${DD}`), this.reason = DD, this.name = "GlbRefused"
+       f: () => kI,
+       h: () => MI,
+       k: () => eI
+     });
+     var pI = iI(139),
+       rI = iI(4566),
+       mI = iI(4572),
+       EI = iI(4557);
+     const gI = 3,
+       wI = 64,
+       MI = 20,
+       uI = 64,
+       xI = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function kI() {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L25-L148` → after: `L482-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L482-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/299.js#L482-L490) · [Before (L25-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/299.js#L25-L148)

```diff
-     class xD extends Error {
-       constructor(DD) {
-         super(DD), this.name = "GlbError"
-       }
-     }
-     class dD extends xD {
-       constructor(DD, JD, FD) {
-         super(`fetching ${DD} failed: ${0===JD?FD:`${JD} ${FD}`}`), this.status = JD
-       }
-     }
- 
-     function uD(DD) {
-       return Reflect.get(DD, "scene")
-     }
-     const pD = 5130562,
-       zD = "is not a binary glTF 2.0 file";
- ... (108 more removed lines; see GitHub link above)
+ 
+     function eI(II) {
+       const JI = new Set(II.filter((II => {
+           var JI;
+           return "string" === typeof II && (null === (JI = (0, rI.j)(II)) || void 0 === JI ? void 0 : JI.scope) === mI.mb
+         }))),
+         iI = EI.d.filter((II => JI.has(II)));
+       return [...new Set([...iI, ...JI])].slice(0, uI)
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L150-L308` → after: `L492-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L492-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/299.js#L492-L496) · [Before (L150-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/299.js#L150-L308)

```diff
-   39096: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       packDisplayName: () => hD,
-       packModelMessage: () => rD,
-       packModelSummary: () => BD,
-       refusedPackModels: () => GD
-     });
-     var kD = FD(39102),
-       sD = FD(39107);
-     const UD = "DRACO",
-       xD = 0,
-       dD = 1,
-       uD = 0,
-       pD = 1,
-       zD = 32768;
- 
- ... (143 more removed lines; see GitHub link above)
+   39331: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => pI
+     });
+     const pI = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/300.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/300.js#L2)

```diff
- export const ids = [300];
+ export const ids = [298, 300];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   39102: (DD, JD, FD) => {
+   45082: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L7` → after: `L7-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L7-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/300.js#L7-L687) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/300.js#L7)

```diff
-       h: () => TD,
+       h: () => eI
+     });
+     iI(45089);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(1639),
+       wI = iI(38350),
+       MI = iI(45066),
+       uI = iI(42071),
+       xI = iI(45091),
+       kI = iI(1453);
+ 
+     function eI() {
+       const {
+ ... (665 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L10-L22` → after: `L690-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/300.js#L690-L693) · [Before (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/300.js#L10-L22)

```diff
-     var kD = FD(39107);
-     const sD = {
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
+     const pI = 5e3;
+     let rI = null;
+ 
+     function mI(II) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L24-L75` → after: `L695-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L695-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/300.js#L695-L713) · [Before (L24-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/300.js#L24-L75)

```diff
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
-         bounds: 16,
-         attributeMembers: 32
-       },
-       xD = 1048576,
-       dD = "is not a binary glTF 2.0 file",
-       uD = "loads data from outside the file",
-       pD = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
-       zD = {
-         POSITION: "VEC3",
-         NORMAL: "VEC3",
-         TEXCOORD_0: "VEC2",
-         COLOR_0: "VEC4"
- ... (36 more removed lines; see GitHub link above)
+         key: II,
+         atMs: performance.now()
+       }
+     }
+ 
+     function EI() {
+       return rI && performance.now() - rI.atMs < pI ? rI.key : null
+     }
+ 
+     function gI() {
+       rI = null
+     }
+   },
+   45091: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L78-L82` → after: `L716-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L716-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/300.js#L716-L766) · [Before (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/300.js#L78-L82)

```diff
-       return Number.isInteger(DD) && DD >= 0 && DD < (null !== JD && void 0 !== JD ? JD : 0)
-     }
- 
-     function LD(DD) {
-       return Number.isInteger(DD) && DD >= 0
+       let iI = 0;
+       for (const mI in II.unlocks) {
+         var rI;
+         (null === (rI = (0, pI.j)(mI)) || void 0 === rI ? void 0 : rI.scope) === JI && iI++
+       }
+       return iI
+     }
+ 
+     function mI(II) {
+       const {
+         creatorSet: JI
+       } = II, iI = [];
+       if (JI) {
+         const {
+           scope: mI,
+           name: EI
+ ... (35 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L86-L397` → after: `L770-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L770-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/300.js#L770-L785) · [Before (L86-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/300.js#L86-L397)

```diff
-       return void 0 !== DD && (!Array.isArray(DD) || DD.length > JD)
-     }
- 
-     function fD(DD, JD) {
-       return "object" === typeof DD && null !== DD && Object.keys(DD).length > JD
-     }
- 
-     function nD(DD) {
-       var JD;
-       return `${DD.normalized?"normalized ":""}${null!==(JD=kD.e[DD.componentType])&&void 0!==JD?JD:DD.componentType} ${DD.type}`
-     }
- 
-     function qD(DD) {
-       const JD = JD => {
-         var FD;
-         return null !== (FD = DD[JD]) && void 0 !== FD ? FD : -1
- ... (296 more removed lines; see GitHub link above)
+       const iI = (0, pI.j)(JI);
+       if (!iI || !(0, pI.i)(iI.scope)) return null;
+       const [rI] = mI(II), EI = null !== rI && void 0 !== rI && rI.current && rI.scope === iI.scope ? rI.achievements.find((II => II.key === JI)) : void 0;
+       return EI ? {
+         ...EI,
+         gameName: rI.name
+       } : null
+     }
+   },
+   39331: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => pI
+     });
+     const pI = 10
+   },
+   45089: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L3)

```diff
- export const ids = [301];
+ export const ids = [298, 301];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L5-L8` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L29) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L5-L8)

```diff
-   42493: (DD, JD, FD) => {
-     function kD() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   56049: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       GameAchievementsPanel: () => VI,
+       default: () => AI
+     });
+     iI(42060);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1395),
+       gI = iI(38357),
+       wI = iI(44995),
+       MI = iI(1566),
+       uI = iI(44983),
+       xI = iI(1639),
+       kI = iI(2008),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L11` → after: `L32-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L32-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L32-L43) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L11)

```diff
-       return DD instanceof Uint8Array && (!kD() || !Buffer.isBuffer(DD))
+       let {
+         view: JI,
+         className: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, MI.D)(), rI = (0, ZI.t)(pI, JI);
+       return null !== rI && (0, KI.jsx)("span", {
+         className: mI()("AchievementProgressNote", iI),
+         title: pI("achievements:progressLimitDetail"),
+         children: rI
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L15` → after: `L48-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L48-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L48-L118) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L15)

```diff
-       return DD instanceof ArrayBuffer
+       let {
+         view: JI,
+         context: iI
+       } = II;
+       const {
+         t: pI,
+         selectedLanguage: rI
+       } = (0, MI.D)(), EI = null === JI.unlockedAt, gI = (0, ZI.l)(pI, JI), wI = EI || JI.toClaim ? (0, ZI.M)(pI, rI.code, JI.xp) : null, uI = iI.rarities.get(JI.key), kI = (0, qI.i)(pI, rI.code, JI, Date.now()), PI = null === iI.claims && JI.scope !== LI.mb ? pI("achievements:cl … [truncated]
+         game: (0, ZI.A)(pI, JI.scope)
+       }) : pI("achievements:toClaimTag");
+       return (0, KI.jsxs)(xI.d, {
+         level: 2,
+         surface: EI ? "panel" : "card",
+         className: mI()("AchievementRow", (0, HI.h)(JI.difficulty), {
+           Locked: EI
+         }),
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L19-L105` → after: `L122-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L122-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L122-L159) · [Before (L19-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L19-L105)

```diff
-       return !!kD() && Buffer.isBuffer(DD)
-     }
-     var dD = FD(42501).c,
-       uD = FD(42503).e,
-       pD = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     JD.c = function(DD) {
-       if (!sD(DD) && !UD(DD) && !xD(DD)) throw new TypeError(pD);
-       var JD = !1,
-         FD = !1;
-       sD(DD) ? JD = !0 : UD(DD) && (FD = !0, DD = new Uint8Array(DD));
-       var kD, dD, zD, jD = new uD(DD),
-         tD = jD.maxCompressedLength();
-       if (JD ? (kD = new Uint8Array(tD), zD = jD.compressToBuffer(kD)) : FD ? (kD = new ArrayBuffer(tD), dD = new Uint8Array(kD), zD = jD.compressToBuffer(dD)) : (kD = Buffer.alloc(tD), zD = jD.compressToBuffer(kD)), !kD.slice) {
-         var eD = new Uint8Array(Array.prototype.slice.call(kD, 0, zD));
-         if (JD) return eD;
-         if (FD) return eD.buffer;
- ... (71 more removed lines; see GitHub link above)
+       let {
+         secrets: JI
+       } = II;
+       const {
+         t: iI,
+         selectedLanguage: pI
+       } = (0, MI.D)();
+       return (0, KI.jsxs)(xI.d, {
+         level: 2,
+         surface: "panel",
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, KI.jsx)(XI.b, {
+           className: "AchievementRowIcon",
+           scope: JI[0].scope,
+           id: JI[0].id,
+           locked: !0,
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L133-L138` → after: `L166-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L166-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L166-L182) · [Before (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L133-L138)

```diff
-       for (UD = 0; UD < sD; UD++) FD[kD + UD] = DD[JD + UD]
-     }
- 
-     function sD(DD, JD, FD, kD) {
-       var sD;
-       for (sD = 0; sD < kD; sD++) DD[JD + sD] = DD[JD - FD + sD]
+       let {
+         gameNameWithVariation: iI,
+         inEventPanel: pI
+       } = II;
+       const rI = function(II) {
+           var JI;
+           return null !== (JI = gI.d.getAchievementSetsForGame((0, EI.g)(II, !0))[0]) && void 0 !== JI ? JI : null
+         }(iI),
+         mI = (0, FI.g)(rI && {
+           achScope: rI.scope
+         }),
+         MI = "loaded" === mI.status ? mI.response : null;
+       return rI && null !== (null === MI || void 0 === MI ? void 0 : MI.achView) && (0, wI.k)(null !== (JI = null === MI || void 0 === MI ? void 0 : MI.achReleasedScopes) && void 0 !== JI ? JI : wI.c.releasedSets, rI.scope) ? (0, KI.jsx)(VI, {
+         set: rI,
+         response: MI,
+         inEventPanel: pI
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L142-L421` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L186-L207) · [Before (L142-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L142-L421)

```diff
-       this.array = DD, this.pos = 0
-     }
-     UD.prototype.readUncompressedLength = function() {
-       for (var DD, JD, FD = 0, kD = 0; kD < 32 && this.pos < this.array.length;) {
-         if (DD = this.array[this.pos], this.pos += 1, (JD = 127 & DD) << kD >>> kD !== JD) return -1;
-         if (FD |= JD << kD, DD < 128) return FD;
-         kD += 7
-       }
-       return -1
-     }, UD.prototype.uncompressToBuffer = function(DD) {
-       for (var JD, UD, xD, dD, uD = this.array, pD = uD.length, zD = this.pos, jD = 0; zD < uD.length;)
-         if (JD = uD[zD], zD += 1, 0 === (3 & JD)) {
-           if ((UD = 1 + (JD >>> 2)) > 60) {
-             if (zD + 3 >= pD) return !1;
-             xD = UD - 60, UD = 1 + ((UD = uD[zD] + (uD[zD + 1] << 8) + (uD[zD + 2] << 16) + (uD[zD + 3] << 24)) & FD[xD]), zD += xD
-           }
- ... (264 more removed lines; see GitHub link above)
+       let {
+         set: JI,
+         response: iI,
+         inEventPanel: rI
+       } = II;
+       const {
+         t: EI,
+         selectedLanguage: gI
+       } = (0, MI.D)(), [LI, XI] = (0, pI.useState)(!1), HI = (0, pI.useMemo)((() => function(II) {
+         var JI, iI, pI, rI, mI, EI, gI, MI;
+         return (0, uI.b)({
+           hasRecord: null !== II,
+           releasedScopes: null !== (JI = null === II || void 0 === II ? void 0 : II.achReleasedScopes) && void 0 !== JI ? JI : wI.c.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (iI = null === II || void 0 === II || null === (pI = II.achOwnSet) || void 0 === pI ? void 0 : pI.achUnlocks) && void 0 !== iI ? iI : {},
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L423-L4184` → after: `L209-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L209-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L209-L238) · [Before (L423-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L423-L4184)

```diff
-       },
-       eD = function*(DD, JD) {
-         let FD = 0;
-         const kD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
-         for (; FD + JD <= DD.length;) {
-           let DD;
-           1 === JD ? DD = kD.getUint8(FD) : 2 === JD ? DD = kD.getUint16(FD, !1) : 3 === JD ? DD = (0, sD.pb)(kD, FD, !1) : ((0, sD.N)(4 === JD), DD = kD.getUint32(FD, !1)), FD += JD, yield {
-             offset: FD,
-             length: DD
-           }, FD += DD
-         }
-       },
-       yD = DD => 31 & DD,
-       hD = DD => {
-         const JD = [],
-           FD = DD.length;
- ... (3746 more removed lines; see GitHub link above)
+       }(iI)), [iI]), qI = (0, cI.o)(HI, JI), hI = qI.filter((II => !II.hidden)), ZI = qI.filter((II => II.hidden)), yI = (0, cI.w)(HI, JI), FI = {
+         claims: null,
+         saveShowcase: null,
+         rarities: (0, PI.b)(),
+         friends: null
+       }, AI = hI.length > NI || ZI.length > 0;
+       return 0 === qI.length ? null : (0, KI.jsx)("section", {
+         className: mI()("GameAchievementsPanel", {
+           InEventPanel: rI
+         }),
+         children: (0, KI.jsxs)(xI.d, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: "GameAchievementsPanelCard",
+           children: [(0, KI.jsxs)("div", {
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4186-L4534` → after: `L240-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L240-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L240-L252) · [Before (L4186-L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L4186-L4534)

```diff
-             } else FD.push({
-               key: "trkn",
-               value: MD("data", [CD(0), CD(0), qD(0), qD(sD), qD(DD.tracksTotal ?? 0), qD(0)])
-             });
-             break;
-           case "discNumber":
-             JD || FD.push({
-               key: "disc",
-               value: MD("data", [CD(0), CD(0), qD(0), qD(sD), qD(DD.discsTotal ?? 0), qD(0)])
-             });
-             break;
-           case "tracksTotal":
-           case "discsTotal":
-           case "raw":
-             break;
-           default:
- ... (333 more removed lines; see GitHub link above)
+             })]
+           }), (0, KI.jsxs)("div", {
+             className: "GameAchievementsPanelList",
+             children: [(LI ? hI : hI.slice(0, NI)).map((II => (0, KI.jsx)(nI, {
+               view: II,
+               context: FI
+             }, II.key))), LI && ZI.length > 0 && (0, KI.jsx)(CI, {
+               secrets: ZI
+             })]
+           }), AI && (0, KI.jsx)(kI.V, {
+             className: "GameAchievementsPanelMore SmallTextLight",
+             onClick: () => {
+               XI(!LI)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4536-L5087` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L254-L255) · [Before (L4536-L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L4536-L5087)

```diff
-             timescale: uD,
-             samples: [],
-             sampleQueue: [],
-             timestampProcessingQueue: [],
-             timeToSampleTable: [],
-             compositionTimeOffsetTable: [],
-             lastTimescaleUnits: null,
-             lastSample: null,
-             startTimestampOffset: null,
-             finalizedChunks: [],
-             currentChunk: null,
-             compactlyCodedChunkTable: [],
-             closed: !1,
-             avgBitrate: DD.source._nominalBitrate ?? DD.metadata.averageBitrate ?? 0,
-             maxBitrate: DD.source._nominalBitrate ?? DD.metadata.bitrate ?? 0
-           };
- ... (536 more removed lines; see GitHub link above)
+             children: LI ? EI("achievements:showLess") : EI("achievements:showAll", {
+               count: qI.length.toLocaleString(gI.code)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L5089-L5769` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L257) · [Before (L5089-L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L5089-L5769)

```diff
-           } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(FD);
-           if (this.formatOptions.onMoov) {
-             const {
-               data: DD,
-               start: JD
-             } = this.writer.stopTrackingWrites();
-             this.formatOptions.onMoov(DD, JD)
-           }
-         }
-         var JD;
-         DD()
-       }
-     }
-     class hF {
-       constructor(DD) {
-         this.value = DD
- ... (665 more removed lines; see GitHub link above)
+           })]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L5771-L6611` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L259) · [Before (L5771-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L5771-L6611)

```diff
-       }
-       getVideoTrackData(DD, JD, FD) {
-         const kD = this.trackDatas.find((JD => JD.track === DD));
-         if (kD) return kD;
-         (0, sD.Y)(FD, DD.source._codec), (0, dD.N)(FD), (0, dD.N)(FD.decoderConfig), (0, dD.N)(void 0 !== FD.decoderConfig.codedWidth), (0, dD.N)(void 0 !== FD.decoderConfig.codedHeight);
-         const UD = FD.decoderConfig.displayAspectWidth,
-           xD = FD.decoderConfig.displayAspectHeight,
-           uD = void 0 === UD || void 0 === xD ? null : (0, dD.Zc)({
-             num: UD,
-             den: xD
-           }),
-           pD = {
-             track: DD,
-             type: "video",
-             info: {
-               width: FD.decoderConfig.codedWidth,
- ... (825 more removed lines; see GitHub link above)
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L6614-L8242` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L262) · [Before (L6614-L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L6614-L8242)

```diff
-   42714: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => UD,
-       h: () => sD
-     });
-     var kD = FD(42635);
-     const sD = new Uint8Array(0);
-     class UD {
-       constructor(DD, JD, FD, kD) {
-         let UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-           xD = arguments.length > 5 ? arguments[5] : void 0,
-           dD = arguments.length > 6 ? arguments[6] : void 0;
-         if (this.data = DD, this.type = JD, this.timestamp = FD, this.duration = kD, this.sequenceNumber = UD, DD === sD && void 0 === xD) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
-         if (void 0 === xD && (xD = DD.byteLength), !(DD instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if ("key" !== JD && "delta" !== JD) throw new TypeError('type must be either "key" or "delta".');
-         if (!Number.isFinite(FD)) throw new TypeError("timestamp must be a number.");
- ... (1613 more removed lines; see GitHub link above)
+   39331: (II, JI, iI) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L8246-L8304` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/301.js#L266) · [Before (L8246-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/301.js#L8246-L8304)

```diff
-     const kD = "Mediabunny v1.61.3"
-   },
-   42691: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => sD
-     });
-     var kD = FD(42635);
-     class sD {
-       constructor(DD, JD) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, DD._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = DD, DD._setMonotonicity(JD), DD._writerAcquired = !0
-       }
-       start() {
-         (0, kD.N)(!this.started), this.target._start(), this.started = !0
-       }
-       write(DD) {
- ... (43 more removed lines; see GitHub link above)
+     const pI = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L6)

```diff
-   45781: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => UD
+   39357: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => hI,
+       i: () => ZI,
+       l: () => qI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L8-L9` → after: `L10-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/302.js#L10-L311) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/302.js#L8-L9)

```diff
-     var kD = FD(41146),
-       sD = FD.n(kD);
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(2135),
+       EI = iI(749),
+       gI = iI(4268),
+       wI = iI(1566),
+       MI = iI(2771),
+       uI = iI(2008),
+       xI = iI(2845),
+       kI = iI(3274),
+       eI = iI(3386),
+       PI = iI(4797),
+       DI = iI(4063),
+       LI = iI(4961),
+       XI = iI(5396),
+       HI = iI(1453);
+ ... (286 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L12` → after: `L314-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L314-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/302.js#L314-L517) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/302.js#L12)

```diff
-       return sD()('/*! For license information please see replayMoments.worker.03ecca4b.worker.js.LICENSE.txt */\n(()=>{var DD={13:(DD,JD,FD)=>{var kD=FD(15),sD=FD(28);DD.exports={Protocol:kD.Service,assemble:kD.assembleProtocol},sD.copyOwnProperties(kD,DD.exports)},15:(DD,JD,FD) … [truncated]
+       var II;
+       null === (II = dI) || void 0 === II || II.tearDownNotification()
+     }
+     const RI = {
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
+     };
+ 
+     function QI(II) {
+       var JI;
+       let {
+         reward: iI,
+         rewardKey: rI,
+ ... (188 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L15-L24` → after: `L520-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L520-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/302.js#L520-L550) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/302.js#L15-L24)

```diff
-   41146: DD => {
-     DD.exports = function(DD, JD, FD, kD) {
-       var sD = self || window;
-       try {
-         try {
-           var UD;
-           try {
-             UD = new sD.Blob([DD])
-           } catch (pD) {
-             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
+   39341: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => gI,
+       h: () => EI
+     });
+     var pI = iI(2679),
+       rI = iI(2066);
+     const mI = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
+       }
+       save(II, JI) {
+         II !== this.userContext && this.sendHeld(), this.userContext = II;
+         for (const [pI, rI] of JI) this.pending.set(pI, rI);
+         if (null !== this.timer) return;
+         const iI = this.lastSentAt + 1100 - Date.now();
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L26-L35` → after: `L552-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L552-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/302.js#L552-L568) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/302.js#L26-L35)

```diff
-           var xD = sD.URL || sD.webkitURL,
-             dD = xD.createObjectURL(UD),
-             uD = new sD[JD](dD, FD);
-           return xD.revokeObjectURL(dD), uD
-         } catch (pD) {
-           return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
-         }
-       } catch (pD) {
-         if (!kD) throw Error("Inline worker is not supported");
-         return new sD[JD](kD, FD)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const iI = this.heldWaiters;
+         this.heldWaiters = [];
+         const pI = rI.e.updateCosmetics(II, JI).then((() => !0), (II => (console.error("Failed to update cosmetics", II), !1))),
+           mI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([mI, pI]).then((II => {
+           let [JI, iI] = II;
+           return this.sendsInFlight--, JI && iI
+         })), this.inFlight.then((II => {
+           for (const JI of iI) JI(II)
+         }))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((II => {
+           this.heldWaiters.push(II)
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L38` → after: `L575-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L575-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/302.js#L575-L587) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/302.js#L38)

```diff
-   }
+ 
+     function gI(II, JI) {
+       for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
+       if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
+       else
+         for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
+           EI: iI,
+           gI: rI
+         })
+     }
+   },
+   39393: () => {},
+   39401: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L4)

```diff
-   66154: (DD, JD, FD) => {
+   56094: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L6-L7)

```diff
-       loadGlbAsset: () => CJ,
-       loadGlbTree: () => cJ
+       CharacterCustomisationUI: () => ZJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L11` → after: `L8-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L131) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L9-L11)

```diff
-     var kD = FD(43318),
-       sD = FD(791),
-       UD = FD(1459);
+     var pI = iI(66),
+       rI = iI(4056),
+       mI = iI(6541),
+       EI = iI(6505),
+       gI = iI(1481),
+       wI = iI(1488),
+       MI = iI(1427),
+       uI = iI.n(MI),
+       xI = iI(813),
+       kI = iI(756),
+       eI = iI(749),
+       PI = iI(453),
+       DI = iI(1566),
+       LI = iI(3366),
+       XI = iI(2129),
+       HI = iI(4702),
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14-L22` → after: `L134-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L134-L145) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L14-L22)

```diff
-       return (0, sD.isThroughDiscordProxy)() ? `https://${UD.e.discordDomain}/${DD.href}` : DD.href
-     }
-     const dD = {
-       scriptUrl: xD(new FD.U(FD(66158))),
-       wasmBinaryUrl: xD(new FD.U(FD(66163)))
-     };
-     var uD = FD(3297),
-       pD = FD(41146),
-       zD = FD.n(pD);
+       let {
+         wornOutfit: JI,
+         onApply: iI
+       } = II;
+       const {
+         t: rI
+       } = (0, DI.D)(), {
+         accountId: mI,
+         data: EI
+       } = (0, jI.h)(SI, !1), {
+         userContext: wI
+       } = (0, gI.b)();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L24-L25` → after: `L147-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L147-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L147-L226) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L24-L25)

```diff
-     function jD() {
-       return zD()('(()=>{class DD extends Error{}function JD(JD,FD){const kD=JD._malloc(FD);if(0===kD)throw new DD(`Draco: the decoder\'s heap refused ${FD} bytes`);return kD}function FD(FD,kD,sD,UD){let xD=null,dD=null,uD=null;try{xD=new FD.Decoder,dD=new FD.DecoderBuffer,dD.Ini … [truncated]
+       function MI(II) {
+         var iI;
+         (0, qI.c)(null !== (iI = SI.getState().data) && void 0 !== iI ? iI : [], JI, II) ? fI.k.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }): SI.save(II, JI)
+       }
+       return (0, pI.useEffect)((() => {
+         SI.ensureLoaded()
+       }), []), null === EI || mI !== wI.whamm ? null : (0, dI.jsxs)("div", {
+         className: "CharCustomisationGroup SavedOutfits",
+         children: [(0, dI.jsx)("div", {
+           className: "CharCustomisationGroupLabel",
+           children: rI("homePage:myOutfits")
+         }), (0, dI.jsx)("div", {
+           className: "CharacterPresetsGrid SavedOutfitsGrid",
+           children: EI.map(((II, pI) => {
+ ... (64 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L27-L42` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L228-L230) · [Before (L27-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L27-L42)

```diff
-     var tD = FD(105),
-       eD = FD(6623),
-       yD = FD(977);
-     const hD = 2;
-     const rD = 1e3;
-     let GD = null,
-       BD = null;
-     const LD = [],
-       SD = [];
-     let fD = 0;
-     const nD = {
-       decodes: 0,
-       workersStarted: 0,
-       mostWorkers: 0
-     };
-     let qD = null;
+     var OI = iI(468),
+       YI = iI(1866),
+       RI = iI(3274);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L45-L72` → after: `L233-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L233-L237) · [Before (L45-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L45-L72)

```diff
-       if (!GD) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: DD,
-         wasmBinaryUrl: JD
-       } = GD;
-       return BD ??= (0, uD.y)(JD), BD.catch((() => {
-         BD = null
-       })), nD.workersStarted++, Promise.all([BD, (0, yD.l)()]).then((JD => {
-         let [FD] = JD;
-         return new Promise(((JD, kD) => {
-           const sD = new jD;
-           sD.onerror = DD => {
-             sD.onmessage = null, sD.onerror = null, sD.terminate(), kD(new Error("Draco: the decode worker failed to start" + (DD.message ? `: ${DD.message}` : " (its script did not load)")))
-           }, sD.onmessage = DD => {
-             let {
-               data: FD
- ... (12 more removed lines; see GitHub link above)
+       (0, RI.j)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L76-L105` → after: `L241-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L241-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L241-L270) · [Before (L76-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L76-L105)

```diff
-       const JD = LD.indexOf(DD); - 1 !== JD && LD.splice(JD, 1);
-       const FD = SD.shift();
-       FD && ZD(FD)
-     }
- 
-     function CD(DD, JD) {
-       DD.busy = !0, DD.releaseTimer && (clearTimeout(DD.releaseTimer), DD.releaseTimer = null);
-       DD.worker.then((FD => {
-         const kD = fD++;
-         FD.onmessage = sD => {
-           let {
-             data: UD
-           } = sD;
-           if (("decoded" === UD.id || "decodeError" === UD.id) && UD.seq === kD) {
-             if (FD.onmessage = null, FD.onerror = null, "decoded" === UD.id) return nD.decodes++, JD.resolve({
-               indices: UD.indices,
- ... (14 more removed lines; see GitHub link above)
+       let {
+         EI: JI,
+         gI: iI,
+         missingRanks: pI,
+         playerRanks: rI,
+         canBuy: mI,
+         closePopup: EI
+       } = II;
+       const {
+         t: gI
+       } = (0, DI.D)(), wI = (0, yI.q)(Date.now()), MI = eI.p.find((II => rI.includes(II.rank))), uI = gI((void 0 === MI ? wI : (0, yI.n)(MI.id)).nameKey), {
+         title: xI,
+         subtitle: PI,
+         textOpts: LI,
+         soldRankUnlocks: XI
+       } = function(II, JI, iI, pI) {
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L108-L112` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L273) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L108-L112)

```diff
-           id: "decode",
-           seq: kD,
-           data: JD.data,
-           attributeIds: JD.attributeIds,
-           expected: JD.expected
+           rank: kI.l[rI].chatTag[0].str
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L114-L133` → after: `L275-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L275-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L275-L285) · [Before (L114-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L114-L133)

```diff
-         FD.postMessage(sD, [JD.data.buffer])
-       }), (FD => {
-         JD.reject(FD instanceof Error ? FD : new Error(String(FD))), cD(DD)
-       }))
-     }
- 
-     function ZD(DD) {
-       const JD = LD.find((DD => !DD.busy));
-       if (JD) CD(JD, DD);
-       else {
-         if (qD ??= (0, eD.g)() ? 1 : function(DD, JD) {
-             const FD = DD ? Math.max(1, Math.min(Math.floor(.5 * DD), 4)) : 1;
-             return JD ? Math.min(FD, hD) : FD
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, tD.isMobile)()), LD.length < qD) {
-           const JD = {
-             worker: ID(),
- ... (4 more removed lines; see GitHub link above)
+         return {
+           title: "homePage:creatorCape",
+           subtitle: JI.some(kI.s) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
+           textOpts: {
+             title: mI,
+             subtitle: {
+               ...mI,
+               tierRank: pI
+             }
+           },
+           soldRankUnlocks: !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L135-L146` → after: `L287-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L287-L311) · [Before (L135-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L135-L146)

```diff
-         SD.push(DD)
-       }
-     }
- 
-     function VD(DD, JD, FD) {
-       return new Promise(((kD, sD) => {
-         ZD({
-           data: new Int8Array(DD.buffer, DD.byteOffset, DD.byteLength).slice(),
-           attributeIds: JD,
-           expected: FD,
-           resolve: kD,
-           reject: sD
+       }(pI, rI, wI, uI), HI = mI && XI;
+       return (0, dI.jsx)(YI.f, {
+         className: "RankLockedCosmeticPopup",
+         title: xI,
+         subtitle: PI,
+         textOpts: LI,
+         confirm: HI ? {
+           text: "general:getItNow",
+           onClick: () => {
+             EI(), QI()
+           }
+         } : {
+           text: "general:ok",
+           onClick: EI
+         },
+         cancel: HI ? {
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L148` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L313) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L148)

```diff
-       }))
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L150-L160` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L315-L316) · [Before (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L150-L160)

```diff
-     var bD = FD(45057),
-       TD = FD(45067),
-       iD = FD(39107),
-       mD = FD(39102);
-     const KD = {
-       index: -1,
-       magFilter: void 0,
-       minFilter: void 0,
-       wrapS: void 0,
-       wrapT: void 0
-     };
+     var lI = iI(39341),
+       vI = iI(4672);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L162-L339` → after: `L318-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L318-L320) · [Before (L162-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L162-L339)

```diff
-     function ED(DD) {
-       const JD = (0, mD.i)(DD.byteLength);
-       if (JD) throw new iD.n(JD);
-       const {
-         json: FD,
-         bin: kD
-       } = (0, iD.y)(DD), sD = (0, mD.h)(FD, kD);
-       if (sD) throw new iD.n(sD);
-       try {
-         return function(DD, JD) {
-           var FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD;
-           const GD = new Map,
-             BD = FD => {
-               let kD = GD.get(FD);
-               if (!kD) {
-                 var sD;
- ... (162 more removed lines; see GitHub link above)
+     function zI(II, JI) {
+       const iI = (0, LI.k)(II, JI);
+       return void 0 === (null === iI || void 0 === iI ? void 0 : iI.colourGroup) ? null : `${iI.cosmeticPack}_${II}_${iI.colourGroup}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L341-L359` → after: `L322-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L322-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L322-L329) · [Before (L341-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L341-L359)

```diff
-     async function YD(DD, JD) {
-       var FD, kD;
-       const sD = DD.draco;
-       if (!sD) throw new iD.k("not a Draco primitive");
-       let UD;
-       try {
-         UD = await JD(sD.bufferView.bytes, sD.attributeIds, sD.expected)
-       } catch (pD) {
-         throw new iD.k(`Draco decoding failed: ${pD instanceof Error?pD.message:String(pD)}`)
-       }
-       const {
-         vertices: xD,
-         indices: dD,
-         components: uD
-       } = sD.expected;
-       if (UD.totalVertices !== xD || (null !== (FD = null === (kD = UD.indices) || void 0 === kD ? void 0 : kD.length) && void 0 !== FD ? FD : 0) !== dD || UD.attributes.some((DD => DD.size !== uD[DD.kind] || DD.data.length !== xD * DD.size))) throw new iD.k("Draco decoding gave  … [truncated]
- ... (3 more removed lines; see GitHub link above)
+ 
+     function BI(II, JI) {
+       const iI = new Set,
+         pI = new Set,
+         rI = new Set;
+       for (const mI of Object.keys(LI.e[II])) {
+         const EI = zI(II, mI);
+         null !== EI && ((0, vI.A)(II, mI, JI) ? (pI.add(EI), (0, vI.F)((0, LI.k)(II, mI).cosmeticPack, JI) || rI.add(EI)) : iI.add(EI))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L365` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L335) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L365)

```diff
-     function ND(DD, JD) {
+     function IJ(II, JI, iI) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L367-L368` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L337-L340) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L367-L368)

```diff
-       const kD = null !== (FD = MD.get(DD)) && void 0 !== FD ? FD : JD(DD);
-       return MD.set(DD, kD), kD
+       const rI = (0, LI.k)(II, JI);
+       if (void 0 === (null === rI || void 0 === rI ? void 0 : rI.colourGroup)) return null;
+       const mI = null === (pI = CI.d[rI.cosmeticPack].colourGroups) || void 0 === pI ? void 0 : pI[rI.colourGroup];
+       return !0 !== (null === mI || void 0 === mI ? void 0 : mI.showSwatchSelector) || iI.has(zI(II, JI)) ? null : mI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L371-L376` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L343-L344) · [Before (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L371-L376)

```diff
-     function aD(DD) {
-       const JD = DD.bufferView,
-         FD = 5125 === DD.componentType ? Uint32Array : Uint16Array,
-         kD = JD.bytes.buffer,
-         sD = JD.bytes.byteOffset + (DD.byteOffset || 0);
-       return sD % FD.BYTES_PER_ELEMENT !== 0 ? new FD(kD.slice(sD, sD + DD.count * FD.BYTES_PER_ELEMENT), 0) : new FD(kD, sD, DD.count)
+     function JJ(II, JI, iI, pI) {
+       return !(0, vI.A)(II, JI, iI) || pI && null !== (0, vI.q)(II, JI, iI)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L379-L388` → after: `L347-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L347-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L347-L373) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L379-L388)

```diff
-     function RD(DD, JD) {
-       if (DD.min && DD.max) return [new Float64Array(DD.min), new Float64Array(DD.max)];
-       const FD = JD.find((DD => {
-           let {
-             kind: JD
-           } = DD;
-           return "position" === JD
-         })),
-         kD = FD ? (0, TD.i)(FD, DD.count) : new Float32Array(0);
-       return (0, TD.u)(kD.length / 3, ((DD, JD) => kD[3 * DD + JD]))
+     function iJ(II, JI, iI, pI) {
+       const rI = BI(II, JI),
+         mI = [],
+         EI = Object.keys(LI.e[II]).sort(((JI, iI) => {
+           var pI, rI, mI, EI;
+           return (null !== (pI = null === (rI = (0, LI.k)(II, JI)) || void 0 === rI ? void 0 : rI.clientIdx) && void 0 !== pI ? pI : 0) - (null !== (mI = null === (EI = (0, LI.k)(II, iI)) || void 0 === EI ? void 0 : EI.clientIdx) && void 0 !== mI ? mI : 0)
+         }));
+       for (const wI of EI) {
+         var gI;
+         if (!JJ(II, wI, JI, iI)) continue;
+         const EI = IJ(II, wI, rI),
+           MI = (0, LI.h)(wI);
+         if (null === EI || !MI) {
+           mI.push({
+             gI: wI,
+             hasColours: !1
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L391-L429` → after: `L377-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L377-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L377-L382) · [Before (L391-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L391-L429)

```diff
-     function HD(DD) {
-       const JD = DD.attributes.map((DD => {
-           var JD, FD;
-           let {
-             kind: kD,
-             accessor: sD
-           } = DD;
-           const {
-             bufferView: UD,
-             numComponents: xD
-           } = sD;
-           if (!UD) {
-             return {
-               kind: kD,
-               data: ND(sD, (() => new Float32Array(xD * sD.count))),
-               offset: 0,
- ... (23 more removed lines; see GitHub link above)
+     function rJ(II, JI, iI) {
+       const rI = (0, pI.useRef)(null),
+         mI = (0, pI.useRef)(new Map),
+         EI = (0, pI.useRef)(null),
+         gI = (0, pI.useRef)(null),
+         [wI, MI] = (0, pI.useState)(new Set);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L431-L452` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L384-L386) · [Before (L431-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L431-L452)

```diff
-     function gD(DD, JD) {
-       const FD = JD.attributes.map((DD => {
-         let {
-           kind: JD,
-           data: FD,
-           size: kD,
-           byteOffset: sD,
-           byteStride: UD,
-           normalized: xD
-         } = DD;
-         return {
-           kind: JD,
-           data: FD,
-           offset: sD,
-           stride: UD,
-           components: kD,
- ... (6 more removed lines; see GitHub link above)
+       function uI() {
+         null !== gI.current && (cancelAnimationFrame(gI.current), gI.current = null)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L454-L456` → after: `L388-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L388-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L388-L447) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L454-L456)

```diff
-     function vD(DD) {
-       const JD = DD.lastIndexOf("/");
-       return JD < 0 ? DD : DD.substring(JD + 1)
+       function xI(II, JI, iI) {
+         if (0 === iI) return void(gI.current = null);
+         const pI = rI.current,
+           mI = pI.scrollTop;
+         pI.scrollTop += II.getBoundingClientRect().top - pI.getBoundingClientRect().top;
+         const EI = pI.scrollTop === mI ? JI + 1 : 0;
+         gI.current = EI > 2 ? null : requestAnimationFrame((() => {
+           xI(II, EI, iI - 1)
+         }))
+       }
+       return (0, pI.useEffect)((() => {
+         if (pJ) return;
+         const II = new Map;
+         for (const [iI, pI] of mI.current) II.set(pI, iI);
+         const JI = new IntersectionObserver((JI => {
+           const iI = JI.filter((II => II.isIntersecting));
+ ... (44 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L460-L461` → after: `L454-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L454-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L454-L543) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L460-L461)

```diff
-       const JD = DD.lastIndexOf("/");
-       return JD < 0 ? "" : DD.substring(0, JD + 1)
+       let {
+         emotes: JI,
+         equippedEmoteIds: iI,
+         ownedPacks: pI,
+         onUpdateLoadout: rI,
+         onEmoteSelected: mI,
+         onEquipPreviewSkin: EI
+       } = II;
+       const {
+         t: gI
+       } = (0, DI.D)(), wI = new Set(iI), MI = iI.length >= xI.l;
+       return (0, dI.jsxs)(dI.Fragment, {
+         children: [!1, (0, dI.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, dI.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (74 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L465` → after: `L548-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L548-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L548-L591) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L465)

```diff
-       return DD.name || `node${DD.index}`
+       var JI;
+       let {
+         EI: iI,
+         gI: pI,
+         colourGroup: rI,
+         onPickColour: mI
+       } = II;
+       const EI = null === (JI = (0, LI.h)(pI)) || void 0 === JI ? void 0 : JI[1].toString(),
+         gI = rI.colours.map(((II, JI) => ({
+           colour: II,
+           index: JI
+         }))).sort(((II, JI) => II.colour.order - JI.colour.order));
+       return (0, dI.jsxs)(MJ.d, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L467-L485` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L593-L594) · [Before (L467-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L467-L485)

```diff
-     const OD = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
-       QD = {
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
-       },
-       XD = {
-         9728: 1,
-         9729: 7,
-         9984: 4,
-         9985: 5,
- ... (3 more removed lines; see GitHub link above)
+     var xJ = iI(47006),
+       kJ = iI(6857);
```
