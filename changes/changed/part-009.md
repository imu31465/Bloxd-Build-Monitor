# Changed — Bundle Modifications Report (Part 009 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `9 / 84` (**326** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L504-L510` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L426) · [Before (L504-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L504-L510)

```diff
-       return VV.advanced.map((VV => ({
-         ...VV,
-         columns: VV.columns.filter((VV => GV.some((GV => {
-           var FV;
-           return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
-         }))))
-       }))).filter((VV => VV.columns.length > 0))
+       return ii + Gi(ii, ui)
```

#### 34. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L514-L516` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L430) · [Before (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L514-L516)

```diff
-       var GV;
-       const FV = null === (GV = VV.winningGroup) || void 0 === GV ? void 0 : GV.rows;
-       return VV.groups.every((VV => 1 === VV.rows.length)) && 1 === (null === FV || void 0 === FV ? void 0 : FV.length) && !0 !== FV[0].left ? FV[0] : void 0
+       return Math.max(-ei, Math.min(ei, ii))
```

#### 35. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L520-L521` → after: `L433-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L433-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L433-L448) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L520-L521)

```diff
-     function gV(VV) {
-       return "coop" !== VV.outcome
+     function Pi(ii, ui, Ui) {
+       const ei = Math.cos(ui);
+       return Ui[0] = ei * Math.sin(ii), Ui[1] = -Math.sin(ui), Ui[2] = ei * Math.cos(ii), Ui
+     }
+ 
+     function Di(ii, ui, Ui, ei) {
+       const Ri = Math.sqrt(ii * ii + Ui * Ui);
+       return Ri < mi && Math.abs(ui) < mi || (Ri >= mi && (ei.heading = Math.atan2(ii, Ui)), ei.pitch = Si(Math.atan2(-ui, Ri) + 0)), ei
+     }
+ 
+     function Zi(ii, ui) {
+       return Di(ii[0], ii[1], ii[2], ui)
+     }
+ 
+     function Xi(ii, ui, Ui) {
+       return Di(ui[0] - ii[0], ui[1] - ii[1], ui[2] - ii[2], Ui)
```

#### 36. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L524` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L451) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L524)

```diff
-   10196: (VV, GV, FV) => {
+   42666: (ii, ui, Ui) => {
```

#### 37. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L526-L527` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L453-L456) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L526-L527)

```diff
-       d: () => yV,
-       e: () => IV
+       b: () => Pi,
+       f: () => Ii,
+       g: () => Si,
+       i: () => vi
```

#### 38. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L529-L533` → after: `L458-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L458-L468) · [Before (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L529-L533)

```diff
-     var kV = FV(7907);
-     const iV = "#35436e",
-       lV = 3,
-       fV = "#35436e",
-       KV = 4.5;
+     var ei = Ui(42378);
+     const Ri = -10 * Math.PI / 180,
+       Wi = 80 * Math.PI / 180,
+       mi = 10 * Math.PI / 180;
+     let li = 0,
+       Gi = 0;
+ 
+     function Ii(ii, ui, Ui) {
+       const Ri = Ui * ei.f;
+       li += ii * Ri, Gi += ui * Ri
+     }
```

#### 39. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L536` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L471) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L536)

```diff
-       return dV(VV, iV, lV)
+       ii.dragHeading = li, ii.dragPitch = Gi, li = 0, Gi = 0
```

#### 40. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L540` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L539) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L540)

```diff
-       return dV(VV, fV, KV)
+       return Math.min(1, Math.max(0, ii))
```

#### 41. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L544-L553` → after: `L543-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L543-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L543-L581) · [Before (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L544-L553)

```diff
-       const iV = XV((0, kV.d)(GV)),
-         lV = VV => {
-           return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
-           var GV, kV
-         },
-         fV = (0, kV.d)(VV);
-       if (lV(fV)) return VV;
-       for (let KV = 5; KV < 100; KV += 5) {
-         const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
-         if (lV(VV)) return (0, kV.f)(VV)
+       const ei = 1 - Ui,
+         Ri = Ui * Ui;
+       return 3 * (ei * ei) * Ui * ii + 3 * ei * Ri * ui + Ri * Ui
+     }
+ 
+     function Ii(ii, ui, Ui) {
+       const ei = 1 - Ui;
+       return 3 * (ei * ei) * ii + 6 * ei * Ui * (ui - ii) + 3 * (Ui * Ui) * (1 - ui)
+     }
+ 
+     function vi(ii, ui) {
+       const Ui = li(ii);
+       if (0 === Ui || 1 === Ui) return Ui;
+       const ei = li(ui[0]),
+         Ri = ui[1],
+         Wi = li(ui[2]),
+ ... (23 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L555` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L583) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L555)

```diff
-       return "#ffffff"
+       return Gi(Ri, mi, vi)
```

#### 43. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L559-L563` → after: `L587-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L587-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L587-L598) · [Before (L559-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L559-L563)

```diff
-       const [GV, FV, kV] = VV.map((VV => {
-         const GV = VV / 255;
-         return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * GV + .7152 * FV + .0722 * kV
+       switch (ii) {
+         case "linear":
+           return ei;
+         case "easeIn":
+           return Ri;
+         case "easeOut":
+           return Wi;
+         case "easeInOut":
+           return mi;
+         default:
+           return ii
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L566` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L601) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L566)

```diff
-   10221: (VV, GV, FV) => {
+   42322: (ii, ui, Ui) => {
```

#### 45. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L569` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L625) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L569)

```diff
-       g: () => lV
+       e: () => mi
```

#### 46. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L571-L580` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L627-L628) · [Before (L571-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L571-L580)

```diff
-     var kV = FV(10210);
-     let iV = {
-       open: async () => {
-         throw new Error(kV.b.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
-     };
+     const ei = 4;
+     let Ri = null;
```

#### 47. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L583` → after: `L631-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L631-L633) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L583)

```diff
-       iV = VV
+       return Ri = ii, () => {
+         Ri === ii && (Ri = null)
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L590` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L708) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L590)

```diff
-   10210: (VV, GV, FV) => {
+   42334: (ii, ui, Ui) => {
```

#### 49. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L594-L595` → after: `L712-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L712-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L712-L852) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L594-L595)

```diff
-       g: () => dV,
-       h: () => yV
+       i: () => Xi,
+       j: () => si,
+       l: () => Si
+     });
+     var ei = Ui(22),
+       Ri = Ui(4500),
+       Wi = Ui(4506),
+       mi = Ui(4515),
+       li = Ui(4681),
+       Gi = Ui(31);
+     let Ii = !1;
+     const vi = [0, 0];
+ 
+     function Si(ii, ui) {
+       if (Ii = 0 !== ii || 0 !== ui, (0, mi.e)() && Ii) return !1;
+       const Ui = (0, Wi.p)(Ri.g.Joystick, 0, ii, ui, 0);
+ ... (125 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L597-L599` → after: `L854-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L854-L855) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L597-L599)

```diff
-     var kV = FV(27);
-     const iV = 1500,
-       lV = 1e3,
+     var ei = Ui(171);
+     const Ri = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
```

#### 51. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L601-L611` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L857-L858) · [Before (L601-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L601-L611)

```diff
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
+         Damage: {
+           translationKey: "enchantments:damageDescription"
```

#### 52. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L613-L615` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L860-L861) · [Before (L613-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L613-L615)

```diff
-         clipSaved: {
-           text: "Clip saved",
-           type: "Success"
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
```

#### 53. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L617-L619` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L863-L864) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L617-L619)

```diff
-         limitReached: {
-           text: "Your recording reached its size limit, so it was saved.",
-           type: "Warning"
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
```

#### 54. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L621-L623` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L866-L867) · [Before (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L621-L623)

```diff
-         recordingDiscarded: {
-           text: "Your recording stopped and couldn't be saved.",
-           type: "Error"
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
```

#### 55. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L625-L628` → after: `L869-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L869-L870) · [Before (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L625-L628)

```diff
-         recordingTurnedOff: {
-           text: "This game turned off recording, so your recording was discarded",
-           type: "Error",
-           timeoutMs: 3e3
+         Health: {
+           translationKey: "enchantments:healthDescription"
```

#### 56. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L630-L632` → after: `L872-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L872-L873) · [Before (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L630-L632)

```diff
-         recordingFailed: {
-           text: "Your recording couldn't be saved, so try again.",
-           type: "Error"
+         "Health Regen": {
+           translationKey: "enchantments:healthRegenDescription"
```

#### 57. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L634-L636` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L875-L876) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L634-L636)

```diff
-         clipFailed: {
-           text: "Your clip couldn't be saved, so try again.",
-           type: "Error"
+         "Stomp Damage": {
+           translationKey: "enchantments:stompDamageDescription"
```

#### 58. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L638-L640` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L878-L879) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L638-L640)

```diff
-         clipEmpty: {
-           text: "Clip buffer is empty",
-           type: "Error"
+         "Knockback Resist": {
+           translationKey: "enchantments:knockbackResistDescription"
```

#### 59. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L642-L644` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L881-L882) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L642-L644)

```diff
-         clippingNotOn: {
-           text: "Clipping is not enabled",
-           type: "Error"
+         "Arrow Speed": {
+           translationKey: "enchantments:arrowSpeedDescription"
```

#### 60. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L646-L648` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L884-L885) · [Before (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L646-L648)

```diff
-         disallowed: {
-           text: "Recording is turned off in this game",
-           type: "Error"
+         "Arrow Damage": {
+           translationKey: "enchantments:arrowDamageDescription"
```

#### 61. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L650-L652` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L887-L888) · [Before (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L650-L652)

```diff
-         closeViewerFirst: {
-           text: "Close Replay Mode to start recording",
-           type: "Error"
+         "Quick Charge": {
+           translationKey: "enchantments:quickChargeDescription"
```

#### 62. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L654-L657` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L890-L891) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L654-L657)

```diff
-         appCantSave: {
-           text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
-           type: "Error",
-           timeoutMs: 3e3
+         "Break Speed": {
+           translationKey: "enchantments:breakSpeedDescription"
```

#### 63. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L659-L661` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L893-L894) · [Before (L659-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L659-L661)

```diff
-         saveBusy: {
-           text: "Wait for the last save to finish, then try again.",
-           type: "Error"
+         Momentum: {
+           translationKey: "enchantments:momentumDescription"
```

#### 64. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L663-L665` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L896-L897) · [Before (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L663-L665)

```diff
-         saveClosed: {
-           text: "The replay closed or changed before it was saved, so save it again.",
-           type: "Error"
+         "Mining Yield": {
+           translationKey: "enchantments:miningYieldDescription"
```

#### 65. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L667-L669` → after: `L899-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L899-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L899-L900) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L667-L669)

```diff
-         cantOpen: {
-           text: "This replay can't be opened, so try a different file.",
-           type: "Error"
+         "Farming Yield": {
+           translationKey: "enchantments:farmingYieldDescription"
```

#### 66. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L671-L673` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L902-L903) · [Before (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L671-L673)

```diff
-         replayTooOld: {
-           text: "This replay was made with an older version of Bloxd and can't be opened.",
-           type: "Error"
+         "Mining Aura": {
+           translationKey: "enchantments:miningAuraDescription"
```

#### 67. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L675-L677` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L905-L906) · [Before (L675-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L675-L677)

```diff
-         replayNotKept: {
-           text: "Bloxd updated as your replay opened, so open it again.",
-           type: "Error"
+         "Digging Aura": {
+           translationKey: "enchantments:diggingAuraDescription"
```

#### 68. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L679-L682` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L908-L909) · [Before (L679-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L679-L682)

```diff
-         matchDownloading: {
-           text: "Loading the match's replay",
-           type: "Success",
-           timeoutMs: 12e4
+         "Lumber Aura": {
+           translationKey: "enchantments:lumberAuraDescription"
```

#### 69. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L684-L686` → after: `L911-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L911-L912) · [Before (L684-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L684-L686)

```diff
-         matchNotKept: {
-           text: "This match's replay is no longer kept.",
-           type: "Error"
+         "Farming Aura": {
+           translationKey: "enchantments:farmingAuraDescription"
```

#### 70. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L688-L690` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L914-L915) · [Before (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L688-L690)

```diff
-         matchDownloadFailed: {
-           text: "The match's replay didn't load, so try again shortly.",
-           type: "Error"
+         "Horizontal Knockback": {
+           translationKey: "enchantments:horizontalKnockbackDescription"
```

#### 71. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L692-L694` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L917-L918) · [Before (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L692-L694)

```diff
-         cropFailed: {
-           text: "The crop didn't work, so try again.",
-           type: "Error"
+         "Vertical Knockback": {
+           translationKey: "enchantments:verticalKnockbackDescription"
```

#### 72. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L696-L698` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L920-L921) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L696-L698)

```diff
-         cropBusy: {
-           text: "Wait for the crop to finish, then try again.",
-           type: "Error"
+         "Firecracker Cooldown": {
+           translationKey: "enchantments:firecrackerCooldownDescription"
```

#### 73. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L700-L702` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L923-L924) · [Before (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L700-L702)

```diff
-         viewerLoadFailed: {
-           text: "The replay viewer didn't load, so try again.",
-           type: "Error"
+         "Firecracker Boost": {
+           translationKey: "enchantments:firecrackerBoostDescription"
```

#### 74. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L704-L706` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L926-L927) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L704-L706)

```diff
-         coreStopped: {
-           text: "Reload the page to watch another replay.",
-           type: "Error"
+         "Gliding Speed": {
+           translationKey: "enchantments:glidingSpeedDescription"
```

#### 75. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L708-L709` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L929) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L708-L709)

```diff
-       },
-       KV = new Set(Object.values(fV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));
+       };
```

#### 76. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L712` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L932-L935) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L712)

```diff
-       return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
+       var ui;
+       return null !== (ui = Wi[ii]) && void 0 !== ui ? ui : {
+         translationKey: ""
+       }
```

#### 77. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L716` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L991) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L716)

```diff
-       kV.i.wX("hideBottomMessage", VV.text)
+       return Ri.includes(ii)
```

#### 78. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L721-L726` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L996) · [Before (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L721-L726)

```diff
-       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
-       kV.i.wX("showBottomMessage", {
-         message: VV.text,
-         timeoutLength: FV,
-         type: VV.type
-       })
+       return !0 === (null === ii || void 0 === ii || null === (ui = ii.customAttributes) || void 0 === ui ? void 0 : ui.cannotEnchant)
```

#### 79. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L728-L729` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L998) · [Before (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L728-L729)

```diff
-   },
-   7907: (VV, GV, FV) => {
+ 
```

#### 80. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L731` → after: `L1000-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1000-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L1000-L1026) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L731)

```diff
-       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
+       const ui = Math.sin(ii / 80),
+         Ui = ii => {
+           if (ii <= 0) return 0;
+           if (ii > 1) return 1;
+           let ui = 0;
+           const Ui = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let ei = 0; ei < Ui.length; ei++) {
+             ui += (ei % 2 === 0 ? 1 : -1) * Ui[ei] * Math.pow(ii, 2 + ei) / (2 + ei)
+           }
+           return 72 * ui
+         },
+         ei = .3 - .78 * ui,
+         Ri = .5 - .78 * ui,
+         Wi = .6 - .7 * ui,
+         mi = .8 - .6 * ui;
+       let li = Ui(ei),
+ ... (11 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L734-L735` → after: `L1029-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1029-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L1029-L1037) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L734-L735)

```diff
-     function iV(VV) {
-       return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
+     function Si(ii, ui) {
+       const {
+         min: Ui,
+         max: Ri
+       } = li[ii][ui], Wi = ei.c.sampleUniformIntDistribution(Ui, Ri, "includeMax");
+       return {
+         ...vi(Wi),
+         level: Wi
+       }
```

#### 82. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L739-L740` → after: `L1044-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1044-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L1044-L1071) · [Before (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/126.js#L739-L740)

```diff
-       f: () => kV
-     })
+       e: () => Gi,
+       i: () => Wi,
+       j: () => Ii,
+       n: () => ei,
+       o: () => li
+     });
+     let ei = function(ii) {
+         return ii[ii.DEFAULT = 0] = "DEFAULT", ii[ii.BOAT = 1] = "BOAT", ii[ii.GLIDER = 2] = "GLIDER", ii[ii.BALLOON = 3] = "BALLOON", ii[ii.SLEEPING = 4] = "SLEEPING", ii[ii.RIDING_MOB = 5] = "RIDING_MOB", ii[ii.CAR = 6] = "CAR", ii[ii.HOVERCRAFT = 7] = "HOVERCRAFT", ii
+       }({}),
+       Ri = function(ii) {
+         return ii[ii.WOOD = 0] = "WOOD", ii[ii.OBSIDIAN = 1] = "OBSIDIAN", ii[ii.SPEED = 2] = "SPEED", ii
+       }({}),
+       Wi = function(ii) {
+         return ii[ii.WOOD = 0] = "WOOD", ii[ii.IRON = 1] = "IRON", ii[ii.GOLD = 2] = "GOLD", ii[ii.DIAMOND = 3] = "DIAMOND", ii
+       }({}),
+       mi = function(ii) {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L4-L1123) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   10189: (VV, GV, FV) => {
+   9925: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Pi
+     });
+     var ei = Ui(80),
+       Ri = Ui(1470),
+       Wi = Ui(1956),
+       mi = Ui(1807),
+       li = Ui(1939),
+       Gi = Ui(8311),
+       Ii = Ui(1397),
+       vi = Ui(8225),
+       Si = Ui(1366);
+ 
+     function Pi(ii) {
+       let {
+ ... (1104 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1126) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L7)

```diff
-       e: () => eV,
+       f: () => Pi,
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1128) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L9)

```diff
-       j: () => KV,
+       k: () => Ii,
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11-L14` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1130-L1131) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L11-L14)

```diff
-       m: () => dV,
-       o: () => LV,
-       q: () => gV,
-       r: () => RV,
+       n: () => Si,
+       p: () => Zi,
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L17-L19` → after: `L1134-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1134-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1134-L1196) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L17-L19)

```diff
-     var kV = FV(169),
-       iV = FV(7227);
-     const lV = 4;
+     var ei = Ui(80),
+       Ri = Ui(1996),
+       Wi = Ui(5062),
+       mi = Ui(1397);
+     const li = {
+         kind: "loading"
+       },
+       Gi = "own";
+     const Ii = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+       subscribe(ii) {
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L22` → after: `L1199-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1199-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1199-L1257) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L22)

```diff
-       return Math.min(VV.winners.length, lV)
+       var ui;
+       let {
+         refresh: Ui = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: Ri,
+         isUserContextUpdating: vi
+       } = (0, mi.d)(), Si = null !== ii && void 0 !== ii ? ii : Gi, Pi = (0, Wi.d)(Ii);
+       return (0, ei.useEffect)((() => {
+         vi || Ii.load(Ri, Si, Ui)
+       }), [Ri, vi, Si, Ui]), null !== (ui = Pi.get(Si)) && void 0 !== ui ? ui : li
+     }
+     const Si = {
+       icon: "file-lines",
+       labelKey: "creatorMonetise:accept",
+       lineKey: "creatorMonetise:acceptLine"
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27-L40` → after: `L1262-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1262-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1262-L1341) · [Before (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L27-L40)

```diff
-       let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const lV = new Set(VV.winnerIndices),
-         fV = new Set(VV.svpIndices),
-         KV = VV.players.map(((FV, KV) => {
-           var yV;
-           return {
-             ...FV,
-             index: KV,
-             isLocal: null !== GV && FV.id === GV,
-             isViewer: null !== iV && iV !== GV && FV.id === iV,
-             won: lV.has(KV),
-             isMvp: VV.mvpIndex === KV,
-             isSvp: fV.has(KV),
-             colour: VV.teams && null !== FV.team && null !== (yV = (0, kV.hb)(FV.team)) && void 0 !== yV ? yV : null
+       return ii("creatorMonetise:creatorTitle", {
+         name: null !== (Ui = ui.name) && void 0 !== Ui ? Ui : ui.dbId
+       })
+     }
+     async function Qi(ii, ui) {
+       return await Ri.d.makeSocialApiRequest("/social/creator-monetisation/accept", ii, {
+         agreementVersion: ui
+       }, {
+         retries: 1
+       })
+     }
+   },
+   10208: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Xi,
+       h: () => Pi,
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L42-L55` → after: `L1343-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1343-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1343-L1386) · [Before (L42-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L42-L55)

```diff
-         })),
-         IV = null !== (FV = KV.find((VV => VV.isLocal))) && void 0 !== FV ? FV : null,
-         dV = VV.teams ? function(VV) {
-           const GV = new Map;
-           for (const kV of VV) {
-             var FV;
-             const VV = null !== (FV = kV.team) && void 0 !== FV ? FV : "";
-             let iV = GV.get(VV);
-             void 0 === iV && (iV = {
-               team: VV,
-               colour: kV.colour,
-               won: !1,
-               rows: []
-             }, GV.set(VV, iV)), iV.won ||= kV.won, iV.rows.push(kV)
+         },
+         confirmText: "general:delete",
+         cancelText: "general:cancel",
+         tone: "destructive"
+       }).getResult()
+     }
+     async function Si(ii, ui, Ui, ei) {
+       return await mi(Ui, ui, (() => (0, Wi.p)(ii, {
+         schematicId: ui.schematicId,
+         sku: ui.sku,
+         decision: Ui,
+         reason: ei,
+         expectedVersion: ui.version,
+         submittedAt: ui.submittedAt
+       })))
+     }
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L57-L63` → after: `L1388-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1388-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1388-L1479) · [Before (L57-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L57-L63)

```diff
-           return [...GV.values()]
-         }(KV) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: KV
-         }];
+         },
+         confirmText: "creatorMonetise:stop",
+         cancelText: "creatorMonetise:keepSelling",
+         tone: "destructive"
+       }
+     }
+     async function Zi(ii) {
+       return !0 === await ei.NotificationProvider.showPromptPopup(Di(ii, !0)).getResult()
+     }
+ 
+     function Xi(ii) {
+       ei.NotificationProvider.showAlertPopup({
+         title: ii
+       })
+     }
+   },
+ ... (76 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L65-L72` → after: `L1481-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1481-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1481-L1484) · [Before (L65-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L65-L72)

```diff
-         report: VV,
-         result: yV(VV, IV),
-         rows: KV,
-         local: IV,
-         groups: dV,
-         winners: KV.filter((VV => VV.won && !0 !== VV.left)),
-         winningGroup: VV.teams ? dV.find((VV => VV.won)) : void 0,
-         advanced: jV(VV, KV)
+         name: ii.name.trim(),
+         description: ii.description.trim(),
+         icon: ii.icon,
+         price: Zi(ii.price)
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L78-L85` → after: `L1511-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1511-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1511-L1618) · [Before (L78-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L78-L85)

```diff
-         case "coop":
-           return "coop";
-         case "draw":
-           return "draw";
-         case "noWinner":
-           return "over";
-         case "teamWin":
-           return null === GV ? "over" : GV.won ? "victory" : "defeat"
+         case "conflict":
+           return "creatorMonetise:saveConflict";
+         case "limit":
+           return `creatorMonetise:limit_${ii.limit}`;
+         case "notAllowed":
+           return "creatorMonetise:saveNotAllowed";
+         case "failed":
+           return "creatorMonetise:saveFailed"
+       }
+       return console.warn("Unknown creator product write outcome", ii), "creatorMonetise:saveFailed"
+     }
+ 
+     function si(ii, ui) {
+       if ("invalid" === ii.outcome) switch (ii.problem) {
+         case "name":
+         case "description":
+ ... (92 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L90` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1623) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L90)

```diff
-       return VV.players.some((VV => null !== VV.place))
+       return Gi(ii).split(" ").map((ii => ii.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L94-L95` → after: `L1628-L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1628-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1628-L1641) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L94-L95)

```diff
-       var GV;
-       return !0 === VV.left ? VV.index + 1 : null !== (GV = VV.place) && void 0 !== GV ? GV : VV.index + 1
+       const ui = new Map;
+       for (const Ui of ii) {
+         const ii = Si(Ui).join(" ");
+         ui.has(ii) || ui.set(ii, Ui)
+       }
+       return ui
+     }
+     let Zi = null;
+ 
+     function Xi() {
+       return Zi ??= {
+         items: Di((0, ei.e)()),
+         symbols: Di(Ri.g.filter((ii => Pi.has(ii))))
+       }, Zi
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L105-L106` → after: `L1658-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1658-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1658-L1662) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L105-L106)

```diff
-       const lV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
-       return lV ? Object.entries((0, iV.p)(lV)) : null !== (kV = VV.cosmetics) && void 0 !== kV ? kV : []
+       const {
+         items: ei,
+         symbols: Ri
+       } = Xi(), Wi = Si(ii);
+       return null !== (ui = null !== (Ui = Qi(Wi, ei)) && void 0 !== Ui ? Ui : Qi(Wi, Ri)) && void 0 !== ui ? ui : null
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L110-L112` → after: `L1681-L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1681-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1681-L1698) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L110-L112)

```diff
-       var FV;
-       const kV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
-       return kV || (void 0 !== VV.cosmetics ? Object.fromEntries(VV.cosmetics) : void 0)
+       const Ui = [];
+       return "disabled" === ii.status ? Ui.push(ii.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === ii.status || "pendingReview" === ii.status && !ui) && Ui.push(ii.status), null === ii.draft || null === ii.live || ui ? Wi(ii) && Ui.push("changeRejected … [truncated]
+     }
+ 
+     function Wi(ii) {
+       return ("approved" === ii.status || "disabled" === ii.status) && null !== ii.rejectionReason
+     }
+ 
+     function mi(ii) {
+       return null !== ii.rejectionReason
+     }
+ 
+     function li(ii) {
+       return "disabled" === ii.status && !ii.disabledByDeveloper
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L116-L122` → after: `L1702-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1702-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1702-L1797) · [Before (L116-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L116-L122)

```diff
-       return VV.advanced.map((VV => ({
-         ...VV,
-         columns: VV.columns.filter((VV => GV.some((GV => {
-           var FV;
-           return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
-         }))))
-       }))).filter((VV => VV.columns.length > 0))
+       return ui ? Gi(ii) : li(ii)
+     }
+ 
+     function vi(ii, ui) {
+       return "approved" === ii.status || Ii(ii, ui) || ui && li(ii)
+     }
+ 
+     function Si(ii) {
+       return (0, ei.d)(ii) || vi(ii, !0)
+     }
+     const Pi = {
+       rejected: 0,
+       pendingReview: 1,
+       approved: 2,
+       disabled: 3
+     };
+ ... (80 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L126-L128` → after: `L1801-L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1801-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1801-L1813) · [Before (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L126-L128)

```diff
-       var GV;
-       const FV = null === (GV = VV.winningGroup) || void 0 === GV ? void 0 : GV.rows;
-       return VV.groups.every((VV => 1 === VV.rows.length)) && 1 === (null === FV || void 0 === FV ? void 0 : FV.length) && !0 !== FV[0].left ? FV[0] : void 0
+       const {
+         userContext: ui,
+         isUserContextUpdating: Ui
+       } = (0, Wi.d)();
+       return (0, mi.g)((async () => {
+         const Ui = await Ri.d.makeSocialApiRequest("/social/creator-sales/summary", ui, {
+           schematicId: ii
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Ui.outcome) throw new Error(`Creator sales summary answered ${Ui.outcome}`);
+         return Ui.summary
+       }), [ui, ii], !Ui, "Failed to load creator sales")
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L130-L133` → after: `L1815-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1815-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1815-L1823) · [Before (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L130-L133)

```diff
-     const eV = 3e3;
- 
-     function gV(VV) {
-       return "coop" !== VV.outcome
+     async function Xi(ii, ui, Ui) {
+       const ei = await Ri.d.makeSocialApiRequest("/social/creator-sales/members", ii, {
+         schematicId: ui,
+         sku: Ui
+       }, {
+         retries: 2
+       });
+       if ("ok" !== ei.outcome) throw new Error(`Creator membership members answered ${ei.outcome}`);
+       return ei.members
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L135-L148` → after: `L1825-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1825-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1825-L1834) · [Before (L135-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L135-L148)

```diff
-   },
-   10196: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       e: () => IV
-     });
-     var kV = FV(7907);
-     const iV = "#35436e",
-       lV = 3,
-       fV = "#35436e",
-       KV = 4.5;
- 
-     function yV(VV) {
-       return dV(VV, iV, lV)
+     async function Qi(ii, ui, Ui, ei) {
+       const Wi = await Ri.d.makeSocialApiRequest("/social/creator-sales/of-sku", ii, {
+         schematicId: ui,
+         sku: Ui,
+         before: ei
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Wi.outcome) throw new Error(`Creator sku sales answered ${Wi.outcome}`);
+       return Wi.page
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L151-L152` → after: `L1837-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1837-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1837-L1850) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L151-L152)

```diff
-     function IV(VV) {
-       return dV(VV, fV, KV)
+     function zi(ii, ui) {
+       const {
+         userContext: Ui,
+         isUserContextUpdating: ei
+       } = (0, Wi.d)();
+       return (0, mi.g)((async () => {
+         const ui = await Ri.d.makeSocialApiRequest("/social/creator-payout/progress", Ui, void 0 === ii ? {} : {
+           ownerDbId: ii
+         }, {
+           retries: 2
+         });
+         if ("ok" !== ui.outcome) throw new Error(`Creator payout progress answered ${ui.outcome}`);
+         return ui.progress
+       }), [Ui, ii], ui && !ei, "Failed to load creator payout progress")
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L155-L165` → after: `L1853-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1853-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1853-L1888) · [Before (L155-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L155-L165)

```diff
-     function dV(VV, GV, FV) {
-       const iV = XV((0, kV.d)(GV)),
-         lV = VV => {
-           return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
-           var GV, kV
-         },
-         fV = (0, kV.d)(VV);
-       if (lV(fV)) return VV;
-       for (let KV = 5; KV < 100; KV += 5) {
-         const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
-         if (lV(VV)) return (0, kV.f)(VV)
+     function Yi(ii) {
+       const {
+         userContext: ui,
+         isUserContextUpdating: Ui
+       } = (0, Wi.d)(), [Gi, Ii] = (0, mi.h)((async () => await async function(ii, ui) {
+         const Ui = await Ri.d.makeSocialApiRequest("/social/creator-products/list", ii, {
+           schematicId: ui
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Ui.outcome) throw new Error(`Creator products answered ${Ui.outcome}`);
+         return {
+           schematicId: ui,
+           ownerDbId: Ui.ownerDbId,
+           products: Ui.products
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L170-L175` → after: `L1892-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1892-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1892-L1913) · [Before (L170-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L170-L175)

```diff
-     function XV(VV) {
-       const [GV, FV, kV] = VV.map((VV => {
-         const GV = VV / 255;
-         return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * GV + .7152 * FV + .0722 * kV
+     function di(ii, ui) {
+       const {
+         userContext: Ui,
+         isUserContextUpdating: Gi
+       } = (0, Wi.d)(), [Ii, vi] = (0, mi.h)((async () => await async function(ii, ui) {
+         const Ui = await Ri.d.makeSocialApiRequest("/social/creator-products/games", ii, void 0 === ui ? {} : {
+           ownerDbId: ui
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Ui.outcome) throw new Error(`Creator product games answered ${Ui.outcome}`);
+         return Ui.games
+       }(Ui, ii)), [Ui, ii], ui && !Gi, "Failed to load creator products");
+       return {
+         state: Ii,
+         onProduct: (0, ei.useCallback)((ii => {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L178` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1916) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L178)

```diff
-   10269: (VV, GV, FV) => {
+   10220: (ii, ui, Ui) => {
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L183-L226` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1920) · [Before (L183-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L183-L226)

```diff
-     var kV = FV(7623),
-       iV = FV(1565),
-       lV = FV(1979),
-       fV = FV(7053),
-       KV = FV(1444);
- 
-     function yV(VV) {
-       let {
-         title: GV,
-         owner: FV,
-         goBack: yV,
-         children: IV
-       } = VV;
-       const {
-         t: dV
-       } = (0, iV.D)();
- ... (28 more removed lines; see GitHub link above)
+     var ei = Ui(1470);
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L228-L234` → after: `L1922-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1922-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1922-L1929) · [Before (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L228-L234)

```diff
-     function IV(VV) {
-       let {
-         children: GV
-       } = VV;
-       return (0, KV.jsx)("div", {
-         className: "MatchListPageMessage",
-         children: GV
+     function Ri(ii, ui) {
+       const Ui = new Date(ui).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
+       return (0, ei.g)(ii, "creatorPayout:salesTitle", ui, {
+         day: "numeric",
+         month: "short",
+         year: Ui,
+         hour: "2-digit",
+         minute: "2-digit"
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L238` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1933) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L238)

```diff
-   10290: (VV, GV, FV) => {
+   10185: (ii, ui, Ui) => {
```

#### 27. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L242` → after: `L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1937) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L242)

```diff
-       h: () => jV
+       k: () => li
```

#### 28. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L244-L254` → after: `L1939-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1939-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1939-L1940) · [Before (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L244-L254)

```diff
-     FV(10176);
-     var kV = FV(76),
-       iV = FV(10263),
-       lV = FV(1565),
-       fV = FV(1863),
-       KV = FV(1996),
-       yV = FV(1979),
-       IV = FV(1897),
-       dV = FV(10242),
-       XV = FV(10237),
-       MV = FV(1444);
+     var ei = Ui(1294),
+       Ri = Ui(2038);
```

#### 29. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L257-L288` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1943) · [Before (L257-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L257-L288)

```diff
-       let {
-         clips: GV,
-         saver: FV,
-         goTo: fV,
-         openFullList: yV
-       } = VV;
-       const {
-         t: IV
-       } = (0, lV.D)(), [dV, XV] = (0, kV.useState)(!1), LV = jV(GV);
-       if (0 === LV.length) return null;
-       const eV = LV.length > iV.g && !dV;
-       return (0, MV.jsxs)("div", {
-         className: "ProfileMatchList PlayerProfileSavedMatches",
-         children: [(0, MV.jsx)("div", {
-           className: "ProfileMatchListTitle SmallTextBold",
-           children: IV("matchHistory:savedMatches")
- ... (16 more removed lines; see GitHub link above)
+       return (0, Ri.w)((0, ei.b)(ii), "monetise")
```

#### 30. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L292-L295` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1947) · [Before (L292-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L292-L295)

```diff
-       const {
-         removed: GV
-       } = (0, dV.n)();
-       return VV.filter((VV => !GV.has(VV.key)))
+       return `${Ri.A.monetise}/${encodeURIComponent(ii)}`
```

#### 31. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L297-L380` → after: `L1949-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1949-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1949-L1953) · [Before (L297-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L297-L380)

```diff
- 
-     function RV(VV) {
-       let {
-         clips: GV,
-         saver: FV,
-         goTo: iV
-       } = VV;
-       const {
-         t: LV,
-         selectedLanguage: jV
-       } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
-       return (0, MV.jsx)("div", {
-         className: "MatchHistoryRows",
-         children: GV.map((VV => {
-           const GV = (0, XV.y)(VV.game);
-           return (0, MV.jsxs)("div", {
- ... (68 more removed lines; see GitHub link above)
+     const li = "/docs/how-to-monetise-your-game"
+   },
+   10198: (ii, ui, Ui) => {
+     function ei(ii, ui, Ui, ei) {
+       return Ui && ei ? ii("creatorPayout:buyerYou") : null !== ui && void 0 !== ui ? ui : ii("creatorPayout:buyerDeleted")
```

#### 32. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L383-L385` → after: `L1959-L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1959-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1959-L1961) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L383-L385)

```diff
-   10282: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => OV
+   8144: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi
```

#### 33. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L387-L405` → after: `L1963-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1963-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1963-L1964) · [Before (L387-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L387-L405)

```diff
-     FV(10176);
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(10242),
-       fV = FV(2645),
-       KV = FV(1422),
-       yV = FV(1565),
-       IV = FV(1897),
-       dV = FV(1988),
-       XV = FV(2043),
-       MV = FV(1979),
-       LV = FV(1472),
-       jV = FV(4987),
-       RV = FV(10269),
-       eV = FV(7641),
-       gV = FV(10278),
- ... (3 more removed lines; see GitHub link above)
+     var ei = Ui(80);
+     let Ri = null;
```

#### 34. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L408-L426` → after: `L1967-L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1967-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1967-L1968) · [Before (L408-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L408-L426)

```diff
-       var VV;
-       const {
-         t: GV
-       } = (0, yV.D)(), FV = (0, XV.useNavigatePreserveSearch)(), OV = (0, iV.o)(), {
-         urlId: tV = ""
-       } = (0, iV.r)(), {
-         userContext: qV,
-         isUserContextUpdating: AV
-       } = (0, LV.e)(), [TV, cV] = (0, kV.useState)({
-         status: "loading"
-       }), [pV, aV] = (0, kV.useState)(0), BV = (0, lV.n)().version, mV = (0, kV.useRef)(null);
-       (0, kV.useEffect)((() => {
-         fV.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), KV.f.close({
-           gameState: "landingPage"
- ... (3 more removed lines; see GitHub link above)
+       const [ii, ui] = (0, ei.useState)(null);
+       return (0, ei.useEffect)((() => {
```

#### 35. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L428-L444` → after: `L1970-L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1970-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1970-L1971) · [Before (L428-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L428-L444)

```diff
-         const GV = mV.current,
-           FV = null !== GV && GV.urlId === tV && GV.userContext === qV && GV.attempt === pV;
-         return mV.current = {
-           urlId: tV,
-           userContext: qV,
-           attempt: pV
-         }, cV((VV => FV && "loaded" === VV.status ? VV : {
-           status: "loading"
-         })), BV > 0 && jV.e.invalidate({
-           urlId: tV
-         }), jV.e.get(qV, {
-           urlId: tV
-         }).then((GV => {
-           VV || cV({
-             status: "loaded",
-             profile: GV
- ... (1 more removed lines; see GitHub link above)
+         return Ri ??= Promise.all([Ui.e(101), Ui.e(103), Ui.e(102), Ui.e(104), Ui.e(100), Ui.e(39), Ui.e(179)]).then((() => Ui(42965))), Ri.then((Ui => {
+           ii || ui(Ui)
```

#### 36. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L446-L448` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1973) · [Before (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L446-L448)

```diff
-           console.warn("Failed to load the profile of a Saved matches page", GV), VV || cV((VV => FV && "loaded" === VV.status ? VV : {
-             status: "failed"
-           }))
+           console.error("Could not load the default textures", ii), Ri = null
```

#### 37. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L452-L492` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1977) · [Before (L452-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L452-L492)

```diff
-       }), [tV, qV, AV, pV, BV]);
-       const DV = "loaded" !== TV.status || AV ? null : TV.profile,
-         CV = null !== (VV = null === DV || void 0 === DV ? void 0 : DV.player.name) && void 0 !== VV ? VV : null,
-         UV = null !== CV && qV.getPlayerName().toLowerCase() === CV.toLowerCase(),
-         JV = null === DV ? null : (0, YV.Q)(DV),
-         EV = (0, wV.h)(null !== JV && void 0 !== JV ? JV : []),
-         uV = (0, eV.j)(OV.pathname);
-       return (0, oV.jsxs)(RV.e, {
-         title: GV("matchHistory:savedMatches"),
-         owner: null === CV || UV ? null : CV,
-         goBack: () => {
-           const VV = (0, XV.getPreviousLocation)();
-           AV ? (0, XV.navigateToHomePage)() : null === VV || VV.startsWith("/play") ? FV(uV) : FV(-1)
-         },
-         children: ["failed" === TV.status && (0, oV.jsxs)(RV.b, {
-           children: [(0, oV.jsx)(IV.e, {
- ... (25 more removed lines; see GitHub link above)
+       }), []), ii
```

#### 38. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L495-L541` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1980) · [Before (L495-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L495-L541)

```diff
-   10203: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => jV,
-       h: () => LV,
-       i: () => MV,
-       m: () => dV,
-       p: () => XV
-     });
-     var kV = FV(10212),
-       iV = FV(453),
-       lV = FV(2019),
-       fV = FV(130),
-       KV = FV(1475),
-       yV = FV(10210);
-     const IV = "~potg";
- 
- ... (31 more removed lines; see GitHub link above)
+   9990: (ii, ui, Ui) => {
```

#### 39. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L543-L546` → after: `L1982-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1982-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1982-L1989) · [Before (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L543-L546)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
-       if (null === GV) return VV;
-       const FV = new URL(VV, window.location.origin);
-       return FV.searchParams.set(fV.MATCH_REPLAY_PARAM, GV), FV.pathname + FV.search + FV.hash
+       let ui = Wi[ii];
+       const Ui = ii.split(" ");
+       if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
+         const ii = Ui.join(" "),
+           ei = Ri[ii];
+         ei && (ui = ei)
+       }
+       return ui
```

#### 40. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L548-L556` → after: `L1991-L2124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1991-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1991-L2124) · [Before (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L548-L556)

```diff
-     async function jV(VV) {
-       (0, yV.g)(yV.b.matchDownloading);
-       try {
-         return {
-           bytes: await lV.e.getMatchReplay(await KV.userContextManager.getCurrentUserContext(), VV),
-           source: {
-             fileName: VV.slice(VV.lastIndexOf("/") + 1),
-             matchKey: VV
-           }
+     Ui.d(ui, {
+       d: () => Wi,
+       f: () => ei
+     });
+     const Ri = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+ ... (118 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L558-L564` → after: `L2126-L2181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2126-L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2126-L2181) · [Before (L558-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L558-L564)

```diff
-       } catch (GV) {
-         const VV = GV instanceof iV.e && 435 === GV.httpCode && (0, kV.g)(GV.responseBody) ? yV.b.matchNotKept : yV.b.matchDownloadFailed;
-         throw new Error(VV.text, {
-           cause: GV
-         })
-       } finally {
-         (0, yV.e)(yV.b.matchDownloading)
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
+ ... (40 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L568` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2185) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L568)

```diff
-   10210: (VV, GV, FV) => {
+   9974: (ii, ui, Ui) => {
```

#### 43. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L572-L573` → after: `L2188-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2188-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2188-L2191) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L572-L573)

```diff
-       g: () => dV,
-       h: () => yV
+       h: () => zi,
+       i: () => Zi,
+       l: () => Si,
+       p: () => Pi
```

#### 44. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L575-L687` → after: `L2193-L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2193-L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2193-L2199) · [Before (L575-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L575-L687)

```diff
-     var kV = FV(27);
-     const iV = 1500,
-       lV = 1e3,
-       fV = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (97 more removed lines; see GitHub link above)
+     var ei = Ui(9982),
+       Ri = Ui(9997),
+       Wi = Ui(9990),
+       mi = Ui(159);
+     const li = new Set(["Air", "Unloaded", "temp"]),
+       Gi = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       Ii = new Set(ei.g);
```

#### 45. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L690` → after: `L2202-L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2202-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2202-L2203) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L690)

```diff
-       return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
+       var ui;
+       return !li.has(ii) && !Gi.test(ii) && (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.name) === ii
```

#### 46. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L694` → after: `L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2207) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L694)

```diff
-       kV.i.wX("hideBottomMessage", VV.text)
+       return Ii.has(ii)
```

#### 47. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L698-L704` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2211) · [Before (L698-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L698-L704)

```diff
-       var GV;
-       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
-       kV.i.wX("showBottomMessage", {
-         message: VV.text,
-         timeoutLength: FV,
-         type: VV.type
-       })
+       return vi(ii) || Si(ii)
```

#### 48. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L706-L707` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2213-L2214) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L706-L707)

```diff
-   },
-   7907: (VV, GV, FV) => {
+     const Di = ["SuperGem", "MemberCore"];
+ 
```

#### 49. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L709` → after: `L2216-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2216-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2216-L2221) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L709)

```diff
-       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
+       return Di.includes(ii)
+     }
+     let Xi = null;
+ 
+     function Qi() {
+       return null === Xi && (Ri.i.finish(), Xi = Object.keys(Ri.l).filter(vi).sort(((ii, ui) => Number(void 0 === Ri.l[ii].type) - Number(void 0 === Ri.l[ui].type)))), Xi
```

#### 50. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L713` → after: `L2225-L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2225-L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2225-L2226) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L713)

```diff
-       return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
+       var ui, Ui;
+       return ("GrayscaleArmour" === (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.type) || Object.hasOwn(Wi.d, ii)) && null !== (Ui = (0, Wi.f)(ii)) && void 0 !== Ui ? Ui : null
```

#### 51. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L720` → after: `L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2229) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L720)

```diff
-   10212: (VV, GV, FV) => {
+   9952: (ii, ui, Ui) => {
```

#### 52. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L725` → after: `L2235-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2235-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2235-L2241) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L725)

```diff
-       i: () => MV
+       j: () => Ii,
+       n: () => vi,
+       o: () => mi,
+       q: () => Gi,
+       r: () => ei,
+       s: () => Zi,
+       u: () => Wi
```

#### 53. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L727-L729` → after: `L2243-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2243-L2244) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L727-L729)

```diff
-     const kV = {
-       reason: "matchNotKept"
-     };
+     const ei = 32,
+       Ri = new RegExp(`^[a-z0-9_]{1,${ei}}$`);
```

#### 54. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L732` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2247) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L732)

```diff
-       return "object" === typeof VV && null !== VV && VV.reason === kV.reason
+       return "string" === typeof ii && Ri.test(ii)
```

#### 55. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L734-L737` → after: `L2249-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2249-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2249-L2266) · [Before (L734-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L734-L737)

```diff
-     const lV = "replays/m/",
-       fV = 7776e6,
-       KV = "A-Za-z0-9_",
-       yV = new RegExp(`^${lV.replace(/\//g,"\\/")}\\d{8}\\/[${KV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     const mi = 40,
+       li = 200,
+       Gi = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+         }
+       },
+       Ii = {
+         product: 30,
+         membership: 5
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L740` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2269) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L740)

```diff
-       return "string" === typeof VV && yV.test(VV)
+       return void 0 !== ii.draft && null !== ii.draft && "rejected" !== ii.status
```

#### 57. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L747-L749` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2273) · [Before (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L747-L749)

```diff
-       return IV(VV) || function(VV) {
-         return "string" === typeof VV && XV.test(VV)
-       }(VV)
+       return void 0 === ii.live || null === ii.live
```

#### 58. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L751` → after: `L2275-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2275-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2275-L2294) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/127.js#L751)

```diff
-   }
+     const Zi = 50
+   },
+   9982: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => ei,
+       g: () => Ri
+     });
+     const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10132: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Ri,
+       h: () => Wi
+     });
+     var ei = Ui(10042);
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128];
+ export const ids = [128, 708];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   7931: (VV, GV, FV) => {
+   55089: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L6-L7)

```diff
-       d: () => UV,
-       e: () => CV
+       b: () => Di,
+       e: () => Pi,
+       h: () => Si,
+       l: () => Ii,
+       p: () => mi,
+       s: () => vi,
+       t: () => li
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L9-L33` → after: `L14-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L14-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L14-L45) · [Before (L9-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L9-L33)

```diff
-     var kV = FV(7934),
-       iV = FV(481);
-     const lV = 120,
-       fV = 260,
-       KV = 1.15,
-       yV = 1.2,
-       IV = 2,
-       dV = 1.08,
-       XV = .8,
-       MV = .95,
-       LV = 8,
-       jV = "[\"')\\]\u300d\u300f\uff09]*",
-       RV = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${jV}$`),
-       eV = new RegExp(`[?\uff1f]${jV}$`),
-       gV = new RegExp(`[!\uff01]${jV}$`),
-       YV = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (9 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(55055),
+       Wi = Ui(55068);
+     const mi = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new Ri.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (ii => {
+           this.setStatus(ii)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = ii => (this.listeners.add(ii), () => {
+           this.listeners.delete(ii)
+         })
+       }
+       setStatus(ii) {
+         this.status = ii;
+         for (const ui of this.listeners) ui()
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L38-L46` → after: `L50-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L50-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L50-L60) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L38-L46)

```diff
-       if (oV.test(VV)) return 1;
-       const FV = VV.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         kV = FV.replace(/[^0-9]/g, "");
-       if (kV.length > 0 && !/\p{L}/u.test(FV)) return Math.min(kV.length, 4);
-       const iV = null !== (GV = FV.match(tV)) && void 0 !== GV ? GV : [];
-       if (0 === iV.length) {
-         var lV, fV;
-         const VV = null !== (lV = null === (fV = FV.match(/\p{L}/gu)) || void 0 === fV ? void 0 : fV.length) && void 0 !== lV ? lV : 0;
-         return 0 === VV ? 0 : Math.min(Math.max(1, Math.round(VV / 2.5)), LV)
+       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (ii.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,Wi.c)((null!==(ui=ii.availableFrom)&&void 0!==ui?ui:Ui)-Ui)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${Gi(ii,Ui)}`;
+         case "ok":
+         case "unavailable":
+           return null
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L54` → after: `L65-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L65-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L65-L85) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L54)

```diff
-       return VV.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       var ui;
+       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (ii.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (ui = ii.availableFrom) && void 0 !== ui ? ui : 0) > Ui;
+         case "noUsageLeft":
+           return ii.resetsAt > Ui;
+         case "ok":
+         case "unavailable":
+           return !1
+       }
+     }
+ 
+     function Si(ii) {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L58-L59` → after: `L89-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L89-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L89-L150) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L58-L59)

```diff
-       const GV = VV.replace(/[^\p{L}]/gu, "");
-       return GV.length >= 2 && GV === GV.toUpperCase() && GV !== GV.toLowerCase()
+       var ui, Ui;
+       const ei = null === ii ? "" : null !== (ui = Ii(ii)) && void 0 !== ui ? ui : "ok" === ii.availability ? (0, Wi.v)(ii) : "";
+       return null !== (Ui = Pi(ii)) && void 0 !== Ui ? Ui : `Bloxd's own AI. ${ei}`.trim()
+     }
+   },
+   55046: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Xi,
+       d: () => zi,
+       g: () => qi,
+       i: () => Oi,
+       k: () => Yi,
+       n: () => di,
+       o: () => ti,
+       p: () => Qi,
+       t: () => Zi,
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L64-L142` → after: `L155-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L155-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L155-L181) · [Before (L64-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L64-L142)

```diff
-       const LV = GV && (0, kV.g)(GV),
-         jV = null !== (FV = null === LV || void 0 === LV ? void 0 : LV.syllableMs) && void 0 !== FV ? FV : kV.c,
-         wV = function(VV) {
-           const GV = [];
-           for (const kV of (0, iV.Vc)(VV))
-             if ("string" === typeof kV)
-               for (const VV of kV.split(/(\s+)/)) {
-                 if ("" === VV) continue;
-                 if (/^\s+$/.test(VV)) {
-                   GV.push({
-                     kind: "space",
-                     text: VV
-                   });
-                   continue
-                 }
-                 if (!oV.test(VV)) {
- ... (63 more removed lines; see GitHub link above)
+       const ei = null === (Ui = ii.headers.get(ui)) || void 0 === Ui ? void 0 : Ui.trim();
+       return void 0 !== ei && /^\d+$/.test(ei) ? Number(ei) : null
+     }
+ 
+     function li(ii) {
+       var ui;
+       const Ui = null !== (ui = mi(ii, "retry-after")) && void 0 !== ui ? ui : mi(ii, "ratelimit-reset");
+       return null === Ui ? null : 1e3 * Ui
+     }
+ 
+     function Gi(ii, ui) {
+       return `${function(ii){var ui;if("string"===typeof ii)return ii;if(429!==ii.status)return`http-${ii.status}`;if(Wi(null!==(ui=li(ii))&&void 0!==ui?ui:0))return"yearly-limit";const Ui=mi(ii,"retry-after");return null===Ui?"busy":`busy-ra${Ui}`}(ui)}__${ii.replace(/[^A-Za-z0- … [truncated]
+     }
+     new class {
+       constructor(ii) {
+         this.loadReporter = ii, this.reportedCodes = new Set
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L145-L154` → after: `L193-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L193-L199) · [Before (L145-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L145-L154)

```diff
-         pieces: wV.map((VV => "space" === VV.kind ? VV : "icon" === VV.kind ? {
-           kind: "icon",
-           icon: VV.text,
-           delayMs: VV.delayMs
-         } : {
-           kind: "word",
-           text: VV.text,
-           delayMs: VV.delayMs
-         })),
-         blips: aV
+         format: null !== (ui = ii.callFormat) && void 0 !== ui ? ui : "simple",
+         nativeTools: !0 === ii.nativeTools
+       }
+     }
+     class Xi extends Error {
+       constructor(ii, ui) {
+         super(`World Code AI ${ii}`), this.reason = ii, this.why = ui
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L162-L164` → after: `L204-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L204-L227) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L162-L164)

```diff
-       if ("string" === typeof VV) return VV;
-       const GV = BV.f.get().getCurrentLanguageCode();
-       return (0, aV.w)(GV, VV.translationKey, (0, aV.s)(VV.params, mV.b.shown))
+       switch (ii) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L168-L172` → after: `L231-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L231-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L231-L276) · [Before (L168-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L168-L172)

```diff
-       const GV = void 0 === VV.voice ? null : (0, kV.i)(VV.voice),
-         FV = GV && (0, kV.g)(GV);
-       return {
-         plan: pV(DV(VV.line), FV),
-         synth: FV
+       return "mcp" === ii ? "simple" : ii
+     }
+ 
+     function di(ii, ui, Ui, ei) {
+       let Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return si(ii, ui, Ui, Yi(ei), Ri).answer
+     }
+ 
+     function si(ii, ui, Ui, Ri, Wi) {
+       const mi = Ui.flatMap((ii => {
+         const ui = (0, Pi.j)(ii.name, ii.args);
+         return null === ui ? [] : [(0, Di.k)((0, ei.c)(Ri), ui.name, ui.args)]
+       }));
+       let li = !1;
+       return 0 !== mi.length || 0 !== (0, Pi.n)(ii, Ri).length || ii.includes("```") || (mi.push(...Wi ? [] : (0, Pi.b)(ui, Ri, Ii.w)), li = mi.length > 0), {
+         answer: [ii, ...mi].join("\n\n").trim(),
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L177-L181` → after: `L281-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L281-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L281-L311) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L177-L181)

```diff
-       const GV = [];
-       let FV = [];
-       for (const [iV, lV] of VV.entries()) {
-         var kV;
-         "space" === lV.kind && (" " !== lV.text || "icon" !== (null === (kV = VV[iV + 1]) || void 0 === kV ? void 0 : kV.kind)) ? (FV.length > 0 && GV.push(FV), GV.push([lV]), FV = []) : FV.push(lV)
+       return ii.map((ii => ({
+         type: "function",
+         function: {
+           name: ii.name,
+           description: ii.description,
+           parameters: ii.inputSchema
+         }
+       })))
+     }
+ 
+     function Ti(ii, ui, Ui, ei, Ri) {
+       var Wi;
+       let mi = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         li = ui;
+       var Gi;
+       ii.nativeTools && mi && (li = null !== (Gi = function(ii) {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L183` → after: `L313-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L313-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L313-L317) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L183)

```diff
-       return FV.length > 0 && GV.push(FV), GV
+     }
+ 
+     function qi(ii) {
+       const ui = ii.trim();
+       return ui.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(ui) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(ui) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L186` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L320) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L186)

```diff
-   65199: (VV, GV, FV) => {
+   55052: (ii, ui, Ui) => {
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L188` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L322) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L188)

```diff
-       d: () => YG
+       b: () => vi
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L190-L234` → after: `L324-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L324-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L324-L330) · [Before (L190-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L190-L234)

```diff
-     var kV = FV(44171),
-       iV = FV(3972),
-       lV = FV(9884),
-       fV = FV(9799);
-     const KV = lV.q.map((VV => {
-         const GV = (0, lV.o)(VV.source, VV.reach).map((VV => fV.l[VV].id)),
-           FV = "water" === VV.family;
-         return Object.freeze({
-           name: VV.kind,
-           family: VV.family,
-           reach: VV.reach,
-           stepTicks: FV ? 5 : 10,
-           slopeDistance: FV ? 4 : 2,
-           sourceId: fV.l[VV.source].id,
-           fallingId: fV.l[(0, lV.k)(VV.source)].id,
-           flowingIds: Object.freeze(GV),
- ... (29 more removed lines; see GitHub link above)
+     var ei = Ui(55061),
+       Ri = Ui(55055);
+     const Wi = 15e3,
+       mi = ei.b;
+     let li = [],
+       Gi = 0,
+       Ii = null;
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L237-L249` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L333) · [Before (L237-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L237-L249)

```diff
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LV() + 1,
-         GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.i,
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lV.e;
-       const kV = new Uint8Array(VV);
-       for (const lV of KV) {
-         const fV = ("water" === lV.family ? 1 : 2) << 4,
-           KV = GV && "water" === lV.family ? 128 : 0,
-           IV = fV | KV | XV(lV.family, GV);
-         for (const GV of [lV.stillId, lV.sourceId]) GV < VV && (kV[GV] = IV);
-         for (const GV of [lV.fallingId, ...lV.flowingIds]) GV < VV && (kV[GV] = FV ? fV | KV | 64 | ("flowing" !== (iV = yV.get(GV)).state ? 0 : 2 + Math.round(12 * iV.distance / iV.kind.reach)) : IV)
-       }
-       var iV;
-       return kV
+       Gi += 1, Si()
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L253-L255` → after: `L337-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L337-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L337-L375) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L253-L255)

```diff
-       let VV = 0;
-       for (const GV of KV) VV = Math.max(VV, GV.stillId, GV.sourceId, GV.fallingId, ...GV.flowingIds);
-       return VV
+       Ii ??= setTimeout((() => {
+         Pi()
+       }), Wi)
+     }
+     async function Pi() {
+       null !== Ii && (clearTimeout(Ii), Ii = null);
+       const ii = li.slice(0, mi);
+       li = li.slice(mi), li.length > 0 && (Ii = setTimeout((() => {
+         Pi()
+       }), Wi));
+       const ui = Gi;
+       if (Gi = 0, 0 !== ii.length || 0 !== ui) try {
+         await (0, Ri.postToGameServer)("/ai-helper/usage", {
+           calls: ii,
+           pastes: ui
+         })
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L260-L325` → after: `L378-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L378-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L378-L426) · [Before (L260-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L260-L325)

```diff
-       constructor() {
-         this.bounds = new Int32Array(6 * RV.j), this.next = new Float64Array(4 * RV.j), this.sent = new Float64Array(4 * RV.j), this.PJ = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       EX(VV, GV, FV, kV, iV) {
-         this.midX = VV + kV / 2, this.midY = GV + iV / 2, this.midZ = FV + kV / 2;
-         const lV = this.bounds;
-         for (let fV = 0; fV < lV.length; fV += 6) lV[fV] = lV[fV + 1] = lV[fV + 2] = 2147483647, lV[fV + 3] = lV[fV + 4] = lV[fV + 5] = -2147483648
-       }
-       add(VV, GV, FV, kV) {
-         const iV = (VV >= this.midX ? 1 : 0) | (FV >= this.midY ? 2 : 0) | (kV >= this.midZ ? 4 : 0),
-           lV = this.bounds,
-           fV = 6 * iV;
-         lV[fV] = Math.min(lV[fV], VV), lV[fV + 1] = Math.min(lV[fV + 1], GV), lV[fV + 2] = Math.min(lV[fV + 2], kV), lV[fV + 3] = Math.max(lV[fV + 3], VV), lV[fV + 4] = Math.max(lV[fV + 4], FV), lV[fV + 5] = Math.max(lV[fV + 5], kV)
-       }
-       finish(VV) {
-         const GV = this.bounds,
- ... (50 more removed lines; see GitHub link above)
+       constructor(ii, ui, Ui, Ri) {
+         let Wi;
+         this.path = ii, this.botName = ui, this.onStatus = Ui, this.pending = null, ei.h.subscribe("userContextUpdated", (ii => {
+           let {
+             whamm: ui
+           } = ii;
+           void 0 !== Wi && ui !== Wi && Ri(), Wi = ui
+         }))
+       }
+       run() {
+         let {
+           fresh: ii
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+         return ii && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= Ri(this.path, {}).then((ii => (this.onStatus(ii), ii))).catch((ii => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, ii), null))).finally((() => {
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L327-L330` → after: `L428-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L428-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L428-L445) · [Before (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L327-L330)

```diff
-         ...qV,
-         life: [wV, wV],
-         lift: -24,
-         hold: .7
+         ovh: {
+           name: Gi,
+           temperature: .6,
+           nativeTools: !0,
+           callFormat: "qwenXml"
+         },
+         deepseek: {
+           name: Gi,
+           temperature: 1,
+           nativeTools: !0,
+           callFormat: "deepseek"
+         },
+         openai: {
+           name: Gi,
+           temperature: 1,
+           nativeTools: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L334` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L449) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L334)

```diff
-       return Math.sqrt(2 * (VV / 4 - oV) / 24)
+       return Ii[null !== ii && void 0 !== ii ? ii : "ovh"]
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L338-L339` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L455-L460) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L338-L339)

```diff
-       const GV = fV.l[VV];
-       return 0 !== VV && !GV.model && !GV.gM && !GV.transTex
+       if ("deepseek" !== ii) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(Pi)
+       } catch {
+         return !1
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L355-L360` → after: `L464-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L464-L466) · [Before (L355-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L355-L360)

```diff
-       return {
-         xs: new Int32Array(YV),
-         ys: new Int32Array(YV),
-         zs: new Int32Array(YV),
-         ceilings: new Uint16Array(YV)
-       }
+       try {
+         window.localStorage.setItem(Pi, "1")
+       } catch {}
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L362-L459` → after: `L468-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L468-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L468-L473) · [Before (L362-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L362-L459)

```diff
-     class CV {
-       constructor(VV, GV) {
-         this.lava = VV, this.fluidColumn = GV, this.hang = new jV.h(qV, 4, BV), this.land = new jV.h(aV, 4, BV), this.falls = Array.from({
-           length: 33
-         }, ((VV, GV) => new jV.h(function(VV) {
-           if (0 === VV) return AV;
-           const GV = TV(VV) + .05;
-           return {
-             ...AV,
-             life: [GV, GV],
-             hold: .9
-           }
-         }(GV), 4, BV))), this.live = DV(), this.count = 0, this.next = DV(), this.seen = 0, this.budget = 0, this.drips = Array.from({
-           length: 4
-         }, (() => ({
-           phase: mV.Free,
- ... (82 more removed lines; see GitHub link above)
+ 
+     function Xi() {
+       try {
+         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(Si)
+       } catch {
+         return !1
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L462` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L476) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L462)

```diff
-     class UV {
+     const Qi = new class {
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L464-L465` → after: `L478-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L478-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L478-L495) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L464-L465)

```diff
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.marginMs = VV, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+         this.state = void 0, this.listeners = new Set, this.statusRequest = new li.ServerBotStatusRequest("/ai-helper/super-bot-xd/status", Gi, (ii => {
+           this.setStatus(ii)
+         }), (() => {
+           this.update({
+             status: null
+           })
+         })), this.getState = () => this.state, this.subscribe = ii => (this.listeners.add(ii), () => {
+           this.listeners.delete(ii)
+         }), this.state = {
+           picked: Xi(),
+           status: null,
+           canBuySuperRank: null,
+           holdsSuperGems: null
+         }, Wi.r.subscribe((() => {
+           null !== Wi.r.getState().selected && this.state.picked && this.update({
+             picked: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L467-L468` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L497-L499) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L467-L468)

```diff
-       get isIn() {
-         return this.in
+       isAnswering() {
+         var ii;
+         return this.state.picked && "ok" === (null === (ii = this.state.status) || void 0 === ii ? void 0 : ii.availability)
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L470-L479` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L501-L504) · [Before (L470-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L470-L479)

```diff
-       update(VV, GV, FV) {
-         if (VV === this.in) return !1;
-         if (this.in = VV, VV) {
-           const VV = FV - this.outSinceMs;
-           return this.fresh = Number.isNaN(VV) || VV >= 1e3 - this.marginMs, this.inSinceMs = FV, !1
-         }
-         const kV = FV - this.inSinceMs;
-         this.outSinceMs = FV;
-         const iV = this.marginMs;
-         return GV && kV >= 250 - iV && (this.fresh || kV >= 1500 - iV)
+       wD() {
+         Wi.r.select(null), this.update({
+           picked: !0
+         })
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L481-L482` → after: `L506-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L506-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L506-L509) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L481-L482)

```diff
-       reset() {
-         this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+       unpick() {
+         this.update({
+           picked: !1
+         })
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L484-L487` → after: `L511-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L511-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L511-L516) · [Before (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L484-L487)

```diff
-     }
-     class JV {
-       constructor() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
+       setStatus(ii) {
+         const ui = this.state.picked && Ti(ii, this.state) && Di(ii.provider);
+         this.update({
+           status: ii,
+           picked: ui
+         })
```

#### 31. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L489-L490` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L518-L521) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L489-L490)

```diff
-       get isIn() {
-         return this.held
+       setCanBuySuperRank(ii) {
+         this.updateBuying({
+           canBuySuperRank: ii
+         })
```

#### 32. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L492-L493` → after: `L523-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L523-L526) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L492-L493)

```diff
-       get busy() {
-         return this.held || this.inSinceMs !== 1 / 0
+       setHoldsSuperGems(ii) {
+         this.updateBuying({
+           holdsSuperGems: ii
+         })
```

#### 33. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L495-L496` → after: `L528-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L528-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L528-L538) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L495-L496)

```diff
-       update(VV, GV, FV) {
-         return VV ? (this.outSinceMs = -1 / 0, this.redip && FV - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = FV), FV - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = … [truncated]
+       updateBuying(ii) {
+         const {
+           status: ui
+         } = this.state, Ui = {
+           ...this.state,
+           ...ii
+         };
+         this.update({
+           ...ii,
+           picked: this.state.picked && (null === ui || Ti(ui, Ui))
+         })
```

#### 34. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L498-L499` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L540-L541) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L498-L499)

```diff
-       lift(VV) {
-         this.reset(), this.redip = !0, this.dryFromMs = VV
+       refresh(ii) {
+         return this.statusRequest.run(ii)
```

#### 35. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L501-L502` → after: `L543-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L543-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L543-L551) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L501-L502)

```diff
-       reset() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
+       update(ii) {
+         this.state = {
+           ...this.state,
+           ...ii
+         };
+         try {
+           window.sessionStorage.setItem(Si, this.state.picked ? "1" : "0")
+         } catch {}
+         for (const ui of this.listeners) ui()
```

#### 36. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L505-L619` → after: `L561-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L561-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L561-L575) · [Before (L505-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L505-L619)

```diff
-     class EV {
-       constructor(VV, GV) {
-         this.localPlayerId = VV, this.lava = GV, this.hold = new JV, this.surface = new UV(100)
-       }
-       get isInside() {
-         return this.hold.isIn
-       }
-       get busy() {
-         return this.hold.busy
-       }
-       update(VV, GV) {
-         const FV = this.inLava(VV);
-         if (this.surface.update(FV, !0, GV) && this.hold.isIn) return this.hold.lift(GV), VV.setLavaMuffle(!1), !0;
-         const kV = !FV && this.hold.isIn && VV.isAlive(this.localPlayerId) && this.bodyInLava(VV);
-         return !!this.hold.update(FV, kV, GV) && (VV.setLavaMuffle(this.hold.isIn), !0)
-       }
- ... (99 more removed lines; see GitHub link above)
+     const Yi = "Get Hyper Rank to use Super Bot.xd.";
+ 
+     function di(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       if (null === ii) return "Checking whether Super Bot.xd can answer for you\u2026";
+       switch (ii.availability) {
+         case "ok":
+           return null;
+         case "guest":
+         case "tooNew":
+           return Yi;
+         case "noUsageLeft":
+           return ii.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(ii,ui){const Ui=Math.ceil((ii-ui)/36e5);if(Ui<=24)return Ui<=1?"within the hour":`in ${Ui} hours`;return`in ${fi(ii-ui)}`}(ii.resetsAt,ui)}.` : Yi;
+         case "unavailable":
+           return "Super Bot.xd can't answer right now. Try again later."
```

#### 37. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L627-L628` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L579-L580) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L627-L628)

```diff
-     function nV() {
-       return !0
+     function si(ii) {
+       return null !== ii && !ii.isSuper && "noUsageLeft" === ii.availability
```

#### 38. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L631-L632` → after: `L583-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L583-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L583-L589) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L631-L632)

```diff
-     function xV(VV, GV, FV, kV) {
-       return (VV - kV[0]) ** 2 + (GV - kV[1]) ** 2 + (FV - kV[2]) ** 2
+     function Oi(ii, ui) {
+       var Ui;
+       let {
+         canBuySuperRank: ei,
+         holdsSuperGems: Ri
+       } = ui;
+       return (!1 !== ei || !0 === Ri) && (null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.usagePointsPerGem) && void 0 !== Ui ? Ui : 0) > 0
```

#### 39. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L636` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L593) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L636)

```diff
-       VV[0] = GV[0], VV[1] = GV[1], VV[2] = GV[2]
+       return Oi(ii, ui) && ("noUsageLeft" === ii.availability || "guest" === ii.availability || "tooNew" === ii.availability)
```

#### 40. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L639-L640` → after: `L596-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L596-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L596-L600) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L639-L640)

```diff
-     function NV(VV, GV, FV, kV) {
-       VV[0] = GV, VV[1] = FV, VV[2] = kV
+     function Ti(ii, ui) {
+       return "ok" === ii.availability || ti(ii, {
+         ...ui,
+         holdsSuperGems: !1 !== ui.holdsSuperGems
+       }) || !1 !== ui.canBuySuperRank && si(ii)
```

#### 41. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L644-L645` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L604) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L644-L645)

```diff
-       let [GV, FV] = VV;
-       return GV + Math.random() * (FV - GV)
+       return ti(ii.status, ii) || !0 === ii.canBuySuperRank && si(ii.status)
```

#### 42. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L710-L711` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L607-L608) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L710-L711)

```diff
-     function IG(VV, GV) {
-       return Math.ceil((GV * VV.life[1] + 1) * VV.count)
+     function gi(ii) {
+       return qi(ii) ? null : di(ii.status)
```

#### 43. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L718-L719` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L611-L613) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L718-L719)

```diff
-     function jG(VV, GV, FV, kV, iV, lV, fV) {
-       VV.xs[GV] = FV, VV.ys[GV] = kV, VV.zs[GV] = iV, VV.blockIds[GV] = lV, VV.surfaceYs[GV] = fV
+     function ri(ii) {
+       const ui = ti(ii.status, ii) ? null : di(ii.status);
+       return null !== ui && void 0 !== ui ? ui : `Bloxd's better AI. ${ii.status?Hi(ii.status):""}`.trim()
```

#### 44. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L722-L729` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L616-L617) · [Before (L722-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L722-L729)

```diff
-     function RG() {
-       return {
-         xs: new Int32Array(QV),
-         ys: new Int32Array(QV),
-         zs: new Int32Array(QV),
-         blockIds: new Uint16Array(QV),
-         surfaceYs: new Float32Array(QV)
-       }
+     function ki(ii) {
+       return null === ii.status || null === gi(ii) ? ii.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : ii.status.isSuper || "unavailable" === ii.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L731-L827` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L619-L621) · [Before (L731-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L731-L827)

```diff
-     class eG {
-       constructor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = VV, this.sounds = GV, this.lava = new Uint8Array(65536), this.fluidColumn = MV(), this.embers = new jV.h(GG, dG, lG), this.pops = new jV.h(FG, XG, fG), this.popSmoke = new jV.h(kG, MG, KG), this.smoke = new jV.h(iG, LG, yG), this.drips = new CV(this.l … [truncated]
-         for (const FV of function(VV) {
-             return KV.filter((GV => GV.family === VV)).flatMap((VV => [VV.stillId, VV.sourceId, VV.fallingId, ...VV.flowingIds]))
-           }("lava")) this.lava[FV] = 1;
-         this.eye = GV ? new EV(VV, this.lava) : null
-       }
-       get sourceCount() {
-         return this.count
-       }
-       drawNoParticles() {
-         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
-       }
-       onAfterRender(VV, GV) {
- ... (81 more removed lines; see GitHub link above)
+ 
+     function ji(ii) {
+       return ii.picked && null === gi(ii)
```

#### 46. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L830-L831` → after: `L624-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L624-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L624-L634) · [Before (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L830-L831)

```diff
-     function gG(VV, GV, FV, kV, iV) {
-       return Math.min(VV + Math.min(GV / FV, kV) * iV, 2)
+     function ni(ii) {
+       return ii.picked && qi(ii)
+     }
+ 
+     function Vi(ii) {
+       const ui = ii.weeklyLeft < ii.minQuestionPoints ? 0 : ii.weeklyLeft;
+       return Math.round(ui + ii.bonusUsage)
+     }
+ 
+     function Hi(ii) {
+       return `Usage left: ${Vi(ii)}`
```

#### 47. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L835-L846` → after: `L638-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L638-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L638-L658) · [Before (L835-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L835-L846)

```diff
-       let FV;
-       const iV = new eG(VV, new PV(VV, GV));
-       return {
-         onCreate(VV) {
-           FV = VV, (0, kV.d)() && iV.drawNoParticles()
-         },
-         onAfterRender(VV) {
-           iV.onAfterRender(FV, VV)
-         },
-         onClose() {
-           iV.dispose(FV)
-         }
+       return ii <= ui ? null : `Limit resets in ${(0,mi.c)(Math.ceil((ii-ui)/6e4))}`
+     }
+ 
+     function fi(ii) {
+       const ui = Math.max(1, Math.ceil(ii / Ri.f));
+       return 1 === ui ? "1 day" : `${ui} days`
+     }
+     const Ni = ["busy", "tooLong", "tooLarge"];
+ 
+     function yi(ii) {
+       return Ni.includes(ii)
+     }
+ 
+     function Ki(ii) {
+       switch (ii) {
+         case "busy":
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L850` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L667) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L850)

```diff
-   65188: (VV, GV, FV) => {
+   54961: (ii, ui, Ui) => {
```

#### 49. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L853-L854` → after: `L673-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L673-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L673-L680) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L853-L854)

```diff
-       h: () => KV,
-       j: () => iV
+       f: () => li,
+       i: () => Si,
+       l: () => Yi,
+       p: () => Qi,
+       t: () => zi,
+       u: () => vi,
+       w: () => di,
+       z: () => Xi
```

#### 50. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L856` → after: `L682-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L682-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L682-L685) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L856)

```diff
-     const kV = 1 / .6;
+     var ei = Ui(54839),
+       Ri = Ui.n(ei);
+     const Wi = 10,
+       mi = 7;
```

#### 51. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L858-L863` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L687-L688) · [Before (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L858-L863)

```diff
-     function iV(VV, GV, FV) {
-       return {
-         at: VV,
-         colours: [GV, FV],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function li(ii, ui) {
+       return Ri().isCallExpression(ii) && Ri().isPropertyAccessExpression(ii.expression) && "api" === ii.expression.expression.getText(ui)
```

#### 52. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L870-L887` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L692) · [Before (L870-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L870-L887)

```diff
-       const [
-         [GV, FV, kV],
-         [iV, lV, fV]
-       ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
-         minColor: [GV, FV, kV, KV],
-         maxColor: [iV, lV, fV, yV]
-       }, dV = [{
-         timeFraction: 0,
-         ...IV
-       }];
-       return VV.hold && dV.push({
-         timeFraction: VV.hold,
-         ...IV
-       }), dV.push({
-         timeFraction: 1,
-         minColor: [GV, FV, kV, 0],
- ... (2 more removed lines; see GitHub link above)
+       return (null !== ii && void 0 !== ii && ii.isUnion() ? ii.types : ii ? [ii] : []).filter((ii => ii.isStringLiteral())).map((ii => ii.value))
```

#### 53. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L889-L891` → after: `L694-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L694-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L694-L719) · [Before (L889-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L889-L891)

```diff
-     class KV {
-       constructor(VV, GV, FV) {
-         this.style = VV, this.capacity = GV, this.half = FV, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+ 
+     function Ii(ii, ui) {
+       var Ui;
+       const ei = ii.getPropertiesOfType(ii.getNonNullableType(ui)),
+         Ri = null !== (Ui = ei.find((ii => "color" === ii.name))) && void 0 !== Ui ? Ui : ei[0];
+       if (!Ri) return;
+       const Wi = ii.typeToString(ii.getNonNullableType(ii.getTypeOfSymbol(Ri))),
+         mi = "color" === Ri.name ? '"red"' : Wi.includes("number") ? "1" : "boolean" === Wi ? "true" : '"..."';
+       return `{ ${Ri.name}: ${mi} }`
+     }
+ 
+     function vi(ii) {
+       const ui = ii.replace(/\s+/g, " ");
+       return ui.length > 40 ? `${ui.slice(0,37)}...` : ui
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L893-L941` → after: `L721-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L721-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L721-L727) · [Before (L893-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L893-L941)

```diff
-       emit(VV, GV, FV) {
-         var kV;
-         let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (FV === this.lastFrame) return !1;
-         if (this.lastFrame = FV, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const lV = null !== (kV = this.particles) && void 0 !== kV ? kV : this.make(VV, GV, FV);
-         return lV && (lV.moveTo(GV, this.half), lV.emit(iV)), !0
-       }
-       make(VV, GV, FV) {
-         if (FV - this.failedFrame < this.retryFrames && FV >= this.failedFrame) return null;
-         const iV = VV.createParticles(function(VV, GV) {
-           var FV, iV;
-           return {
-             texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
-             capacity: GV,
- ... (33 more removed lines; see GitHub link above)
+       if (ei.isStringLiteral()) return `"${ei.value}"`;
+       if (ei.isNumberLiteral()) return `${ei.value}`;
+       if (ei.flags & Ri().TypeFlags.StringLike) return "text";
+       if (ei.flags & Ri().TypeFlags.NumberLike) return "a number";
+       if (ei.flags & Ri().TypeFlags.BooleanLike) return "true or false";
+       if (ii.isTupleType(ei)) {
+         return `[${ii.getTypeArguments(ei).map((ui=>Pi(ii,ui,Ui+1))).join(", ")}]`
```

#### 55. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L943-L944` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L729-L732) · [Before (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L943-L944)

```diff
-       hide() {
-         this.hidden = !0, this.dispose()
+       if (ii.isArrayType(ei)) {
+         if (Ui > 1) return "a list";
+         const ui = Pi(ii, ii.getTypeArguments(ei)[0], Ui + 1);
+         return `a list of ${ui.includes(" or ")?`(${ui})`:ui}`
```

#### 56. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L946` → after: `L734-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L734-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L734-L746) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L946)

```diff
-       dispose() {
+       if (ei.getCallSignatures().length > 0) return "a function";
+       const li = ii.getPropertiesOfType(ei);
+       if (0 === li.length || Ui > 1) return "{ ... }";
+       return `{ ${li.slice(0,Wi).map((ii=>`${ii.name}${ii.flags&Ri().SymbolFlags.Optional?"?":""}`)).join(", ")}${li.length>Wi?", ...":""} }`
+     }
+ 
+     function Di(ii, ui, Ui) {
+       const ei = (ui, Ui) => ii.isTypeAssignableTo(ui, Ui) || Di(ii, ui, Ui),
+         Wi = ui => ii.getTypeArguments(ui)[0];
+       if ("string | number" === ii.typeToString(ui)) return !0;
+       if (ui.isUnion() && !(ui.flags & Ri().TypeFlags.Boolean)) return ui.types.every((ii => ei(ii, Ui)));
+       const mi = ii.getNonNullableType(Ui);
+       return (mi.isUnion() ? mi.types : [mi]).some((Ui => ii.isTupleType(Ui) ? ii.isArrayType(ui) && ii.getTypeArguments(Ui).every((ii => ei(Wi(ui), ii))) : ii.isArrayType(Ui) ? ii.isArrayType(ui) && ei(Wi(ui), Wi(Ui)) : Ui.flags & (Ri().TypeFlags.Object | Ri().TypeFlags.Intersec … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L948-L949` → after: `L748-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L748-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L748-L752) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L948-L949)

```diff
-         null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null, this.retryFrames = 0
-       }
+         if (ii.getTypeOfSymbol(ui).flags & Ri().TypeFlags.Undefined) return !0;
+         const mi = Ui.getProperty(ui.name),
+           li = mi ? ii.getTypeOfSymbol(mi) : null === (Wi = ii.getIndexInfoOfType(Ui, Ri().IndexKind.String)) || void 0 === Wi ? void 0 : Wi.type;
+         return void 0 !== li && ei(ii.getTypeOfSymbol(ui), li)
+       })) : Ui.isNumberLiteral() && ui.flags === Ri().TypeFlags.Number || Ui.isStringLiteral() && ui.flags === Ri().TypeFlags.String))
```

#### 58. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L960-L962` → after: `L755-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L755-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L755-L821) · [Before (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L960-L962)

```diff
-     function fV() {
-       return "undefined" !== typeof window && (VV = (0, iV.isMobile)(), GV = (0, kV.e)(), VV && null !== GV && lV.has(GV));
-       var VV, GV
+     function Zi(ii, ui) {
+       return Ri().isTypeReferenceNode(ii) && Ri().isIdentifier(ii.typeName) && ui.has(ii.typeName.text) || !!Ri().forEachChild(ii, (ii => Zi(ii, ui) || void 0))
+     }
+ 
+     function Xi(ii, ui) {
+       const Ui = new Set,
+         ei = Wi => {
+           if (li(Wi, ii)) {
+             var mi, Gi, Ii;
+             const ei = ui.getResolvedSignature(Wi),
+               li = null !== (mi = null === ei || void 0 === ei ? void 0 : ei.getParameters()) && void 0 !== mi ? mi : [],
+               vi = new Set((null !== (Gi = null === ei || void 0 === ei || null === (Ii = ei.getDeclaration()) || void 0 === Ii ? void 0 : Ii.typeParameters) && void 0 !== Gi ? Gi : []).map((ii => ii.name.text)));
+             Wi.arguments.forEach(((ui, ei) => {
+               var mi;
+               const Gi = null === (mi = li[ei]) || void 0 === mi ? void 0 : mi.valueDeclaration,
+                 Ii = Gi && Ri().isParameter(Gi) ? Gi : void 0;
+ ... (51 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L965` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L824) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L965)

```diff
-   65208: (VV, GV, FV) => {
+   54944: (ii, ui, Ui) => {
```

#### 60. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L968` → after: `L834-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L834-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L834-L842) · [Before (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L968)

```diff
-       d: () => KV
+       d: () => Si,
+       h: () => ki,
+       i: () => Ki,
+       m: () => Hi,
+       p: () => qi,
+       s: () => Ni,
+       u: () => Ii,
+       y: () => gi,
+       z: () => vi
```

#### 61. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L970-L979` → after: `L844-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L844-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L844-L848) · [Before (L970-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L970-L979)

```diff
-     var kV = FV(9799),
-       iV = FV(9853),
-       lV = FV(9855);
-     const fV = iV.o.map((VV => {
-       let {
-         dx: GV,
-         dz: FV
-       } = VV;
-       return [GV, 0, FV]
-     }));
+     var ei = Ui(54839),
+       Ri = Ui.n(ei),
+       Wi = Ui(54949),
+       mi = Ui(54958),
+       li = Ui(54961);
```

#### 62. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L981-L983` → after: `L850-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L850-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L850-L855) · [Before (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L981-L983)

```diff
-     function KV(VV) {
-       const GV = kV.l[VV];
-       return !!GV && VV !== kV.c && !GV.model && !GV.gM && !1 !== GV.solid && !GV.fW
+     function Gi(ii, ui) {
+       const Ui = [],
+         ei = Wi => {
+           Ri().isCallExpression(Wi) && Wi.expression.getText(ii) === ui && Ui.push(Wi), Ri().forEachChild(Wi, ei)
+         };
+       return ei(ii), Ui
```

#### 63. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L985-L987` → after: `L857-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L857-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L857-L893) · [Before (L985-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L985-L987)

```diff
-     class yV {
-       constructor(VV) {
-         this.model = VV, this.reshapeOffsets = [...fV, [0, -1, 0]]
+ 
+     function Ii(ii, ui, Ui) {
+       const ei = Ri().isStringLiteral(ii) ? ii.getText(Ui)[0] : "";
+       return {
+         from: ii.getStart(Ui),
+         to: ii.getEnd(),
+         text: `${ei}${ui}${ei}`
+       }
+     }
+ 
+     function vi(ii, ui, Ui, ei) {
+       const Wi = (0, mi.g)(ii).file,
+         li = [],
+         vi = (ii, ui) => {
+           if (Ri().isPropertyAssignment(ii) || Ri().isShorthandPropertyAssignment(ii)) {
+             const {
+ ... (21 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L989-L991` → after: `L895-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L895-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L895-L1075) · [Before (L989-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L989-L991)

```diff
-       handles(VV) {
-         const GV = kV.l[VV];
-         return (null === GV || void 0 === GV ? void 0 : GV.model) === this.model && void 0 !== GV.attachedTop
+       const Pi = Si.flatMap((ii => {
+         const ui = ii.arguments.find((ii => Ri().isStringLiteral(ii) && ii.text === Ui));
+         return ui ? [Ii(ui, ei, Wi)] : []
+       }));
+       return (0, mi.b)(ii, Pi)
+     }
+ 
+     function Si(ii, ui, Ui) {
+       const ei = (0, mi.g)(ii).file,
+         Wi = Gi(ei, ui).flatMap((ii => {
+           const ui = ii.arguments,
+             Wi = ui.at(-1);
+           return ui.length !== Ui || (null === Wi || void 0 === Wi ? void 0 : Wi.kind) !== Ri().SyntaxKind.NullKeyword ? [] : [{
+             from: Ui > 1 ? ui[Ui - 2].getEnd() : Wi.getStart(ei),
+             to: Wi.getEnd(),
+             text: ""
+ ... (165 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L993-L994` → after: `L1077-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1077-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1077-L1096) · [Before (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L993-L994)

```diff
-       affects(VV) {
-         return this.handles(VV) || KV(VV) || (0, lV.o)(kV.l[VV])
+     }
+ 
+     function Hi(ii) {
+       const {
+         parent: ui
+       } = ii;
+       return (Ri().isPropertyAccessExpression(ui) || Ri().isPropertyAssignment(ui) || Ri().isMethodDeclaration(ui) || Ri().isPropertyDeclaration(ui) || Ri().isGetAccessorDeclaration(ui) || Ri().isSetAccessorDeclaration(ui)) && ui.name === ii || Ri().isBindingElement(ui) && ui.pro … [truncated]
+     }
+ 
+     function Ei(ii, ui, Ui, ei) {
+       let Wi, mi;
+       for (let Xi = ii; !Wi; Xi = Xi.parent) {
+         if (Ri().isFunctionLike(Xi) || Ri().isSourceFile(Xi)) return;
+         const ui = Ri().isForStatement(Xi) || Ri().isForInStatement(Xi) || Ri().isForOfStatement(Xi) ? Xi.initializer : void 0;
+         if (void 0 !== ui && Ri().isVariableDeclarationList(ui) && ui.declarations.some((ui => ni(ui.name, ii.text))) || Ri().isCatchClause(Xi) && void 0 !== Xi.variableDeclaration && ni(Xi.variableDeclaration.name, ii.text)) return;
+         if (Ri().isBlock(Xi) || Ri().isCaseClause(Xi) || Ri().isDefaultClause(Xi)) {
+ ... (4 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L996-L1008` → after: `L1098-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1098-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1098-L1133) · [Before (L996-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L996-L1008)

```diff
-       shape(VV, GV, FV, fV, yV) {
-         let IV = this.handles(VV(GV, FV + 1, fV)) ? iV.j : 0;
-         return iV.o.forEach(((yV, dV) => {
-           let {
-             dx: XV,
-             dz: MV
-           } = yV;
-           const LV = VV(GV + XV, FV, fV + MV);
-           (this.handles(LV) || KV(LV) || function(VV, GV) {
-             const FV = kV.l[VV];
-             return (0, lV.o)(FV) && (0, lV.i)(FV.meta.rot) === (0 !== iV.o[GV].dx)
-           }(LV, dV)) && (IV |= 1 << dV)
-         })), (0, kV.n)((0, iV.k)(kV.l[yV].meta.rootName, IV))
+       const li = mi;
+       if (!Wi || !li) return;
+       const Gi = li.initializer;
+       if (!(Ri().isVariableDeclarationList(li.parent) && 0 !== (li.parent.flags & Ri().NodeFlags.Const)) || li.type || !Gi || !Ri().isArrayLiteralExpression(Gi) || 1 !== Gi.elements.length) return;
+       const Ii = Gi.elements[0];
+       if (!Ri().isIdentifier(Ii)) return;
+       const vi = Vi(Wi.statements, Ii.text),
+         Si = "other" === vi ? void 0 : vi,
+         Pi = null === Si || void 0 === Si ? void 0 : Si.initializer;
+       if (!Si || 0 === (Si.parent.flags & Ri().NodeFlags.BlockScoped) || Si.end > li.getStart(ui) || !Pi || !Ri().isArrayLiteralExpression(Pi) || 0 !== Pi.elements.length && !Xi(Pi)) return;
+       let Di = !0;
+       const Zi = Wi => {
+         Ri().isIdentifier(Wi) && !Hi(Wi) && (Wi.text !== ii.text || Wi === li.name || (ii => {
+           const Wi = ii.parent;
+           return Ri().isCallExpression(Wi) && Wi.arguments[ei] === ii && Wi.expression.getText(ui) === Ui
+         })(Wi) || (Di = !1), Wi.text !== Ii.text || Wi === Si.name || Wi === Ii || (ii => {
+ ... (20 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1012` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1197) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L1012)

```diff
-   7934: (VV, GV, FV) => {
+   54983: (ii, ui, Ui) => {
```

#### 68. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1014-L1015` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1199) · [Before (L1014-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L1014-L1015)

```diff
-       c: () => iV,
-       d: () => kV,
+       b: () => Ei,
```

#### 69. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1017-L1018` → after: `L1201-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1201-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1201-L1205) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L1017-L1018)

```diff
-       g: () => yV,
-       i: () => fV
+       f: () => ci,
+       h: () => ji,
+       k: () => Hi,
+       o: () => fi,
+       s: () => Ni
```

#### 70. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1020-L1159` → after: `L1207-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1207-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1207-L1218) · [Before (L1020-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L1020-L1159)

```diff
-     const kV = ["sine", "triangle", "square", "sawtooth"],
-       iV = 55,
-       lV = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     var ei = Ui(54825),
+       Ri = Ui(54839),
+       Wi = Ui.n(Ri),
+       mi = Ui(159),
+       li = Ui(8074),
+       Gi = Ui(54812),
+       Ii = Ui(54818),
+       vi = Ui(54814),
+       Si = Ui(54949),
+       Pi = Ui(42583),
+       Di = Ui(54988),
+       Zi = Ui(54961);
```

#### 71. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1162` → after: `L1221-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1221-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1221-L1277) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L1162)

```diff
-       return "string" !== typeof VV ? VV : Object.hasOwn(lV, VV) ? lV[VV] : null
+       return ii ? "/worldCodeAiCheck.ts" : "/worldCodeAiCheck.js"
+     }
+     const Qi = new Set([2345, 2559, 2353, 2554, 2322, 2820]),
+       zi = 7027,
+       Yi = new Set([2304, 2552]),
+       di = new Set(["Date", "isNaN", "isFinite", "parseInt", "parseFloat"]),
+       si = {};
+ 
+     function Oi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       const ui = ii ? "codeBlock" : arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "worldCodeTs" : "worldCode";
+       let Ui = si[ui];
+       if (!Ui) {
+         const Ri = Xi("worldCodeTs" === ui),
+           mi = new Map(ii ? [
+             [Ri, "\n"],
+ ... (41 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1166` → after: `L1281-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1281-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1281-L1285) · [Before (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L1166)

```diff
-       return Math.min(FV, Math.max(GV, VV))
+       let ei;
+       const Ri = mi => {
+         ui < mi.getStart(ii) || Ui > mi.getEnd() || (ei = mi, Wi().forEachChild(mi, Ri))
+       };
+       return Ri(ii), ei
```

#### 73. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1170-L1190` → after: `L1289-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1289-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1289-L1309) · [Before (L1170-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/128.js#L1170-L1190)

```diff
-       const GV = KV(VV.durationMs, 10, 500),
-         FV = KV(VV.attackMs, 0, GV),
-         {
-           intonation: iV
-         } = VV;
-       return {
-         waveform: kV.includes(VV.waveform) ? VV.waveform : "sine",
-         pitchHz: KV(VV.pitchHz, 20, 4e3),
-         glideSemitones: KV(VV.glideSemitones, -24, 24),
-         durationMs: GV,
-         attackMs: FV,
-         releaseMs: KV(VV.releaseMs, 0, GV - FV),
-         lowpassHz: null === VV.lowpassHz ? null : KV(VV.lowpassHz, 20, 2e4),
-         volume: KV(VV.volume, 0, 2),
-         intonation: {
-           variationSemitones: KV(iV.variationSemitones, 0, 6),
- ... (5 more removed lines; see GitHub link above)
+       return ii.toLowerCase().replace(/[^a-z0-9]/g, "")
+     }
+ 
+     function ri(ii, ui) {
+       const Ui = gi(ii);
+       if (!Ui) return;
+       const ei = ui.find((ii => gi(ii) === Ui));
+       if (ei) return `"${ei}"`;
+       const Ri = ui.filter((ii => {
+         const ui = gi(ii);
+         return ui.includes(Ui) || Ui.includes(ui)
+       })).sort(((ii, ui) => ii.length - ui.length));
+       if (Ri.length > 0) return Ri.slice(0, 2).map((ii => `"${ii}"`)).join(" or ");
+       const Wi = new Set(ii.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
+       let mi;
+       for (const li of ui) {
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L4-L293) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   7941: (VV, GV, FV) => {
+   13617: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => si
+     });
+     var ei = Ui(1557),
+       Ri = Ui(1313),
+       Wi = Ui(1320),
+       mi = Ui.n(Wi),
+       li = Ui(80),
+       Gi = Ui(1996),
+       Ii = Ui(5259),
+       vi = Ui(1470),
+       Si = Ui(4056),
+       Pi = Ui(1956),
+       Di = Ui(5191),
+       Zi = Ui(4933),
+ ... (274 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L6-L13` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L295) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L6-L13)

```diff
-       Howl: () => iV.Howl,
-       Howler: () => iV.Howler,
-       howlerOutput: () => yV,
-       howlerResumed: () => qV,
-       musicOutput: () => oV,
-       readyAudioContext: () => TV,
-       resumeHowler: () => tV,
-       whenAudioOutput: () => eV
+       default: () => kU
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L15-L19` → after: `L297-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L297-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L297-L677) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L15-L19)

```diff
-     var kV, iV = FV(7950),
-       lV = FV(1194),
-       fV = FV(7243);
-     const KV = iV.Howler,
-       yV = KV;
+     var ei = Ui(1557),
+       Ri = Ui(476),
+       Wi = Ui(5526),
+       mi = Ui(5444),
+       li = Ui(5547),
+       Gi = Ui(6831),
+       Ii = Ui(1470),
+       vi = Ui(45),
+       Si = Ui(2365),
+       Pi = Ui(1815),
+       Di = Ui(1939),
+       Zi = Ui(1320),
+       Xi = Ui.n(Zi),
+       Qi = Ui(2304),
+       zi = Ui(80),
+       Yi = Ui(96),
+ ... (365 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L22-L26` → after: `L680-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L680-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L680-L754) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L22-L26)

```diff
-       var VV, GV;
-       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
-       const FV = navigator.audioSession;
-       let kV;
-       "auto" === (null === FV || void 0 === FV ? void 0 : FV.type) && (FV.type = "ambient");
+       const {
+         t: ii
+       } = (0, Ii.H)();
+       return (0, yi.jsxs)(yi.Fragment, {
+         children: [(0, yi.jsx)(tu.c, {
+           children: ii("homePage:rankGuide")
+         }), (0, yi.jsx)("div", {
+           className: "RankGuideScroller",
+           children: (0, yi.jsxs)("table", {
+             className: "RankGuide",
+             children: [(0, yi.jsx)("thead", {
+               children: (0, yi.jsxs)("tr", {
+                 children: [(0, yi.jsx)("th", {
+                   scope: "col",
+                   children: ii("homePage:rankGuideRank")
+                 }), (0, yi.jsx)("th", {
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L28-L29` → after: `L756-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L756-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L756-L850) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L28-L29)

```diff
-         kV = new AudioContext({
-           sampleRate: 44100
+         localStorage.setItem(ku(ii), String(ui))
+       } catch {}
+     }
+ 
+     function nu(ii) {
+       var ui;
+       let {
+         standing: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Ii.H)(), Ri = ru.find((ii => {
+         let {
+           name: ui
+         } = ii;
+         return ui === Ui.tierName
+ ... (79 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L34-L35` → after: `L853-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L853-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L853-L1055) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L34-L35)

```diff
-       const iV = kV.createGain();
-       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
+       return 0 === Si.length ? null : (0, yi.jsxs)("button", {
+         ref: Pi,
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: (0, Bi.d)(gu),
+         children: [(0, yi.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: Ui("homePage:rankGuide")
+         }), Si.map((ii => (0, yi.jsx)(nu, {
+           standing: ii
+         }, ii.inputClass)))]
+       })
+     }
+     var Hu = Ui(1956),
+       Eu = Ui(121),
+ ... (187 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L37-L40` → after: `L1057-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1057-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1057-L1068) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L37-L40)

```diff
-     KV._mobileUnloaded = !0;
-     const dV = KV.volume.bind(iV.Howler);
-     KV.volume = function() {
-       return IV(), dV(...arguments)
+     var PU = Ui(7350),
+       DU = Ui(7375),
+       ZU = Ui(7327),
+       XU = Ui(2168),
+       QU = Ui(7513),
+       zU = Ui(3111),
+       YU = Ui(1272),
+       dU = Ui(2199);
+     var sU = Ui(13436);
+     var OU = Ui(147);
+     const tU = {
+       skyblock: [Ui(13656).b]
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L42-L47` → after: `L1070-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1070-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1070-L1086) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L42-L47)

```diff
-     const XV = KV.mute.bind(iV.Howler);
-     KV.mute = VV => (IV(), XV(VV));
-     const MV = iV.Howl.prototype,
-       LV = MV.init;
-     MV.init = function(VV) {
-       return IV(), LV.call(this, VV)
+     var TU = Ui(458);
+     const qU = {
+       listedVariations: null,
+       backgroundImage: mi.l,
+       badges: [],
+       category: null,
+       title: null,
+       variationTitle: null,
+       description: null,
+       ownerSocialPreviewWithoutLocation: null,
+       ccu: null,
+       favourites: null,
+       isFavourite: null,
+       useRejoinLastLobbyButton: null,
+       showWorldsInsteadOfCustomLobbies: null,
+       canCreateCustomLobbies: null,
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L49-L50` → after: `L1088-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1088-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1088-L1108) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L49-L50)

```diff
-     let jV = [];
-     const RV = KV._setup;
+ 
+     function hU(ii, ui) {
+       const Ui = iU.j[ii.schematicId];
+       return {
+         listedVariations: [],
+         backgroundImage: (0, mi.c)(ii, "large"),
+         badges: (0, Si.filterBadges)(null === Ui || void 0 === Ui ? void 0 : Ui.badges),
+         category: ii.gameCategory,
+         title: void 0 !== (null === Ui || void 0 === Ui ? void 0 : Ui.title) ? ui(Ui.title) : ii.name,
+         variationTitle: null,
+         description: void 0 !== (null === Ui || void 0 === Ui ? void 0 : Ui.description) ? ui(Ui.description) : ii.description,
+         ownerSocialPreviewWithoutLocation: "owner" in ii ? ii.owner : null,
+         ccu: ii.ccu,
+         favourites: ii.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in ii ? ii.persistWorld : null,
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L53` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1111-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1111-L1118) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L53)

```diff
-       KV.ctx && KV.masterGain ? VV() : jV.push(VV)
+       var ui, Ui, ei;
+       return null !== (ui = null !== (Ui = (0, OU.n)() ? function(ii) {
+         for (const [ui, Ui] of Object.entries(tU)) {
+           const ei = [ui, ...Ui.map((ii => (0, Ai.Hb)(ui, ii)))];
+           if (ei.includes(ii)) return ei
+         }
+         return null
+       }(ii) : null) && void 0 !== Ui ? Ui : null === (ei = iU.d[ii]) || void 0 === ei ? void 0 : ei.listedVariations) && void 0 !== ui ? ui : null
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L57-L67` → after: `L1123-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1123-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1123-L1130) · [Before (L57-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L57-L67)

```diff
-       for (; KV._html5AudioPool.length < KV.html5PoolSize;) {
-         const VV = new Audio;
-         VV._unlocked = !0, KV._releaseHtml5Audio(VV)
-       }
-       for (const GV of KV._howls)
-         if (!GV._webAudio)
-           for (const FV of GV._getSoundIds()) {
-             var VV;
-             const kV = null === (VV = GV._soundById(FV)) || void 0 === VV ? void 0 : VV._node;
-             kV && !kV._unlocked && (kV._unlocked = !0, kV.load())
-           }
+       const {
+         gameNameWithVariation: ii
+       } = (0, Ku.C)();
+       if ((0, zi.useEffect)(XU.p, []), ii && (0, Au.t)(ii)) return (0, yi.jsx)(jU, {
+         urlId: ii
+       }, ii);
+       const ui = ii && (0, Mu.j)(ii) ? ii : "firstParty";
+       return (0, yi.jsx)(VU, {}, ui)
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L69-L76` → after: `L1132-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1132-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1132-L1163) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L69-L76)

```diff
-     KV._setup = function() {
-       if (null === RV || void 0 === RV || RV.call(this), KV.ctx && KV.masterGain && jV.length > 0) {
-         const GV = jV;
-         jV = [];
-         for (const FV of GV) try {
-           FV()
-         } catch (VV) {
-           console.error("Audio output waiter failed", VV)
+ 
+     function jU(ii) {
+       let {
+         urlId: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, Ii.H)(), {
+         userContext: ei,
+         isUserContextUpdating: Ri
+       } = (0, ti.d)(), Wi = (0, zi.useMemo)((() => (0, yu.g)(ui)), [ui]);
+       (0, zi.useMemo)((() => {
+         if (null === Wi) return;
+         const ii = wi.userContextManager.peekCurrentUserContext();
+         (null !== ii ? fu.d.getGame(ii, Wi.schematicId) : wi.userContextManager.getCurrentUserContext().then((ii => fu.d.getGame(ii, Wi.schematicId)))).catch((ii => {
+           null === (0, fu.j)(ii) && console.error(`Failed to get the custom game ${Wi.schematicId}`, ii), (0, yu.f)(ui)
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L78-L94` → after: `L1165-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1165-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1165-L1209) · [Before (L78-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L78-L94)

```diff
-       }
-     }, (0, fV.l)() && (KV._unlockAudio = () => {
-       const VV = KV.ctx;
-       if (KV._audioUnlocked || !VV) return;
-       KV.autoUnlock = !1;
-       const GV = VV.createBuffer(1, 1, 22050);
-       KV._scratchBuffer = GV;
-       const FV = new AbortController;
-       let kV = "afterPaint";
-       const iV = () => {
-           var kV;
-           if (KV._audioUnlocked) return;
-           null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
-           const iV = VV.createBufferSource();
-           iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
-             iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
- ... (1 more removed lines; see GitHub link above)
+       }), [ui, Wi, Ri, ei, Ui]);
+       const vi = null !== Wi && void 0 !== Wi ? Wi : (null === mi || void 0 === mi ? void 0 : mi.urlId) === ui ? mi.game : null;
+       return null === vi ? (0, yi.jsx)(Hu.e, {}) : Gi ? (0, yi.jsx)(VU, {
+         gameNameWithVariation: (0, Mu.A)(vi.schematicId),
+         knownCustomGame: vi
+       }, vi.schematicId) : null
+     }
+ 
+     function nU(ii, ui) {
+       (0, cu.navigateToHomePage)(), (0, sU.g)(ii, ui)
+     }
+ 
+     function VU(ii) {
+       var ui, Ui, li, Zi, Vi, Hi, Ei, fi;
+       let {
+         gameNameWithVariation: Ni,
+ ... (29 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L96-L105` → after: `L1211-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1211-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1211-L1284) · [Before (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L96-L105)

```diff
-         },
-         yV = () => {
-           gV(), iV()
-         },
-         IV = GV => {
-           if (gV(), "inTap" === kV) {
-             if ("running" === VV.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), iV()
-           } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
-             kV = "inTap", iV()
+         }), [Bi]);
+       (0, zi.useEffect)((() => {
+         const ii = Bi.gameNameWithVariation;
+         Ci.gameNameWithVariation !== ii && ii !== (0, Ai.Lb)(ii) && bi((0, ni.z)(Ci.gameNameWithVariation), {
+           replace: !0
+         })
+       }), [Ci.gameNameWithVariation, Bi.gameNameWithVariation, bi]);
+       const iu = (0, zU.k)({
+         kind: "play",
+         gameNameWithVariation: Ci.gameNameWithVariation,
+         lobbyName: null
+       });
+       var uu;
+       uu = Bi.gameNameWithVariation, (0, zi.useEffect)((() => {
+         if (!YU.f.has(uu)) return dU.b.setViewingGame(uu), () => {
+           dU.b.setViewingGame(null)
+ ... (58 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L107-L110` → after: `L1286-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1286-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1286-L1428) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L107-L110)

```diff
-         };
-       for (const lV of ["touchstart", "touchend"]) document.addEventListener(lV, yV, {
-         capture: !0,
-         signal: FV.signal
+         }))
+       }), [oi]);
+       (0, zi.useEffect)((() => {
+         null === pu.c.get("gameEntrySource") && (0, pu.h)("gameInformationPageDirect")
+       }), []);
+       const Hu = (0, zi.useRef)(null);
+       (0, zi.useEffect)((() => {
+         const ii = ii => {
+             Hu.current = ii.target instanceof Element ? ii.target.closest("a, button") : null
+           },
+           ui = ii => {
+             "Tab" === ii.key && (Hu.current = null)
+           };
+         return document.addEventListener("pointerdown", ii, !0), document.addEventListener("keydown", ui, !0), () => {
+           document.removeEventListener("pointerdown", ii, !0), document.removeEventListener("keydown", ui, !0)
+         }
+ ... (127 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L112-L114` → after: `L1430-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1430-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1430-L1828) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L112-L114)

```diff
-       for (const lV of fV.e) document.addEventListener(lV, IV, {
-         capture: !0,
-         signal: FV.signal
+       return (0, yi.jsx)(yi.Fragment, {
+         children: (0, yi.jsxs)("article", {
+           className: Xi()("GameInformation", {
+             GameInformationFadeIn: Qu,
+             GameInformationReleaseCountdown: "releaseCountdown" === (null === (Zi = Xu.countdownInformation) || void 0 === Zi ? void 0 : Zi.type)
+           }),
+           children: [jU && (0, yi.jsx)(Oi.b, {
+             meta: jU
+           }), (0, yi.jsxs)("div", {
+             className: "GameInformationInner",
+             children: [(0, yi.jsxs)("div", {
+               className: "GameInformationTop",
+               children: [(0, yi.jsxs)("div", {
+                 className: "GameInformationTopBackgroundContainer",
+                 children: [(0, yi.jsx)("div", {
+                   className: "GameInformationTopBackgroundColor"
+ ... (383 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L116-L118` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1830) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L116-L118)

```diff
-     });
-     let YV = 0;
-     const wV = null === (kV = KV._autoSuspend) || void 0 === kV ? void 0 : kV.bind(iV.Howler);
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L120-L131` → after: `L1832-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1832-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1832-L1854) · [Before (L120-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L120-L131)

```diff
-     function oV() {
-       TV();
-       const {
-         ctx: VV,
-         masterGain: GV
-       } = KV;
-       return VV && GV ? {
-         ctx: VV,
-         destination: GV,
-         holdAwake: VV => {
-           var GV, FV;
-           (YV += VV ? 1 : -1, VV) ? null === (GV = KV._autoResume) || void 0 === GV || GV.call(KV): null === (FV = KV._autoSuspend) || void 0 === FV || FV.call(KV)
+     function HU(ii) {
+       let {
+         variation: ui,
+         isSelected: Ui,
+         children: Ri
+       } = ii;
+       const Ii = iU.d[ui],
+         Si = (0, mi.g)(ui, (0, mi.h)(Ii)),
+         Pi = (0, Wi.f)(Si),
+         Di = (0, li.d)([(0, mi.f)(ui, (0, mi.b)(Ii))]);
+       return (0, yi.jsxs)(ei.e, {
+         as: cu.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, ni.z)(ui),
+         replace: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L133-L144` → after: `L1856-L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1856-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1856-L1892) · [Before (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L133-L144)

```diff
-         sleep: () => {
-           var GV;
-           if (YV > 0 || "suspending" === KV.state || "running" !== VV.state) return;
-           OV(), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV);
-           const FV = KV._suspendTimer;
-           if (null === FV || void 0 === FV) return;
-           clearTimeout(FV), KV._suspendTimer = null, KV.state = "suspending";
-           const kV = () => {
-             var VV, GV;
-             (KV.state = "suspended", KV._resumeAfterSuspend) && (delete KV._resumeAfterSuspend, null === (VV = KV._autoResume) || void 0 === VV || VV.call(KV), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV))
-           };
-           VV.suspend().then(kV, kV)
+         onMouseEnter: Di.start,
+         onMouseLeave: Di.cancel,
+         onFocus: Di.start,
+         onBlur: Di.cancel,
+         style: null !== Pi.src ? {
+           "--variation-art": `url(${Pi.src})`
+         } : void 0,
+         children: [(0, yi.jsx)(Gi.d, {
+           image: Pi
+         }), Ri]
+       })
+     }
+   },
+   10417: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Gi,
+ ... (21 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L146-L147` → after: `L1894-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1894-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1894-L1900) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L146-L147)

```diff
-         wake: tV
-       } : null
+         mi = (0, ei.e)(ii);
+       if (Wi(mi)) return ii;
+       for (let li = 5; li < 100; li += 5) {
+         const ii = (0, ei.e)((0, ei.f)(mi.map((ii => ii + (255 - ii) * li / 100))));
+         if (Wi(ii)) return (0, ei.f)(ii)
+       }
+       return "#ffffff"
```

#### 21. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L150-L151` → after: `L1903-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1903-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1903-L1908) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L150-L151)

```diff
-     function OV() {
-       KV._suspendTimer && (clearTimeout(KV._suspendTimer), KV._suspendTimer = null)
+     function Si(ii) {
+       const [ui, Ui, ei] = ii.map((ii => {
+         const ui = ii / 255;
+         return ui <= .03928 ? ui / 12.92 : ((ui + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * ui + .7152 * Ui + .0722 * ei
```

#### 22. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L155-L158` → after: `L2098-L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2098-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2098-L2155) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L155-L158)

```diff
-       const VV = KV.ctx;
-       if (VV && "running" !== VV.state) {
-         if ("suspending" === KV.state) return KV._resumeAfterSuspend = !0, void VV.resume().catch((() => {}));
-         OV(), VV.resume().then(AV, (() => {}))
+       const {
+         t: ii,
+         selectedLanguage: ui
+       } = (0, Ri.H)();
+       return {
+         statusText: ui => ii(Wi[ui]),
+         rowText: Ui => {
+           const Wi = (ii, Ui) => (0, ei.W)((0, Ri.s)(ui.code, ii), 0, Ui),
+             mi = (ui, Ui) => null === Ui ? ui : ii("studio:approvalWithMinDays", {
+               value: ui,
+               days: Ui
+             });
+           switch (Ui.kind) {
+             case "ownerAccountAge": {
+               const ui = Ui.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+ ... (42 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L163` → after: `L2223-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2223-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2223-L2287) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L163)

```diff
-       "suspending" !== KV.state ? AV() : KV._resumeAfterSuspend = !0
+       return (0, Wi.t)(Gi.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function di(ii, ui, Ui, ei, Ri) {
+       !0 === await Si.NotificationProvider.showPromptPopup({
+         icon: ui,
+         title: Ui,
+         confirmText: ei,
+         cancelText: ii("general:cancel")
+       }).getResult() && (0, Zi.navigatePreserveSearch)((0, Xi.w)((0, mi.b)(Ri), "manage"))
+     }
+     async function si(ii) {
+       try {
+         return await vi.d.getGame(await Pi.userContextManager.getCurrentUserContext(), ii, !0)
+       } catch (ui) {
+         return (0, vi.f)(ui) || console.error(`Failed to get game ${ii}`, ui), null
+       }
+ ... (49 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L168-L170` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2297) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L168-L170)

```diff
-       KV.state = "running";
-       for (const GV of KV._howls) GV._emit("resume");
-       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
+       return null !== (ui = Object.keys(Ri.c).find((ui => Ri.c[ui] === ii))) && void 0 !== ui ? ui : null
```

#### 25. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L174-L175` → after: `L2318-L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2318-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2318-L2320) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L174-L175)

```diff
-       var VV;
-       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
+       return ei ??= Promise.all([Ui.e(307), Ui.e(1)]).then((() => Ui(44436))).then((ii => (Ri = ii, ii)), (ii => {
+         throw ei = null, ii
+       })), ei
```

#### 26. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L177-L179` → after: `L2322-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2322-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2322-L2353) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/129.js#L177-L179)

```diff
-     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
-       console.error("Button click sound failed to load", VV)
-     }))
+   },
+   13656: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri,
+       e: () => ei
+     });
+     const ei = "skyblockSkills",
+       Ri = "skills_test_gym"
+   },
+   13626: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
+   },
+   13635: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJg … [truncated]
+   },
+   13641: ii => {
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [129, 130, 259];
+ export const ids = [130];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L13` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L4-L10) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/130.js#L4-L13)

```diff
-   7941: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       Howl: () => iV.Howl,
-       Howler: () => iV.Howler,
-       howlerOutput: () => yV,
-       howlerResumed: () => qV,
-       musicOutput: () => oV,
-       readyAudioContext: () => TV,
-       resumeHowler: () => tV,
-       whenAudioOutput: () => eV
+   10403: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Xi,
+       c: () => Qi,
+       f: () => di,
+       g: () => Zi,
+       h: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L15-L19` → after: `L12-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L12-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L12-L584) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/130.js#L15-L19)

```diff
-     var kV, iV = FV(7950),
-       lV = FV(1194),
-       fV = FV(7243);
-     const KV = iV.Howler,
-       yV = KV;
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1470),
+       mi = Ui(2659),
+       li = Ui(1845),
+       Gi = Ui(4460),
+       Ii = Ui(2579),
+       vi = Ui(10405),
+       Si = Ui(10410),
+       Pi = Ui(10417),
+       Di = Ui(1366);
+ 
+     function Zi(ii) {
+       var ui;
+       let {
+         report: Ui,
+ ... (557 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L22-L76` → after: `L587-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L587-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L587-L706) · [Before (L22-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/130.js#L22-L76)

```diff
-       var VV, GV;
-       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
-       const FV = navigator.audioSession;
-       let kV;
-       "auto" === (null === FV || void 0 === FV ? void 0 : FV.type) && (FV.type = "ambient");
-       try {
-         kV = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const iV = kV.createGain();
-       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
-     }
-     KV._mobileUnloaded = !0;
- ... (39 more removed lines; see GitHub link above)
+       return Ri
+     }
+   },
+   10435: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => mi,
+       d: () => Ii,
+       h: () => vi,
+       j: () => Gi
+     });
+     var ei = Ui(31);
+     const Ri = 1500,
+       Wi = 1e3,
+       mi = {
+         recordingStarted: {
+           text: "Started recording",
+ ... (104 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L78-L166` → after: `L708-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L708-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L708-L719) · [Before (L78-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/130.js#L78-L166)

```diff
-       }
-     }, (0, fV.l)() && (KV._unlockAudio = () => {
-       const VV = KV.ctx;
-       if (KV._audioUnlocked || !VV) return;
-       KV.autoUnlock = !1;
-       const GV = VV.createBuffer(1, 1, 22050);
-       KV._scratchBuffer = GV;
-       const FV = new AbortController;
-       let kV = "afterPaint";
-       const iV = () => {
-           var kV;
-           if (KV._audioUnlocked) return;
-           null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
-           const iV = VV.createBufferSource();
-           iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
-             iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
- ... (73 more removed lines; see GitHub link above)
+       },
+       li = new Set(Object.values(mi).filter((ii => "Error" === ii.type)).map((ii => ii.text)));
+ 
+     function Gi(ii) {
+       return ii instanceof Error && li.has(ii.message) ? ii.message : void 0
+     }
+ 
+     function Ii(ii) {
+       ei.h.dS("hideBottomMessage", ii.text)
+     }
+ 
+     function vi(ii) {
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L168-L179` → after: `L721-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L721-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L721-L727) · [Before (L168-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/130.js#L168-L179)

```diff
-       KV.state = "running";
-       for (const GV of KV._howls) GV._emit("resume");
-       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
-     }
- 
-     function TV() {
-       var VV;
-       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
-     }
-     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
-       console.error("Button click sound failed to load", VV)
-     }))
+       const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
+       ei.h.dS("showBottomMessage", {
+         message: ii.text,
+         timeoutLength: Ui,
+         type: ii.type
+       })
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L181-L194` → after: `L729-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L729-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L729-L740) · [Before (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/130.js#L181-L194)

```diff
-   13498: (VV, GV, FV) => {
-     FV.r(GV);
-     var kV = FV(7941),
-       iV = FV(13505),
-       lV = FV(13507),
-       fV = FV(2343);
-     let KV = null;
-     (0, fV.c)((VV => {
-       KV ??= new kV.Howl({
-         src: [...(0, lV.v)("uiClick").src]
-       });
-       const GV = KV.play(iV.d);
-       (0, iV.f)(KV, .5 * VV, GV)
-     }))
+   8154: (ii, ui, Ui) => {
+     function ei(ii) {
+       return `#${[0,1,2].map((ui=>Math.round(Math.min(255,Math.max(0,ii[ui]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function Ri(ii) {
+       return [parseInt(ii.slice(1, 3), 16), parseInt(ii.slice(3, 5), 16), parseInt(ii.slice(5, 7), 16)]
+     }
+     Ui.d(ui, {
+       e: () => Ri,
+       f: () => ei
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [129, 131];
+ export const ids = [131];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L4-L383) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   38968: (VV, GV, FV) => {
+   10405: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Si,
+       c: () => Qi,
+       d: () => Pi,
+       h: () => li,
+       i: () => Ii,
+       j: () => vi,
+       m: () => Di,
+       o: () => zi,
+       r: () => Xi,
+       s: () => mi
+     });
+     var ei = Ui(171),
+       Ri = Ui(7465);
+     const Wi = 4;
+ ... (364 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L7` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L385) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/131.js#L6-L7)

```diff
-       countDecodesAs: () => XV,
-       decodedAudio: () => MV
+       default: () => Oi
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L237` → after: `L387-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L387-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L387-L405) · [Before (L9-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/131.js#L9-L237)

```diff
-     var kV = FV(5994),
-       iV = FV(7941);
-     const lV = iV.Howler,
-       fV = new Map;
-     let KV = 0;
-     const yV = {
-         song: 0,
-         sound: 0
-       },
-       IV = new WeakMap,
-       dV = new WeakSet;
- 
-     function XV(VV, GV) {
-       return IV.set(VV, GV), VV
-     }
- 
- ... (213 more removed lines; see GitHub link above)
+     Ui(10390);
+     var ei = Ui(80),
+       Ri = Ui(2020),
+       Wi = Ui(10486),
+       mi = Ui(2616),
+       li = Ui(1329),
+       Gi = Ui(1470),
+       Ii = Ui(1845),
+       vi = Ui(1956),
+       Si = Ui(2013),
+       Pi = Ui(1939),
+       Di = Ui(1397),
+       Zi = Ui(5203),
+       Xi = Ui(10504),
+       Qi = Ui(7832),
+       zi = Ui(10507),
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L241-L243` → after: `L409-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L409-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L409-L517) · [Before (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/131.js#L241-L243)

```diff
-       KV.state = "running";
-       for (const GV of KV._howls) GV._emit("resume");
-       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
+       const {
+         t: ui
+       } = (0, Gi.H)(), Ui = (0, Si.useNavigatePreserveSearch)(), Oi = (0, Ri.x)(), {
+         urlId: ti = ""
+       } = (0, Ri.C)(), {
+         userContext: Ti,
+         isUserContextUpdating: qi
+       } = (0, Di.d)(), [gi, ri] = (0, ei.useState)({
+         status: "loading"
+       }), [ki, ji] = (0, ei.useState)(0), ni = (0, Wi.q)().version, Vi = (0, ei.useRef)(null);
+       (0, ei.useEffect)((() => {
+         mi.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), li.h.close({
+           gameState: "landingPage"
+         })
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L248-L252` → after: `L707-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L707-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L707-L758) · [Before (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/131.js#L248-L252)

```diff
-       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
-     }
-     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
-       console.error("Button click sound failed to load", VV)
-     }))
+       const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
+       ei.h.dS("showBottomMessage", {
+         message: ii.text,
+         timeoutLength: Ui,
+         type: ii.type
+       })
+     }
+   },
+   8154: (ii, ui, Ui) => {
+     function ei(ii) {
+       return `#${[0,1,2].map((ui=>Math.round(Math.min(255,Math.max(0,ii[ui]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function Ri(ii) {
+       return [parseInt(ii.slice(1, 3), 16), parseInt(ii.slice(3, 5), 16), parseInt(ii.slice(5, 7), 16)]
+     }
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [129, 131, 132];
+ export const ids = [132];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L4-L7)

```diff
-   38968: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       countDecodesAs: () => XV,
-       decodedAudio: () => MV
+   8176: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => fi,
+       c: () => Ei
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L9-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L9-L28) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L9-L19)

```diff
-     var kV = FV(5994),
-       iV = FV(7941);
-     const lV = iV.Howler,
-       fV = new Map;
-     let KV = 0;
-     const yV = {
-         song: 0,
-         sound: 0
-       },
-       IV = new WeakMap,
-       dV = new WeakSet;
+     var ei = Ui(8182),
+       Ri = Ui(476);
+     const Wi = 120,
+       mi = 260,
+       li = 1.15,
+       Gi = 1.2,
+       Ii = 2,
+       vi = 1.08,
+       Si = .8,
+       Pi = .95,
+       Di = 8,
+       Zi = "[\"')\\]\u300d\u300f\uff09]*",
+       Xi = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Zi}$`),
+       Qi = new RegExp(`[?\uff1f]${Zi}$`),
+       zi = new RegExp(`[!\uff01]${Zi}$`),
+       Yi = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L21-L22` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L30-L33) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L21-L22)

```diff
-     function XV(VV, GV) {
-       return IV.set(VV, GV), VV
+     function Ti(ii) {
+       let ui = 2166136261;
+       for (let Ui = 0; Ui < ii.length; Ui++) ui ^= ii.charCodeAt(Ui), ui = Math.imul(ui, 16777619);
+       return (ui >>> 0) / 4294967295 * 2 - 1
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L25-L29` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L36-L46) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L25-L29)

```diff
-     function MV() {
-       return {
-         bytes: KV,
-         songsDecoded: yV.song,
-         soundsDecoded: yV.sound
+     function qi(ii) {
+       var ui;
+       if (si.test(ii)) return 1;
+       const Ui = ii.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         ei = Ui.replace(/[^0-9]/g, "");
+       if (ei.length > 0 && !/\p{L}/u.test(Ui)) return Math.min(ei.length, 4);
+       const Ri = null !== (ui = Ui.match(ti)) && void 0 !== ui ? ui : [];
+       if (0 === Ri.length) {
+         var Wi, mi;
+         const ii = null !== (Wi = null === (mi = Ui.match(/\p{L}/gu)) || void 0 === mi ? void 0 : mi.length) && void 0 !== Wi ? Wi : 0;
+         return 0 === ii ? 0 : Math.min(Math.max(1, Math.round(ii / 2.5)), Di)
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L34-L74` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L54) · [Before (L34-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L34-L74)

```diff
-       if (dV.has(VV)) return;
-       dV.add(VV);
-       const GV = 1 === VV.decodeAudioData.length,
-         FV = VV.decodeAudioData.bind(VV);
-       VV.decodeAudioData = (VV, kV, iV) => {
-         const dV = VV => {
-           const GV = lV._howls.filter((VV => "loaded" !== VV._state));
-           try {
-             null === kV || void 0 === kV || kV(VV)
-           } finally {
-             const FV = GV.find((VV => "loaded" === VV._state));
-             void 0 !== FV && "string" === typeof FV._src && function(VV, GV, FV) {
-               var kV;
-               KV += FV - (null !== (kV = fV.get(GV)) && void 0 !== kV ? kV : 0), fV.set(GV, FV);
-               const iV = IV.get(VV);
-               void 0 !== iV && yV[iV]++
- ... (25 more removed lines; see GitHub link above)
+       return ii.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L76-L84` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L56-L59) · [Before (L76-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L76-L84)

```diff
-   },
-   38994: (VV, GV, FV) => {
-     async function kV(VV) {
-       const GV = await fetch(VV, {
-         priority: "low"
-       });
-       if (!GV.ok) throw new Error(`Fetching ${VV} failed: HTTP ${GV.status}`);
-       const FV = GV.body.getReader();
-       for (; !(await FV.read()).done;);
+ 
+     function ri(ii) {
+       const ui = ii.replace(/[^\p{L}]/gu, "");
+       return ui.length >= 2 && ui === ui.toUpperCase() && ui !== ui.toLowerCase()
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L107-L118` → after: `L62-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L62-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L62-L154) · [Before (L107-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L107-L118)

```diff
-     function IV() {
-       var VV, GV;
-       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
-       const FV = navigator.audioSession;
-       let kV;
-       "auto" === (null === FV || void 0 === FV ? void 0 : FV.type) && (FV.type = "ambient");
-       try {
-         kV = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+     function ki(ii, ui) {
+       var Ui;
+       const Di = ui && (0, ei.m)(ui),
+         Zi = null !== (Ui = null === Di || void 0 === Di ? void 0 : Di.syllableMs) && void 0 !== Ui ? Ui : ei.e,
+         di = function(ii) {
+           const ui = [];
+           for (const ei of (0, Ri.Qc)(ii))
+             if ("string" === typeof ei)
+               for (const ii of ei.split(/(\s+)/)) {
+                 if ("" === ii) continue;
+                 if (/^\s+$/.test(ii)) {
+                   ui.push({
+                     kind: "space",
+                     text: ii
+                   });
+                   continue
+ ... (77 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L123-L136` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L157-L159) · [Before (L123-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L123-L136)

```diff
-     KV._mobileUnloaded = !0;
-     const dV = KV.volume.bind(iV.Howler);
-     KV.volume = function() {
-       return IV(), dV(...arguments)
-     };
-     const XV = KV.mute.bind(iV.Howler);
-     KV.mute = VV => (IV(), XV(VV));
-     const MV = iV.Howl.prototype,
-       LV = MV.init;
-     MV.init = function(VV) {
-       return IV(), LV.call(this, VV)
-     };
-     let jV = [];
-     const RV = KV._setup;
+     var ji = Ui(1470),
+       ni = Ui(1521),
+       Vi = Ui(2618);
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L139` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L162-L164) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L139)

```diff
-       KV.ctx && KV.masterGain ? VV() : jV.push(VV)
+       if ("string" === typeof ii) return ii;
+       const ui = ni.d.get().getCurrentLanguageCode();
+       return (0, ji.w)(ui, ii.translationKey, (0, ji.t)(ii.params, Vi.d.shown))
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L142-L153` → after: `L167-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L167-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L167-L173) · [Before (L142-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L142-L153)

```diff
-     function gV() {
-       for (; KV._html5AudioPool.length < KV.html5PoolSize;) {
-         const VV = new Audio;
-         VV._unlocked = !0, KV._releaseHtml5Audio(VV)
-       }
-       for (const GV of KV._howls)
-         if (!GV._webAudio)
-           for (const FV of GV._getSoundIds()) {
-             var VV;
-             const kV = null === (VV = GV._soundById(FV)) || void 0 === VV ? void 0 : VV._node;
-             kV && !kV._unlocked && (kV._unlocked = !0, kV.load())
-           }
+     function Ei(ii) {
+       const ui = void 0 === ii.voice ? null : (0, ei.n)(ii.voice),
+         Ui = ui && (0, ei.m)(ui);
+       return {
+         plan: ki(Hi(ii.line), Ui),
+         synth: Ui
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L155-L163` → after: `L175-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L175-L181) · [Before (L155-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L155-L163)

```diff
-     KV._setup = function() {
-       if (null === RV || void 0 === RV || RV.call(this), KV.ctx && KV.masterGain && jV.length > 0) {
-         const GV = jV;
-         jV = [];
-         for (const FV of GV) try {
-           FV()
-         } catch (VV) {
-           console.error("Audio output waiter failed", VV)
-         }
+ 
+     function fi(ii) {
+       const ui = [];
+       let Ui = [];
+       for (const [Ri, Wi] of ii.entries()) {
+         var ei;
+         "space" === Wi.kind && (" " !== Wi.text || "icon" !== (null === (ei = ii[Ri + 1]) || void 0 === ei ? void 0 : ei.kind)) ? (Ui.length > 0 && ui.push(Ui), ui.push([Wi]), Ui = []) : Ui.push(Wi)
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L165-L201` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L183-L188) · [Before (L165-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L165-L201)

```diff
-     }, (0, fV.l)() && (KV._unlockAudio = () => {
-       const VV = KV.ctx;
-       if (KV._audioUnlocked || !VV) return;
-       KV.autoUnlock = !1;
-       const GV = VV.createBuffer(1, 1, 22050);
-       KV._scratchBuffer = GV;
-       const FV = new AbortController;
-       let kV = "afterPaint";
-       const iV = () => {
-           var kV;
-           if (KV._audioUnlocked) return;
-           null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
-           const iV = VV.createBufferSource();
-           iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
-             iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
-             for (const VV of KV._howls) VV._emit("unlock")
- ... (21 more removed lines; see GitHub link above)
+       return Ui.length > 0 && ui.push(Ui), ui
+     }
+   },
+   65253: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => su
```

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L203-L204` → after: `L190-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L190-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L190-L230) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L203-L204)

```diff
-     let YV = 0;
-     const wV = null === (kV = KV._autoSuspend) || void 0 === kV ? void 0 : kV.bind(iV.Howler);
+     var ei = Ui(44148),
+       Ri = Ui(3983),
+       Wi = Ui(10096),
+       mi = Ui(10003);
+     const li = Wi.j.map((ii => {
+         const ui = (0, Wi.g)(ii.source, ii.reach).map((ii => mi.n[ii].id)),
+           Ui = "water" === ii.family;
+         return Object.freeze({
+           name: ii.kind,
+           family: ii.family,
+           reach: ii.reach,
+           stepTicks: Ui ? 5 : 10,
+           slopeDistance: Ui ? 4 : 2,
+           sourceId: mi.n[ii.source].id,
+           fallingId: mi.n[(0, Wi.f)(ii.source)].id,
+           flowingIds: Object.freeze(ui),
+ ... (25 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L206-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L232-L233) · [Before (L206-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L206-L233)

```diff
-     function oV() {
-       TV();
-       const {
-         ctx: VV,
-         masterGain: GV
-       } = KV;
-       return VV && GV ? {
-         ctx: VV,
-         destination: GV,
-         holdAwake: VV => {
-           var GV, FV;
-           (YV += VV ? 1 : -1, VV) ? null === (GV = KV._autoResume) || void 0 === GV || GV.call(KV): null === (FV = KV._autoSuspend) || void 0 === FV || FV.call(KV)
-         },
-         sleep: () => {
-           var GV;
-           if (YV > 0 || "suspending" === KV.state || "running" !== VV.state) return;
- ... (12 more removed lines; see GitHub link above)
+     function Si(ii, ui) {
+       return ui && "water" === ii ? 2 : 0
```

#### 16. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L237` → after: `L237-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L237-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L237-L249) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L237)

```diff
-       KV._suspendTimer && (clearTimeout(KV._suspendTimer), KV._suspendTimer = null)
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Di() + 1,
+         ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.e,
+         Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wi.c;
+       const ei = new Uint8Array(ii);
+       for (const Wi of li) {
+         const mi = ("water" === Wi.family ? 1 : 2) << 4,
+           li = ui && "water" === Wi.family ? 128 : 0,
+           Ii = mi | li | Si(Wi.family, ui);
+         for (const ui of [Wi.stillId, Wi.sourceId]) ui < ii && (ei[ui] = Ii);
+         for (const ui of [Wi.fallingId, ...Wi.flowingIds]) ui < ii && (ei[ui] = Ui ? mi | li | 64 | ("flowing" !== (Ri = Gi.get(ui)).state ? 0 : 2 + Math.round(12 * Ri.distance / Ri.kind.reach)) : Ii)
+       }
+       var Ri;
+       return ei
```

#### 17. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L241-L244` → after: `L253-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L253-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L253-L299) · [Before (L241-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L241-L244)

```diff
-       const VV = KV.ctx;
-       if (VV && "running" !== VV.state) {
-         if ("suspending" === KV.state) return KV._resumeAfterSuspend = !0, void VV.resume().catch((() => {}));
-         OV(), VV.resume().then(AV, (() => {}))
+       let ii = 0;
+       for (const ui of li) ii = Math.max(ii, ui.stillId, ui.sourceId, ui.fallingId, ...ui.flowingIds);
+       return ii
+     }
+     var Zi = Ui(65245),
+       Xi = Ui(45319);
+     class Qi {
+       constructor() {
+         this.bounds = new Int32Array(6 * Xi.f), this.next = new Float64Array(4 * Xi.f), this.sent = new Float64Array(4 * Xi.f), this.Qy = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       NS(ii, ui, Ui, ei, Ri) {
+         this.midX = ii + ei / 2, this.midY = ui + Ri / 2, this.midZ = Ui + ei / 2;
+         const Wi = this.bounds;
+         for (let mi = 0; mi < Wi.length; mi += 6) Wi[mi] = Wi[mi + 1] = Wi[mi + 2] = 2147483647, Wi[mi + 3] = Wi[mi + 4] = Wi[mi + 5] = -2147483648
+       }
+       add(ii, ui, Ui, ei) {
+ ... (31 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L248-L249` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L333-L334) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L248-L249)

```diff
-     function qV() {
-       "suspending" !== KV.state ? AV() : KV._resumeAfterSuspend = !0
+     function gi(ii) {
+       return Math.sqrt(2 * (ii / 4 - si) / 24)
```

#### 19. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L252-L256` → after: `L337-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L337-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L337-L339) · [Before (L252-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L252-L256)

```diff
-     function AV() {
-       var VV;
-       KV.state = "running";
-       for (const GV of KV._howls) GV._emit("resume");
-       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
+     function ri(ii) {
+       const ui = mi.n[ii];
+       return 0 !== ii && !ui.model && !ui.lP && !ui.transTex
```

#### 20. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L260-L285` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L355-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L355-L360) · [Before (L260-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L260-L285)

```diff
-       var VV;
-       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
-     }
-     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
-       console.error("Button click sound failed to load", VV)
-     }))
-   },
-   38976: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       let {
-         afterJoin: FV,
-         joining: kV,
-         idle: iV,
-         fetchFile: lV,
-         uG: fV = () => !1
-       } = GV;
- ... (10 more removed lines; see GitHub link above)
+       return {
+         xs: new Int32Array(Yi),
+         ys: new Int32Array(Yi),
+         zs: new Int32Array(Yi),
+         ceilings: new Uint16Array(Yi)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L299-L300` → after: `L363-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L363-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L363-L382) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L299-L300)

```diff
-       constructor(VV) {
-         this.maxMs = VV, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
+       constructor(ii, ui) {
+         this.lava = ii, this.fluidColumn = ui, this.hang = new Zi.e(Ti, 4, ni), this.land = new Zi.e(ji, 4, ni), this.falls = Array.from({
+           length: 33
+         }, ((ii, ui) => new Zi.e(function(ii) {
+           if (0 === ii) return qi;
+           const ui = gi(ii) + .05;
+           return {
+             ...qi,
+             life: [ui, ui],
+             hold: .9
+           }
+         }(ui), 4, ni))), this.live = Hi(), this.count = 0, this.next = Hi(), this.seen = 0, this.budget = 0, this.drips = Array.from({
+           length: 4
+         }, (() => ({
+           phase: Vi.Free,
+           timer: 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L302-L303` → after: `L384-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L384-L385) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L302-L303)

```diff
-       get settled() {
-         return "settled" === this.phase
+       get spotCount() {
+         return this.count
```

#### 23. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L305-L306` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L387-L388) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L305-L306)

```diff
-       entered() {
-         "out" === this.phase && this.start()
+       beginSweep() {
+         this.seen = 0
```

#### 24. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L308-L309` → after: `L390-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L390-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L390-L401) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L308-L309)

```diff
-       chunkArrived() {
-         "settling" === this.phase && (this.lastChunkAt = performance.now())
+       consider(ii, ui, Ui, ei) {
+         let Ri = Ui;
+         for (; Ri > Ui - 2 + 1 && this.lava[ii.getBlockId(ui, Ri - 1, ei)];) Ri--;
+         const Wi = Ri - 1,
+           mi = ii.getBlockId(ui, Wi, ei);
+         if (!(0, zi.h)(mi) || !this.dripsUnder(ii, ui, Wi, ei)) return;
+         this.seen++;
+         const li = this.seen <= Yi ? this.seen - 1 : Math.floor(Math.random() * this.seen);
+         if (li < Yi) {
+           const ii = this.next;
+           ii.xs[li] = ui, ii.ys[li] = Wi, ii.zs[li] = ei, ii.ceilings[li] = mi
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L311-L312` → after: `L403-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L403-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L403-L406) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L311-L312)

```diff
-       worldReset() {
-         "out" !== this.phase && this.start()
+       endSweep() {
+         this.count = Math.min(this.seen, Yi);
+         const ii = this.next;
+         this.next = this.live, this.live = ii
```

#### 26. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L314-L315` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L408-L409) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L314-L315)

```diff
-       left() {
-         return this.phase = "out", clearTimeout(this.timer), this.timer = void 0, this.waiters.splice(0)
+       update(ii, ui, Ui) {
+         this.active > 0 && this.step(ii, ui, Ui), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * ui, 1), this.budget >= 1 && this.active < 4 && this.start(ii, Ui) && this.budget--) : this.budget = 0
```

#### 27. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L317-L318` → after: `L411-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L411-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L411-L415) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L317-L318)

```diff
-       whenSettled(VV) {
-         this.entered(), "settled" === this.phase ? VV() : this.waiters.push(VV)
+       reset() {
+         this.count = 0, this.budget = 0;
+         for (const ii of this.drips) ii.phase = Vi.Free;
+         this.active = 0, this.hang.dispose(), this.land.dispose();
+         for (const ii of this.falls) ii.dispose()
```

#### 28. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L320-L321` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L417-L418) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L320-L321)

```diff
-       start() {
-         clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
+       dripsUnder(ii, ui, Ui, ei) {
+         return 0 === ii.getBlockId(ui, Ui - 1, ei) && ii.isBlockInLoadedChunk(ui, Ui - 1, ei)
```

#### 29. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L323-L333` → after: `L420-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L420-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L420-L455) · [Before (L323-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L323-L333)

```diff
-       arm() {
-         const VV = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
-         if (VV > 0) this.timer = setTimeout((() => {
-           this.timer = void 0, this.arm()
-         }), VV);
-         else {
-           this.phase = "settled";
-           for (const VV of this.waiters.splice(0)) try {
-             VV()
-           } catch (GV) {
-             console.error("A wait for the join's chunks failed", GV)
+       start(ii, ui) {
+         const Ui = Math.floor(Math.random() * this.count),
+           ei = this.live,
+           Ri = ei.xs[Ui],
+           Wi = ei.ys[Ui],
+           li = ei.zs[Ui];
+         if (ii.getBlockId(Ri, Wi, li) !== ei.ceilings[Ui] || !this.lava[ii.getBlockId(Ri, Wi + 1, li)] || !this.dripsUnder(ii, Ri, Wi, li)) return !1;
+         const Gi = this.drips.find((ii => ii.phase === Vi.Free)),
+           Ii = Gi.at;
+         if (Ii[0] = Ri + .5 + .35 * (2 * Math.random() - 1), Ii[1] = Wi - si, Ii[2] = li + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(ii, Ii, ui)) return !1;
+         Gi.phase = Vi.Hanging, Gi.timer = 2, Gi.drop = 0, Gi.speck = !1;
+         let vi = 0;
+         for (let Si = Wi - 2; Si > Wi - 1 - 8; Si--) {
+           const ui = ii.getBlockId(Ri, Si, li);
+           if (0 !== ui) {
+             if (mi.n[ui].lP) {
+ ... (20 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L338-L342` → after: `L462-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L462-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L462-L483) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L338-L342)

```diff
-     const iV = new kV(8e3),
-       lV = new kV(6e4);
- 
-     function fV() {
-       iV.chunkArrived(), lV.chunkArrived()
+     class fi {
+       constructor() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.marginMs = ii, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+       }
+       get isIn() {
+         return this.in
+       }
+       update(ii, ui, Ui) {
+         if (ii === this.in) return !1;
+         if (this.in = ii, ii) {
+           const ii = Ui - this.outSinceMs;
+           return this.fresh = Number.isNaN(ii) || ii >= 1e3 - this.marginMs, this.inSinceMs = Ui, !1
+         }
+         const ei = Ui - this.inSinceMs;
+         this.outSinceMs = Ui;
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L344-L346` → after: `L485-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L485-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L485-L503) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L344-L346)

```diff
- 
-     function KV() {
-       iV.worldReset(), lV.worldReset()
+     class Ni {
+       constructor() {
+         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
+       }
+       get isIn() {
+         return this.held
+       }
+       get busy() {
+         return this.held || this.inSinceMs !== 1 / 0
+       }
+       update(ii, ui, Ui) {
+         return ii ? (this.outSinceMs = -1 / 0, this.redip && Ui - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Ui), Ui - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = … [truncated]
+       }
+       lift(ii) {
+         this.reset(), this.redip = !0, this.dryFromMs = ii
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L348-L399` → after: `L505-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L505-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L505-L537) · [Before (L348-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L348-L399)

```diff
-   },
-   38974: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV
-     });
-     const kV = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
-   },
-   38978: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => MV,
-       c: () => LV,
-       f: () => jV
-     });
-     var kV = FV(21),
-       iV = FV(1305),
-       lV = FV(38981),
- ... (36 more removed lines; see GitHub link above)
+     class yi {
+       constructor(ii, ui) {
+         this.localPlayerId = ii, this.lava = ui, this.hold = new Ni, this.surface = new fi(100)
+       }
+       get isInside() {
+         return this.hold.isIn
+       }
+       get busy() {
+         return this.hold.busy
+       }
+       update(ii, ui) {
+         const Ui = this.inLava(ii);
+         if (this.surface.update(Ui, !0, ui) && this.hold.isIn) return this.hold.lift(ui), ii.setLavaMuffle(!1), !0;
+         const ei = !Ui && this.hold.isIn && ii.isAlive(this.localPlayerId) && this.bodyInLava(ii);
+         return !!this.hold.update(Ui, ei, ui) && (ii.setLavaMuffle(this.hold.isIn), !0)
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L402-L425` → after: `L540-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L540-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L540-L556) · [Before (L402-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L402-L425)

```diff
-     const IV = () => kV.e.get("gameState"),
-       dV = yV(lV.h, IV, KV.d),
-       XV = yV(lV.l, IV, KV.d),
-       MV = dV.wait,
-       LV = XV.wait,
-       jV = XV.settledIdle
-   },
-   38986: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV
-     });
-     var kV = FV(13507),
-       iV = FV(38994),
-       lV = FV(7941),
-       fV = FV(38976);
-     const KV = function(VV) {
- ... (8 more removed lines; see GitHub link above)
+     var Ki = Ui(914),
+       ci = Ui(13801),
+       oi = Ui(31);
+     const Fi = [.5, .75],
+       xi = [.9, 1.1],
+       ai = Ki.e.oD * Ki.e.playerEyeToHeightRatio;
+     class Ai {
+       constructor(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bi;
+         this.localPlayerId = ii, this.ambientLoops = ui, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
+           [0, 0, 0],
+           [0, 0, 0]
+         ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second … [truncated]
+           Ki: this.popAt,
+           maxHearDist: 6,
+           refDistance: 2
+ ... (1 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L427-L429` → after: `L558-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L558-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L558-L573) · [Before (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L427-L429)

```diff
-           return void 0 === FV ? [] : [FV]
-         }));
-       return lV => {
+           null === (ii = this.loops[0]) || void 0 === ii || ii.setRelativeVolume(this.levels[0]), null === (ui = this.loops[1]) || void 0 === ui || ui.setRelativeVolume(this.levels[1])
+         }
+       }
+       beginSweep(ii, ui, Ui) {
+         Bi(this.ear, ii[0], ii[1] + ai, ii[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - ui, .001)), this.upStretch = Math.max(1, 9 / Math.max(Ui + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
+       }
+       offer(ii, ui, Ui, ei) {
+         if (!this.loopsOn) return;
+         const Ri = this.earSq(ii + .5, ui + 1, Ui + .5);
+         Ri < this.nearestSq && (this.nearestSq = Ri, Bi(this.nearest, ii + .5, ui + 1, Ui + .5), Bi(this.nearestCell, ii, ui, Ui), this.nearestId = ei)
+       }
+       endSweep(ii, ui, Ui, ei) {
+         const Ri = this.nearestSq < 81;
+         this.loopsOn && (Ri || ei) ? (Ri || (Bi(this.nearest, this.ear[0], this.ear[1] - ai, this.ear[2]), this.nearestId = -1), this.loops[1] && Ji(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Ji(this.nearest[0], this.nearest[1], this.nearest[2], this.pla … [truncated]
+       }
+       pop(ii, ui) {
```

#### 35. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L431-L440` → after: `L575-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L575-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L575-L598) · [Before (L431-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L431-L440)

```diff
-         const yV = (0, kV.j)(lV),
-           IV = [];
-         GV.has(yV) || (GV.add(yV), IV.push(...iV((0, kV.m)(yV).filter((VV => VV !== lV)))));
-         const [dV, XV] = null !== (KV = [...kV.d].find((VV => {
-           let [, GV] = VV;
-           return GV.includes(yV)
-         }))) && void 0 !== KV ? KV : [void 0, []];
-         if (void 0 !== dV && !FV.has(dV)) {
-           FV.add(dV);
-           for (const VV of XV) GV.has(VV) || (GV.add(VV), IV.push(...iV((0, kV.m)(VV))))
+         if (Ji(ui[0], ui[1], ui[2], this.ear) > 36) return;
+         const ei = (0, ci.d)("lavaPop");
+         ei && (wi(this.popAt, ui), null === (Ui = ii.playSound(this.localPlayerId, ei, Li(Fi), Li(xi), this.popSettings)) || void 0 === Ui || Ui.setPannerAttr(Mi))
+       }
+       loopAt(ii) {
+         return this.loops[ii] ? this.placed[ii] : null
+       }
+       stop() {
+         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (oi.h.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (oi.h.unsubscribe(this.adWatch), this.adWatch = null)
+       }
+       pickSecond(ii, ui, Ui) {
+         let {
+           xs: ei,
+           ys: Ri,
+           zs: Wi,
+           blockIds: mi
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L442` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L600-L601) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L442)

```diff
-         IV.length > 0 && (0, fV.b)(IV, VV)
+         const [Ii, vi, Si] = this.secondCell, [Pi, Di, Zi] = this.second;
+         return !!(this.loops[1] && ii.getBlockId(Ii, vi, Si) === this.secondId && 0 === ii.getBlockId(Ii, vi + 1, Si) && Ji(Pi, Di, Zi, this.nearest) >= 25 && Math.sqrt(this.earSq(Pi, Di, Zi)) < Math.min(9, Math.sqrt(Gi) + 2)) || !(li < 0) && (Bi(this.secondCell, ei[li], Ri[li],  … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L444-L457` → after: `L603-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L603-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L603-L621) · [Before (L444-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L444-L457)

```diff
-     }({
-       ...FV(38978).b,
-       fetchFile: iV.c,
-       canPlay: VV => !!lV.Howler.codecs(VV)
-     })
-   },
-   39001: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => wV,
-       c: () => gV,
-       f: () => eV
-     });
-     var kV = FV(1754),
-       iV = FV(7941);
+       place(ii, ui, Ui) {
+         let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         const Ri = Math.sqrt(this.earSq(Ui[0], Ui[1], Ui[2])),
+           Wi = Math.max(0, Math.min(1, (9 - Ri) / 5)),
+           mi = Math.sqrt(Ji(Ui[0], Ui[1] + ai, Ui[2], this.ear)),
+           li = Math.max(ei, .6 * Wi * Math.min(1, 4 / mi));
+         wi(this.placed[ui], Ui);
+         const Gi = this.loops[ui];
+         Gi ? Math.abs(li - this.levels[ui]) > .002 && (this.levels[ui] = li, Gi.setRelativeVolume(li)) : (this.levels[ui] = li, this.loops[ui] = ii.playSound(this.localPlayerId, "lavaNear", li, 1, void 0, !0), this.volumeWatch ??= oi.h.subscribe("appManagerUpdated|soundVolume", t … [truncated]
+       }
+       earSq(ii, ui, Ui) {
+         const ei = ui - this.ear[1];
+         return (ii - this.ear[0]) ** 2 + (ei * (ei > 0 ? this.upStretch : this.downStretch)) ** 2 + (Ui - this.ear[2]) ** 2
+       }
+       stopLoop(ii) {
+         var ui;
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L459-L476` → after: `L623-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L623-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L623-L625) · [Before (L459-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L459-L476)

```diff
-         water: {
-           hz: 1600,
-           q: 1
-         },
-         lava: {
-           hz: 650,
-           q: .7
-         }
-       },
-       fV = .08,
-       KV = .1,
-       yV = 30;
-     let IV = null,
-       dV = !1,
-       XV = null,
-       MV = null,
- ... (2 more removed lines; see GitHub link above)
+       panningModel: "equalpower",
+       refDistance: 2
+     };
```

#### 39. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L478-L479` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L627-L628) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L478-L479)

```diff
-     function RV(VV) {
-       return Math.min(2e4, VV.sampleRate / 2)
+     function bi() {
+       return !0
```

#### 40. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L482-L483` → after: `L631-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L631-L640) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L482-L483)

```diff
-     function eV(VV) {
-       LV = VV, YV()
+     function Ji(ii, ui, Ui, ei) {
+       return (ii - ei[0]) ** 2 + (ui - ei[1]) ** 2 + (Ui - ei[2]) ** 2
+     }
+ 
+     function wi(ii, ui) {
+       ii[0] = ui[0], ii[1] = ui[1], ii[2] = ui[2]
+     }
+ 
+     function Bi(ii, ui, Ui, ei) {
+       ii[0] = ui, ii[1] = Ui, ii[2] = ei
```

#### 41. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L487` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L644-L645) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L487)

```diff
-       VV !== jV && (0, kV.o)("audio") && (0, kV.l)("audio", "lava: muffle " + (VV ? "on" : "off")), jV = VV, YV()
+       let [ui, Ui] = ii;
+       return ui + Math.random() * (Ui - ui)
```

#### 42. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L490-L510` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L710-L711) · [Before (L490-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L490-L510)

```diff
-     function YV() {
-       const VV = jV ? "lava" : LV ? "water" : null;
-       if (VV === XV) return;
-       const {
-         ctx: GV,
-         masterGain: FV
-       } = iV.howlerOutput;
-       if (!GV || !FV) return XV = null, void((0, kV.o)("audio") && (0, kV.l)("audio", `muffle: no audio output yet, not muffled (${null!==VV&&void 0!==VV?VV:"out"})`));
-       XV = VV, null !== MV && (clearTimeout(MV), MV = null), IV && IV.context === GV && dV || (IV = GV.createBiquadFilter(), IV.type = "lowpass", IV.Q.value = lV[null !== VV && void 0 !== VV ? VV : "water"].q, dV = !1);
-       const {
-         frequency: eV,
-         Q: gV
-       } = IV, YV = GV.currentTime;
-       if (eV.cancelScheduledValues(YV), VV) {
-         const {
-           hz: iV,
- ... (5 more removed lines; see GitHub link above)
+     function Su(ii, ui) {
+       return Math.ceil((ui * ii.life[1] + 1) * ii.count)
```

#### 43. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L513-L514` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L718-L719) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L513-L514)

```diff
-     function wV() {
-       LV = !1, jV = !1, XV = null, null !== MV && (clearTimeout(MV), MV = null), oV()
+     function Qu(ii, ui, Ui, ei, Ri, Wi, mi) {
+       ii.xs[ui] = Ui, ii.ys[ui] = ei, ii.zs[ui] = Ri, ii.blockIds[ui] = Wi, ii.surfaceYs[ui] = mi
```

#### 44. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L518-L523` → after: `L723-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L723-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L723-L729) · [Before (L518-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L518-L523)

```diff
-       if (MV = null, !dV || !IV) return;
-       dV = !1;
-       const {
-         masterGain: VV
-       } = iV.howlerOutput, GV = IV.context;
-       VV && VV.context === GV && (VV.connect(GV.destination), OV(VV, IV)), IV.disconnect(), (0, kV.o)("audio") && (0, kV.l)("audio", "muffle: low-pass out of the graph")
+       return {
+         xs: new Int32Array(uu),
+         ys: new Int32Array(uu),
+         zs: new Int32Array(uu),
+         blockIds: new Uint16Array(uu),
+         surfaceYs: new Float32Array(uu)
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L541` → after: `L733-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L733-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L733-L744) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L541)

```diff
-         this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = VV
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = ii, this.sounds = ui, this.lava = new Uint8Array(65536), this.fluidColumn = Pi(), this.embers = new Zi.e(eu, Pu, lu), this.pops = new Zi.e(Ru, Du, Gu), this.popSmoke = new Zi.e(Wu, Zu, Iu), this.smoke = new Zi.e(mu, Xu, vu), this.drips = new Ei(this.l … [truncated]
+         for (const Ui of function(ii) {
+             return li.filter((ui => ui.family === ii)).flatMap((ii => [ii.stillId, ii.sourceId, ii.fallingId, ...ii.flowingIds]))
+           }("lava")) this.lava[Ui] = 1;
+         this.eye = ui ? new yi(ii, this.lava) : null
+       }
+       get sourceCount() {
+         return this.count
+       }
+       drawNoParticles() {
+         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
```

#### 46. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L543` → after: `L746-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L746-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L746-L772) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L543)

```diff
-       setMultiplierType(VV, GV) {
+       onAfterRender(ii, ui) {
+         this.frame++;
+         const Ui = ii.particlesEnabled();
+         if (!Ui && !this.sounds) return void this.reset(ii);
+         const ei = this.eye;
+         ei && (this.lavaNear || ei.busy) && ei.update(ii, performance.now()) && (this.lastSweepMs = -1 / 0);
+         const Ri = Ui && this.drawsParticles;
+         if (this.dripping && !Ri && this.drips.reset(), this.dripping = Ri, this.band < 4) this.sweepBand(ii);
+         else {
+           const ui = performance.now();
+           if (ui - this.lastSweepMs >= 500) {
+             const Ui = ii.getPositionView(this.localPlayerId);
+             if (!Ui) return void this.reset(ii);
+             this.lastSweepMs = ui, this.startSweep(Ui), this.sweepBand(ii)
+           }
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L545` → after: `L774-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L774-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L774-L811) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L545)

```diff
-         this.multipliers[VV] = GV, null === (FV = this._onUpdate) || void 0 === FV || FV.call(this)
+         this.x0 = Math.floor(ii[0]) - 8, this.y0 = Math.floor(ii[1]) - 5, this.z0 = Math.floor(ii[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = ii[0], this.ear[1] = ii[1] + ai, this.ear[2] = ii[2], this.feetY = ii[1], this.band = 0, this.lights.NS(t … [truncated]
+       }
+       sweepBand(ii) {
+         const {
+           ids: ui,
+           heights: Ui,
+           next: ei,
+           nearNext: Ri,
+           ear: Wi,
+           x0: mi,
+           y0: li
+         } = this, Gi = this.z0 + this.band * iu, Ii = Math.min(Gi + iu, this.z0 + Ci), vi = (Ii - Gi) * Ci;
+         ii.readColumnTops(mi, Gi, mi + Ci, Ii, li, li + 9, this.lava, ui, Ui);
+         const Si = ii.drawsLoweredFluidTops();
+         for (let Qi = 0; Qi < vi; Qi++) {
+           var Pi;
+ ... (22 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L547` → after: `L813-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L813-L815) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L547)

```diff
-       removeMultiplier(VV) {
+       emit(ii, ui, Ui) {
+         const ei = this.count;
+         if (0 === ei) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
```

#### 49. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L549` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L817) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L549)

```diff
-         delete this.multipliers[VV], null === (GV = this._onUpdate) || void 0 === GV || GV.call(this)
+         (this.emberBudget = du(this.emberBudget, ei, 3, 4, ui), this.popBudget = du(this.popBudget, this.nearCount, 14, .5, ui), this.smokeBudget = du(this.smokeBudget, ei, 6, .6, ui), Ui && this.emberBudget >= 1 && this.pickCell(ii, this.live, ei, 0) && this.embers.emit(ii, this … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L551-L552` → after: `L819-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L819-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L819-L826) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L551-L552)

```diff
-       getMultiplierType(VV) {
-         return this.multipliers[VV]
+       pickCell(ii, ui, Ui, ei) {
+         const Ri = Math.floor(Math.random() * Ui),
+           Wi = ui.xs[Ri],
+           mi = ui.ys[Ri],
+           li = ui.zs[Ri];
+         if (ii.getBlockId(Wi, mi, li) !== ui.blockIds[Ri] || 0 !== ii.getBlockId(Wi, mi + 1, li)) return !1;
+         const Gi = this.centre;
+         return Gi[0] = Wi + .5 + ei * (2 * Math.random() - 1), Gi[1] = ui.surfaceYs[Ri], Gi[2] = li + .5 + ei * (2 * Math.random() - 1), !0
```

#### 51. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L554-L557` → after: `L828-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L828-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L828-L846) · [Before (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L554-L557)

```diff
-       getTotalMultipliedVal() {
-         let VV = 1;
-         for (const GV in this.multipliers) VV *= this.multipliers[GV];
-         return VV
+     }
+ 
+     function du(ii, ui, Ui, ei, Ri) {
+       return Math.min(ii + Math.min(ui / Ui, ei) * Ri, 2)
+     }
+ 
+     function su(ii, ui) {
+       let Ui;
+       const Ri = new Yu(ii, new Ai(ii, ui));
+       return {
+         onCreate(ii) {
+           Ui = ii, (0, ei.e)() && Ri.drawNoParticles()
+         },
+         onAfterRender(ii) {
+           Ri.onAfterRender(Ui, ii)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L561-L563` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L890-L891) · [Before (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L561-L563)

```diff
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         this.booleans = {}, this._onUpdate = void 0, this._onUpdate = VV
+       constructor(ii, ui, Ui) {
+         this.style = ii, this.capacity = ui, this.half = Ui, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
```

#### 53. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L565-L568` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L893) · [Before (L565-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L565-L568)

```diff
-       setBooleanType(VV, GV) {
-         const FV = this._getTotalBooleanVal();
-         this.booleans[VV] = !!GV;
-         const kV = this.getTotalBooleanVal();
+       emit(ii, ui, Ui) {
```

#### 54. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L570-L571` → after: `L895-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L895-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L895-L900) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L570-L571)

```diff
-         kV !== FV && (null === (iV = this._onUpdate) || void 0 === iV || iV.call(this, kV, this.booleans));
-         return kV
+         let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         if (Ui === this.lastFrame) return !1;
+         if (this.lastFrame = Ui, this.hidden) return !0;
+         this.particles && !this.particles.isLive() && this.dispose();
+         const Wi = null !== (ei = this.particles) && void 0 !== ei ? ei : this.make(ii, ui, Ui);
+         return Wi && (Wi.moveTo(ui, this.half), Wi.emit(Ri)), !0
```

#### 55. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L573-L576` → after: `L902-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L902-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L902-L946) · [Before (L573-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L573-L576)

```diff
-       removeBoolean(VV) {
-         const GV = this._getTotalBooleanVal();
-         delete this.booleans[VV];
-         const FV = this._getTotalBooleanVal();
+       make(ii, ui, Ui) {
+         if (Ui - this.failedFrame < this.retryFrames && Ui >= this.failedFrame) return null;
+         const Ri = ii.createParticles(function(ii, ui) {
+           var Ui, Ri;
+           return {
+             texture: null !== (Ui = ii.texture) && void 0 !== Ui ? Ui : ii.soft ? Wi : "square_particle",
+             capacity: ui,
+             minLifeTime: ii.life[0] / ei,
+             maxLifeTime: ii.life[1] / ei,
+             minEmitPower: ii.power[0] * ei,
+             maxEmitPower: ii.power[1] * ei,
+             minSize: ii.size[0],
+             maxSize: ii.size[1],
+             emitRate: 0,
+             gravity: [0, ii.lift * ei * ei, 0],
+             dir1: [-ii.spread, 1, -ii.spread],
+ ... (29 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L578-L579` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L948) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L578-L579)

```diff
-         null !== FV && FV !== GV && (null === (kV = this._onUpdate) || void 0 === kV || kV.call(this, FV, this.booleans));
-         return null !== FV && void 0 !== FV && FV
+         null === (ii = this.particles) || void 0 === ii || ii.stop(), this.particles = null, this.retryFrames = 0
```

#### 57. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L581-L582` → after: `L950-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L950-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L950-L987) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L581-L582)

```diff
-       getBooleanType(VV) {
-         return this.booleans[VV]
+     }
+   },
+   44148: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(966),
+       Ri = Ui(121);
+     const Wi = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);
+ 
+     function mi() {
+       return "undefined" !== typeof window && (ii = (0, Ri.isMobile)(), ui = (0, ei.b)(), ii && null !== ui && Wi.has(ui));
+       var ii, ui
+     }
+   },
+   65258: (ii, ui, Ui) => {
+ ... (22 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L584-L585` → after: `L989-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L989-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L989-L991) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L584-L585)

```diff
-       getTotalBooleanVal() {
-         throw new Error("This is an abstract class, use BooleanAndCombinator")
+       handles(ii) {
+         const ui = ei.n[ii];
+         return (null === ui || void 0 === ui ? void 0 : ui.model) === this.model && void 0 !== ui.attachedTop
```

#### 59. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L587-L589` → after: `L993-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L993-L994) · [Before (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L587-L589)

```diff
-       forceUpdate() {
-         var VV;
-         null === (VV = this._onUpdate) || void 0 === VV || VV.call(this, this.getTotalBooleanVal(), this.booleans)
+       affects(ii) {
+         return this.handles(ii) || li(ii) || (0, Wi.l)(ei.n[ii])
```

#### 60. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L591-L592` → after: `L996-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L996-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L996-L1008) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L591-L592)

```diff
-       _getTotalBooleanVal() {
-         throw new Error("This is an abstract class, use BooleanAndCombinator")
+       shape(ii, ui, Ui, mi, Gi) {
+         let Ii = this.handles(ii(ui, Ui + 1, mi)) ? Ri.i : 0;
+         return Ri.o.forEach(((Gi, vi) => {
+           let {
+             dx: Si,
+             dz: Pi
+           } = Gi;
+           const Di = ii(ui + Si, Ui, mi + Pi);
+           (this.handles(Di) || li(Di) || function(ii, ui) {
+             const Ui = ei.n[ii];
+             return (0, Wi.l)(Ui) && (0, Wi.j)(Ui.meta.rot) === (0 !== Ri.o[ui].dx)
+           }(Di, vi)) && (Ii |= 1 << vi)
+         })), (0, ei.q)((0, Ri.l)(ei.n[Gi].meta.rootName, Ii))
```

#### 61. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L595-L605` → after: `L1011-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1011-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L1011-L1190) · [Before (L595-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/132.js#L595-L605)

```diff
-     class lV extends iV {
-       getTotalBooleanVal() {
-         const VV = this._getTotalBooleanVal();
-         if (null === VV) throw new Error("Should not be gotten before at least 1 type has been initialised");
-         return VV
-       }
-       _getTotalBooleanVal() {
-         let VV = !1,
-           GV = !1;
-         for (const FV in this.booleans) VV = !0, GV ||= this.booleans[FV];
-         return VV ? GV : null
+   },
+   8182: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Ri,
+       h: () => ei,
+       l: () => Wi,
+       m: () => Gi,
+       n: () => mi
+     });
+     const ei = ["sine", "triangle", "square", "sawtooth"],
+       Ri = 55,
+       Wi = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+ ... (164 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [129, 133];
+ export const ids = [133];
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L34` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/133.js#L4-L34)

```diff
-   42071: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       recoverAudio: () => KV
-     });
-     var kV = FV(1194),
-       iV = FV(7941),
-       lV = FV(7243);
-     let fV = null;
- 
-     function KV(VV) {
-       var GV;
-       const FV = iV.howlerOutput.ctx;
-       if (!FV) return;
-       if (null === (GV = fV) || void 0 === GV || GV.abort(), fV = null, "hidden" !== document.visibilityState && ("running" === FV.state ? (0, iV.howlerResumed)() : (0, iV.resumeHowler)(), VV()), "running" === FV.state) return;
-       const KV = new AbortController;
-       fV = KV;
- ... (15 more removed lines; see GitHub link above)
+   8195: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L45-L47` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/133.js#L15-L17) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/133.js#L45-L47)

```diff
-     var kV, iV = FV(7950),
-       lV = FV(1194),
-       fV = FV(7243);
+     var ei, Ri = Ui(8198),
+       Wi = Ui(1153),
+       mi = Ui(7481);
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L53` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/133.js#L23) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/133.js#L53)

```diff
-       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
+       if (li.ctx || !li.usingWebAudio || "undefined" === typeof AudioContext || !(0, mi.f)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L65` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/133.js#L35) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/133.js#L65)

```diff
-       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
+       Ri.gain.setValueAtTime(li._muted ? 0 : null !== (ii = li._volume) && void 0 !== ii ? ii : 1, ei.currentTime), Ri.connect(ei.destination), li.ctx = ei, li.masterGain = Ri, null === (ui = li._setup) || void 0 === ui || ui.call(li)
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L109` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/133.js#L79) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/133.js#L109)

```diff
-     }, (0, fV.l)() && (KV._unlockAudio = () => {
+     }, (0, mi.f)() && (li._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L134` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/133.js#L104) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/133.js#L134)

```diff
-           } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
+           } else "afterPaint" === ei && (ei = "queued", (0, Wi.b)(ui.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L142` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/133.js#L112) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/133.js#L142)

```diff
-       for (const lV of fV.e) document.addEventListener(lV, IV, {
+       for (const Wi of mi.b) document.addEventListener(Wi, Ii, {
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L207` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/133.js#L177) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/133.js#L207)

```diff
-     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
+     di && (li._autoSuspend = () => Yi > 0 ? Ri.Howler : di()), Promise.all([Ui.e(262), Ui.e(261)]).then((() => Ui(13785))).catch((ii => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/134.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/134.js#L3)

```diff
- export const ids = [134];
+ export const ids = [133, 134, 261];
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L5-L163` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/134.js#L4-L76) · [Before (L5-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/134.js#L5-L163)

```diff
-   7950: (VV, GV, FV) => {
-     var kV;
-     ! function() {
-       var iV = function() {
-         this.init()
-       };
-       iV.prototype = {
-         init: function() {
-           var VV = this || lV;
-           return VV._counter = 1e3, VV._html5AudioPool = [], VV.html5PoolSize = 10, VV._codecs = {}, VV._howls = [], VV._muted = !1, VV._volume = 1, VV._canPlayEvent = "canplaythrough", VV._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, V … [truncated]
-         },
-         volume: function(VV) {
-           var GV = this || lV;
-           if (VV = parseFloat(VV), GV.ctx || LV(), "undefined" !== typeof VV && VV >= 0 && VV <= 1) {
-             if (GV._volume = VV, GV._muted) return GV;
-             GV.usingWebAudio && GV.masterGain.gain.setValueAtTime(VV, lV.ctx.currentTime);
- ... (143 more removed lines; see GitHub link above)
+   8195: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       Howl: () => Ri.Howl,
+       Howler: () => Ri.Howler,
+       howlerOutput: () => Gi,
+       howlerResumed: () => Ti,
+       musicOutput: () => si,
+       readyAudioContext: () => gi,
+       resumeHowler: () => ti,
+       whenAudioOutput: () => Qi
+     });
+     var ei, Ri = Ui(8198),
+       Wi = Ui(1153),
+       mi = Ui(7481);
+     const li = Ri.Howler,
+       Gi = li;
+ ... (57 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L165-L168` → after: `L78-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L78-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/134.js#L78-L106) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/134.js#L165-L168)

```diff
-       };
-       var lV = new iV,
-         fV = function(VV) {
-           VV.src && 0 !== VV.src.length ? this.init(VV) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, mi.f)() && (li._unlockAudio = () => {
+       const ii = li.ctx;
+       if (li._audioUnlocked || !ii) return;
+       li.autoUnlock = !1;
+       const ui = ii.createBuffer(1, 1, 22050);
+       li._scratchBuffer = ui;
+       const Ui = new AbortController;
+       let ei = "afterPaint";
+       const Ri = () => {
+           var ei;
+           if (li._audioUnlocked) return;
+           null === (ei = li._autoResume) || void 0 === ei || ei.call(li);
+           const Ri = ii.createBufferSource();
+           Ri.buffer = ui, Ri.connect(ii.destination), Ri.start(0), ii.resume().catch((() => {})), Ri.onended = () => {
+             Ri.disconnect(0), li._audioUnlocked = !0, Ui.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L170-L266` → after: `L108-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L108-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/134.js#L108-L142) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/134.js#L170-L266)

```diff
-       fV.prototype = {
-         init: function(VV) {
-           var GV = this;
-           return lV.ctx || LV(), GV._autoplay = VV.autoplay || !1, GV._format = "string" !== typeof VV.format ? VV.format : [VV.format], GV._html5 = VV.html5 || !1, GV._muted = VV.mute || !1, GV._loop = VV.loop || !1, GV._pool = VV.pool || 5, GV._preload = "boolean" !== typeof VV … [truncated]
-             method: VV.xhr && VV.xhr.method ? VV.xhr.method : "GET",
-             headers: VV.xhr && VV.xhr.headers ? VV.xhr.headers : null,
-             withCredentials: !(!VV.xhr || !VV.xhr.withCredentials) && VV.xhr.withCredentials
-           }, GV._duration = 0, GV._state = "unloaded", GV._sounds = [], GV._endTimers = {}, GV._queue = [], GV._playLock = !1, GV._onend = VV.onend ? [{
-             cX: VV.onend
-           }] : [], GV._onfade = VV.onfade ? [{
-             cX: VV.onfade
-           }] : [], GV._onload = VV.onload ? [{
-             cX: VV.onload
-           }] : [], GV._onloaderror = VV.onloaderror ? [{
-             cX: VV.onloaderror
-           }] : [], GV._onplayerror = VV.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const Wi of ["touchstart", "touchend"]) document.addEventListener(Wi, Gi, {
+         capture: !0,
+         signal: Ui.signal
+       });
+       for (const Wi of mi.b) document.addEventListener(Wi, Ii, {
+         capture: !0,
+         signal: Ui.signal
+       })
+     });
+     let Yi = 0;
+     const di = null === (ei = li._autoSuspend) || void 0 === ei ? void 0 : ei.bind(Ri.Howler);
+ 
+     function si() {
+       gi();
+       const {
+         ctx: ii,
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L268-L891` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L144-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/134.js#L144-L158) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/134.js#L268-L891)

```diff
-           if (!(IV >= LV)) {
-             var RV = KV._node;
-             if (FV._webAudio) {
-               var eV = function() {
-                 FV._playLock = !1, jV(), FV._refreshBuffer(KV);
-                 var VV = KV._muted || FV._muted ? 0 : KV._volume;
-                 RV.gain.setValueAtTime(VV, lV.ctx.currentTime), KV._playStart = lV.ctx.currentTime, "undefined" === typeof RV.bufferSource.start ? KV._loop ? RV.bufferSource.noteGrainOn(0, IV, 86400) : RV.bufferSource.noteGrainOn(0, IV, dV) : KV._loop ? RV.bufferSource.start(0, I … [truncated]
-                   FV._emit("play", KV._id), FV._loadQueue()
-                 }), 0)
-               };
-               "running" === lV.state && "interrupted" !== lV.ctx.state ? eV() : (FV._playLock = !0, FV.once("resume", eV), FV._clearTimer(KV._id))
-             } else {
-               var gV = function() {
-                 RV.currentTime = IV, RV.muted = KV._muted || FV._muted || lV._muted || RV.muted, RV.volume = KV._volume * lV.volume(), RV.playbackRate = KV._rate;
-                 try {
-                   var kV = RV.play();
- ... (608 more removed lines; see GitHub link above)
+           ii.suspend().then(ei, ei)
+         },
+         wake: ti
+       } : null
+     }
+ 
+     function Oi() {
+       li._suspendTimer && (clearTimeout(li._suspendTimer), li._suspendTimer = null)
+     }
+ 
+     function ti() {
+       const ii = li.ctx;
+       if (ii && "running" !== ii.state) {
+         if ("suspending" === li.state) return li._resumeAfterSuspend = !0, void ii.resume().catch((() => {}));
+         Oi(), ii.resume().then(qi, (() => {}))
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L893` → after: `L160-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L160-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/134.js#L160-L194) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/134.js#L893)

```diff
-     }()
+     }
+ 
+     function Ti() {
+       "suspending" !== li.state ? qi() : li._resumeAfterSuspend = !0
+     }
+ 
+     function qi() {
+       var ii;
+       li.state = "running";
+       for (const ui of li._howls) ui._emit("resume");
+       null === (ii = li._autoSuspend) || void 0 === ii || ii.call(li)
+     }
+ 
+     function gi() {
+       var ii;
+       (li.volume(), li.ctx && li.autoUnlock) && (null === (ii = li._unlockAudio) || void 0 === ii || ii.call(li))
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [135];
+ export const ids = [133, 135];
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L14` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/135.js#L4-L7) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/135.js#L4-L14)

```diff
-   7969: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => YV,
-       d: () => jV,
-       f: () => RV,
-       h: () => dV,
-       l: () => gV,
-       o: () => LV,
-       r: () => eV,
-       v: () => XV,
-       y: () => MV
+   39007: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       countDecodesAs: () => Si,
+       decodedAudio: () => Pi
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L16-L20` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/135.js#L9-L13) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/135.js#L16-L20)

```diff
-     var kV = FV(76),
-       iV = FV(7972),
-       lV = FV(2019),
-       fV = FV(4854),
-       KV = FV(1472);
+     var ei = Ui(6310),
+       Ri = Ui(8195);
+     const Wi = Ri.Howler,
+       mi = new Map;
+     let li = 0;
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L22` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/135.js#L15-L16) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/135.js#L22)

```diff
-         kind: "loading"
+         song: 0,
+         sound: 0
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L24-L34` → after: `L18-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L18-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/135.js#L18-L149) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/135.js#L24-L34)

```diff
-       IV = "own";
-     const dV = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
+       Ii = new WeakMap,
+       vi = new WeakSet;
+ 
+     function Si(ii, ui) {
+       return Ii.set(ii, ui), ii
+     }
+ 
+     function Pi() {
+       return {
+         bytes: li,
+         songsDecoded: Gi.song,
+         soundsDecoded: Gi.sound
+       }
+     }
+ 
+     function Di(ii) {
+ ... (116 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L37-L48` → after: `L152-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L152-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/135.js#L152-L215) · [Before (L37-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/135.js#L37-L48)

```diff
-       load(VV, GV, FV) {
-         VV !== this.userContext && (this.userContext = VV, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const kV = this.states.get(GV);
-         if (this.fetching.has(GV) || "loaded" === (null === kV || void 0 === kV ? void 0 : kV.kind) && !FV) return;
-         this.fetching.add(GV), "loaded" !== (null === kV || void 0 === kV ? void 0 : kV.kind) && this.set(GV, yV);
-         const iV = GV === IV ? {} : {
-             dbId: GV
-           },
-           fV = this.generations.get(GV),
-           KV = FV => {
-             var kV;
-             VV === this.userContext && (this.fetching.delete(GV), fV === this.generations.get(GV) && ("loaded" !== FV.kind && "loaded" === (null === (kV = this.states.get(GV)) || void 0 === kV ? void 0 : kV.kind) || this.set(GV, FV)))
+     }, (0, mi.f)() && (li._unlockAudio = () => {
+       const ii = li.ctx;
+       if (li._audioUnlocked || !ii) return;
+       li.autoUnlock = !1;
+       const ui = ii.createBuffer(1, 1, 22050);
+       li._scratchBuffer = ui;
+       const Ui = new AbortController;
+       let ei = "afterPaint";
+       const Ri = () => {
+           var ei;
+           if (li._audioUnlocked) return;
+           null === (ei = li._autoResume) || void 0 === ei || ei.call(li);
+           const Ri = ii.createBufferSource();
+           Ri.buffer = ui, Ri.connect(ii.destination), Ri.start(0), ii.resume().catch((() => {})), Ri.onended = () => {
+             Ri.disconnect(0), li._audioUnlocked = !0, Ui.abort();
+             for (const ii of li._howls) ii._emit("unlock")
+ ... (48 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L50-L81` → after: `L217-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L217-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/135.js#L217-L239) · [Before (L50-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/135.js#L50-L81)

```diff
-         lV.e.makeSocialApiRequest("/social/creator-monetisation/status", VV, iV, {
-           retries: 2
-         }).then((VV => {
-           KV("ok" === VV.outcome ? {
-             kind: "loaded",
-             status: VV.status
-           } : {
-             kind: "error"
-           })
-         })).catch((VV => {
-           console.error("Failed to load creator monetisation status", VV), KV({
-             kind: "error"
-           })
-         }))
-       }
-       answered(VV, GV) {
- ... (16 more removed lines; see GitHub link above)
+           ii.suspend().then(ei, ei)
+         },
+         wake: ti
+       } : null
+     }
+ 
+     function Oi() {
+       li._suspendTimer && (clearTimeout(li._suspendTimer), li._suspendTimer = null)
+     }
+ 
+     function ti() {
+       const ii = li.ctx;
+       if (ii && "running" !== ii.state) {
+         if ("suspending" === li.state) return li._resumeAfterSuspend = !0, void ii.resume().catch((() => {}));
+         Oi(), ii.resume().then(qi, (() => {}))
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L83-L152` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/135.js#L241-L246) · [Before (L83-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/135.js#L83-L152)

```diff
-       let {
-         refresh: FV = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: iV,
-         isUserContextUpdating: lV
-       } = (0, KV.e)(), XV = null !== VV && void 0 !== VV ? VV : IV, MV = (0, fV.d)(dV);
-       return (0, kV.useEffect)((() => {
-         lV || dV.load(iV, XV, FV)
-       }), [iV, lV, XV, FV]), null !== (GV = MV.get(XV)) && void 0 !== GV ? GV : yV
-     }
- 
-     function MV(VV, GV) {
-       const FV = XV();
-       return GV || !VV ? GV : "loaded" === FV.kind ? null !== FV.status.tab : null
-     }
- ... (54 more removed lines; see GitHub link above)
+       li.state = "running";
+       for (const ui of li._howls) ui._emit("resume");
+       null === (ii = li._autoSuspend) || void 0 === ii || ii.call(li)
+     }
+ 
+     function gi() {
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L154-L498` → after: `L248-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L248-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/135.js#L248-L253) · [Before (L154-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/135.js#L154-L498)

```diff
-       return VV("creatorMonetise:creatorTitle", {
-         name: null !== (FV = GV.name) && void 0 !== FV ? FV : GV.dbId
-       })
-     }
-     async function YV(VV, GV) {
-       return await lV.e.makeSocialApiRequest("/social/creator-monetisation/accept", VV, {
-         agreementVersion: GV
-       }, {
-         retries: 1
-       })
-     }
-   },
-   9556: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV,
-       e: () => lV,
- ... (329 more removed lines; see GitHub link above)
+       (li.volume(), li.ctx && li.autoUnlock) && (null === (ii = li._unlockAudio) || void 0 === ii || ii.call(li))
+     }
+     di && (li._autoSuspend = () => Yi > 0 ? Ri.Howler : di()), Promise.all([Ui.e(262), Ui.e(261)]).then((() => Ui(13785))).catch((ii => {
+       console.error("Button click sound failed to load", ii)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [136];
+ export const ids = [133, 135, 136];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L4-L32) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4)

```diff
-   54541: VV => {
+   39007: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       countDecodesAs: () => Si,
+       decodedAudio: () => Pi
+     });
+     var ei = Ui(6310),
+       Ri = Ui(8195);
+     const Wi = Ri.Howler,
+       mi = new Map;
+     let li = 0;
+     const Gi = {
+         song: 0,
+         sound: 0
+       },
+       Ii = new WeakMap,
+       vi = new WeakSet;
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L6-L7` → after: `L34-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L34-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L34-L74) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L6-L7)

```diff
-       var GV = new Error("Cannot find module '" + VV + "'");
-       throw GV.code = "MODULE_NOT_FOUND", GV
+       if (vi.has(ii)) return;
+       vi.add(ii);
+       const ui = 1 === ii.decodeAudioData.length,
+         Ui = ii.decodeAudioData.bind(ii);
+       ii.decodeAudioData = (ii, ei, Ri) => {
+         const vi = ii => {
+           const ui = Wi._howls.filter((ii => "loaded" !== ii._state));
+           try {
+             null === ei || void 0 === ei || ei(ii)
+           } finally {
+             const Ui = ui.find((ii => "loaded" === ii._state));
+             void 0 !== Ui && "string" === typeof Ui._src && function(ii, ui, Ui) {
+               var ei;
+               li += Ui - (null !== (ei = mi.get(ui)) && void 0 !== ei ? ei : 0), mi.set(ui, Ui);
+               const Ri = Ii.get(ii);
+               void 0 !== Ri && Gi[Ri]++
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L11` → after: `L77-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L77-L85) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L11)

```diff
-   54601: (VV, GV, FV) => {
+   39037: (ii, ui, Ui) => {
+     async function ei(ii) {
+       const ui = await fetch(ii, {
+         priority: "low"
+       });
+       if (!ui.ok) throw new Error(`Fetching ${ii} failed: HTTP ${ui.status}`);
+       const Ui = ui.body.getReader();
+       for (; !(await Ui.read()).done;);
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L13-L20` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L87-L88) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L13-L20)

```diff
-       e: () => kV,
-       h: () => iV
-     });
-     const kV = "Sends one question to the AI",
-       iV = {
-         title: kV,
-         "data-asks-ai": !0
-       }
+       c: () => ei
+     })
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L22-L24` → after: `L90-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L90-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L90-L99) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L22-L24)

```diff
-   54516: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV
+   8195: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       Howl: () => Ri.Howl,
+       Howler: () => Ri.Howler,
+       howlerOutput: () => Gi,
+       howlerResumed: () => Ti,
+       musicOutput: () => si,
+       readyAudioContext: () => gi,
+       resumeHowler: () => ti,
+       whenAudioOutput: () => Qi
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L26-L41` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L101-L105) · [Before (L26-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L26-L41)

```diff
-     const kV = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
+     var ei, Ri = Ui(8198),
+       Wi = Ui(1153),
+       mi = Ui(7481);
+     const li = Ri.Howler,
+       Gi = li;
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L43-L3097` → after: `L107-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L107-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L107-L136) · [Before (L43-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L43-L3097)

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
- ... (3039 more removed lines; see GitHub link above)
+     function Ii() {
+       var ii, ui;
+       if (li.ctx || !li.usingWebAudio || "undefined" === typeof AudioContext || !(0, mi.f)()) return;
+       const Ui = navigator.audioSession;
+       let ei;
+       "auto" === (null === Ui || void 0 === Ui ? void 0 : Ui.type) && (Ui.type = "ambient");
+       try {
+         ei = new AudioContext({
+           sampleRate: 44100
+         })
+       } catch {
+         return
+       }
+       const Ri = ei.createGain();
+       Ri.gain.setValueAtTime(li._muted ? 0 : null !== (ii = li._volume) && void 0 !== ii ? ii : 1, ei.currentTime), Ri.connect(ei.destination), li.ctx = ei, li.masterGain = Ri, null === (ui = li._setup) || void 0 === ui || ui.call(li)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3099` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L138-L140) · [Before (L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L3099)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function Qi(ii) {
+       li.ctx && li.masterGain ? ii() : Zi.push(ii)
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3101` → after: `L142-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L142-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L142-L204) · [Before (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L3101)

```diff
- 	keepScopeOnShot?: boolean
+     function zi() {
+       for (; li._html5AudioPool.length < li.html5PoolSize;) {
+         const ii = new Audio;
+         ii._unlocked = !0, li._releaseHtml5Audio(ii)
+       }
+       for (const ui of li._howls)
+         if (!ui._webAudio)
+           for (const Ui of ui._getSoundIds()) {
+             var ii;
+             const ei = null === (ii = ui._soundById(Ui)) || void 0 === ii ? void 0 : ii._node;
+             ei && !ei._unlocked && (ei._unlocked = !0, ei.load())
+           }
+     }
+     li._setup = function() {
+       if (null === Xi || void 0 === Xi || Xi.call(this), li.ctx && li.masterGain && Zi.length > 0) {
+         const ui = Zi;
+ ... (47 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3103` → after: `L206-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L206-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L206-L234) · [Before (L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L3103)

```diff
- 	aimZoomFactor?: number
+     function si() {
+       gi();
+       const {
+         ctx: ii,
+         masterGain: ui
+       } = li;
+       return ii && ui ? {
+         ctx: ii,
+         destination: ui,
+         holdAwake: ii => {
+           var ui, Ui;
+           (Yi += ii ? 1 : -1, ii) ? null === (ui = li._autoResume) || void 0 === ui || ui.call(li): null === (Ui = li._autoSuspend) || void 0 === Ui || Ui.call(li)
+         },
+         sleep: () => {
+           var ui;
+           if (Yi > 0 || "suspending" === li.state || "running" !== ii.state) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3105-L3114` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L236-L238) · [Before (L3105-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L3105-L3114)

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
+     function Oi() {
+       li._suspendTimer && (clearTimeout(li._suspendTimer), li._suspendTimer = null)
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3116-L3238` → after: `L240-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L240-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L240-L246) · [Before (L3116-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L3116-L3238)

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
+     function ti() {
+       const ii = li.ctx;
+       if (ii && "running" !== ii.state) {
+         if ("suspending" === li.state) return li._resumeAfterSuspend = !0, void ii.resume().catch((() => {}));
+         Oi(), ii.resume().then(qi, (() => {}))
+       }
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3240-L3242` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L248-L250) · [Before (L3240-L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L3240-L3242)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function Ti() {
+       "suspending" !== li.state ? qi() : li._resumeAfterSuspend = !0
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3244-L4185` → after: `L252-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L252-L257) · [Before (L3244-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L3244-L4185)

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
- ... (926 more removed lines; see GitHub link above)
+     function qi() {
+       var ii;
+       li.state = "running";
+       for (const ui of li._howls) ui._emit("resume");
+       null === (ii = li._autoSuspend) || void 0 === ii || ii.call(li)
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4187-L4448` → after: `L259-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L259-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L259-L265) · [Before (L4187-L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4187-L4448)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (246 more removed lines; see GitHub link above)
+     function gi() {
+       var ii;
+       (li.volume(), li.ctx && li.autoUnlock) && (null === (ii = li._unlockAudio) || void 0 === ii || ii.call(li))
+     }
+     di && (li._autoSuspend = () => Yi > 0 ? Ri.Howler : di()), Promise.all([Ui.e(262), Ui.e(261)]).then((() => Ui(13785))).catch((ii => {
+       console.error("Button click sound failed to load", ii)
+     }))
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4450-L4454` → after: `L267-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L267-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L267-L285) · [Before (L4450-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4450-L4454)

```diff
-   7954: (VV, GV, FV) => {
-     function kV(VV) {
-       return {
-         notAfter: VV
-       }
+   39018: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       let {
+         afterJoin: Ui,
+         joining: ei,
+         idle: Ri,
+         fetchFile: Wi,
+         YU: mi = () => !1
+       } = ui;
+       const li = ui => {
+         ui >= ii.length || mi() || Ui((() => {
+           Ri((() => {
+             mi() || (ei() ? li(ui) : Wi(ii[ui]).catch((() => {})).finally((() => {
+               li(ui + 1)
+             })))
+           }))
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4457` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L288-L292) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4457)

```diff
-       c: () => yV,
+       b: () => ei
+     })
+   },
+   39027: (ii, ui, Ui) => {
+     Ui.d(ui, {
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4460-L4465` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L295-L296) · [Before (L4460-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4460-L4465)

```diff
-       i: () => kV,
-       k: () => iV,
-       m: () => lV,
-       q: () => fV,
-       r: () => dV,
-       s: () => XV
+       j: () => Wi,
+       l: () => Ri
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4467-L4471` → after: `L298-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L298-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L298-L336) · [Before (L4467-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4467-L4471)

```diff
-     const iV = kV("\\w$."),
-       lV = kV("\\w.,");
- 
-     function fV(VV) {
-       return GV => yV(GV, VV)
+     class ei {
+       constructor(ii) {
+         this.maxMs = ii, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
+       }
+       get settled() {
+         return "settled" === this.phase
+       }
+       entered() {
+         "out" === this.phase && this.start()
+       }
+       chunkArrived() {
+         "settling" === this.phase && (this.lastChunkAt = performance.now())
+       }
+       worldReset() {
+         "out" !== this.phase && this.start()
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4474-L4475` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L341-L342) · [Before (L4474-L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4474-L4475)

```diff
-     function KV(VV) {
-       return GV => !VV.test(GV.input.slice(0, GV.index))
+     function mi() {
+       Ri.chunkArrived(), Wi.chunkArrived()
```
