# Changed — Bundle Modifications Report (Part 018 / 094)

- **Updated at**: `2026-12-24T01:25 JST`
- **Part**: `18 / 94` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (1265 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 862. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10777` → after: `L10821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10821) · [Before (L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10777)

```diff
-           KI = II => "string" === typeof II ? II : "boolean" === typeof II ? String(II) : Array.isArray(II) ? II.filter((II => "string" === typeof II)).join("\n") : void 0,
+           fV = VV => "string" === typeof VV ? VV : "boolean" === typeof VV ? String(VV) : Array.isArray(VV) ? VV.filter((VV => "string" === typeof VV)).join("\n") : void 0,
```

#### 863. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10791` → after: `L10835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10835) · [Before (L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10791)

```diff
-         return AI.startsWith("[") ? XI : II
+         return kV.startsWith("[") ? iV : VV
```

#### 864. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10794-L10795` → after: `L10838-L10839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10838-L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10838-L10839) · [Before (L10794-L10795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10794-L10795)

```diff
-     fI = null !== (LI = null === (eI = SI.question) || void 0 === eI ? void 0 : eI.replace(/\s+/g, " ").trim()) && void 0 !== LI ? LI : "",
-     GI = (null !== (AI = SI.choices) && void 0 !== AI ? AI : "").includes("\n") ? (null !== (XI = SI.choices) && void 0 !== XI ? XI : "").split("\n") : (null !== (aI = SI.choices) && void 0 !== aI ? aI : "").split("|"),
+     yV = null !== (GV = null === (FV = KV.question) || void 0 === FV ? void 0 : FV.replace(/\s+/g, " ").trim()) && void 0 !== GV ? GV : "",
+     IV = (null !== (kV = KV.choices) && void 0 !== kV ? kV : "").includes("\n") ? (null !== (iV = KV.choices) && void 0 !== iV ? iV : "").split("\n") : (null !== (lV = KV.choices) && void 0 !== lV ? lV : "").split("|"),
```

#### 865. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10819-L10822` → after: `L10863-L10866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10863-L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10863-L10866) · [Before (L10819-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10819-L10822)

```diff
-   xL = new RegExp(String.raw`^(?:(?:async\s+)?function\s+(?:${EL})\s*\(|(?:${EL})\s*=\s*(?:async\s+)?(?:function\b|\())`, "m"),
-   YL = new RegExp(`^(?:${EL})$`),
-   rL = new RegExp(String.raw`^(${EL})(\s*\([^()\n]*\)\s*\{)`, "gm"),
-   RL = new RegExp(String.raw`\bapi\.|\bfunction\s+(?:${EL})\b|\buse_?prefab\s*\(`, "i");
+   SG = new RegExp(String.raw`^(?:(?:async\s+)?function\s+(?:${vG})\s*\(|(?:${vG})\s*=\s*(?:async\s+)?(?:function\b|\())`, "m"),
+   PG = new RegExp(`^(?:${vG})$`),
+   HG = new RegExp(String.raw`^(${vG})(\s*\([^()\n]*\)\s*\{)`, "gm"),
+   nG = new RegExp(String.raw`\bapi\.|\bfunction\s+(?:${vG})\b|\buse_?prefab\s*\(`, "i");
```

#### 866. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10835` → after: `L10879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10879) · [Before (L10835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10835)

```diff
-       return void 0 === LI.path ? LI : {
+       return void 0 === GV.path ? GV : {
```

#### 867. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10839-L10840` → after: `L10883-L10884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10883-L10884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10883-L10884) · [Before (L10839-L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10839-L10840)

```diff
-       return void 0 === LI.url ? LI : {
-         url: (0, zL.e)(LI.url)
+       return void 0 === GV.url ? GV : {
+         url: (0, oG.l)(GV.url)
```

#### 868. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10889-L10891` → after: `L10933-L10935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10933-L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10933-L10935) · [Before (L10889-L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10889-L10891)

```diff
-   const CI = Object.keys(eI).some(dL.d),
-     wI = II => null !== II && CI && (0, dL.d)(II),
-     mI = II => wI(II) ? `${dL.k}${(0,dL.h)(II)}` : null !== GI && void 0 !== GI ? GI : PL(II),
+   const tV = Object.keys(FV).some(OG.h),
+     qV = VV => null !== VV && tV && (0, OG.h)(VV),
+     AV = VV => qV(VV) ? `${OG.j}${(0,OG.i)(VV)}` : null !== IV && void 0 !== IV ? IV : zG(VV),
```

#### 869. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10931-L10933` → after: `L10975-L10977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10975-L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10975-L10977) · [Before (L10931-L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10931-L10933)

```diff
-           return `${eI.slice(0,Math.max(eI.lastIndexOf(" "),NL/2)).replace(/[\s,.;:]+$/,"")}\u2026`
-         }(null !== LI && void 0 !== LI ? LI : ""),
-         aI = null !== (AI = ZI.get(II)) && void 0 !== AI ? AI : [];
+           return `${FV.slice(0,Math.max(FV.lastIndexOf(" "),JG/2)).replace(/[\s,.;:]+$/,"")}\u2026`
+         }(null !== GV && void 0 !== GV ? GV : ""),
+         lV = null !== (kV = EV.get(VV)) && void 0 !== kV ? kV : [];
```

#### 870. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10935` → after: `L10979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10979) · [Before (L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10935)

```diff
-       ("" === XI || aI.includes(XI) || ZI.set(II, [...aI, XI]), "" !== XI) && jI.set(II, [...null !== (KI = jI.get(II)) && void 0 !== KI ? KI : [], {
+       ("" === iV || lV.includes(iV) || EV.set(VV, [...lV, iV]), "" !== iV) && uV.set(VV, [...null !== (fV = uV.get(VV)) && void 0 !== fV ? fV : [], {
```

#### 871. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10950` → after: `L10994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L10994) · [Before (L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10950)

```diff
-       const KI = (0, lL.i)(null !== (XI = vI[II]) && void 0 !== XI ? XI : "", LI, eI, HI);
+       const fV = (0, BG.h)(null !== (iV = jV[VV]) && void 0 !== iV ? iV : "", GV, FV, LV);
```

#### 872. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10956` → after: `L11000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11000) · [Before (L10956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10956)

```diff
-       }), QI(II, null !== AI && void 0 !== AI ? AI : KI.prefab.title, KI.text), VI.push({
+       }), rV(VV, null !== kV && void 0 !== kV ? kV : fV.prefab.title, fV.text), WV.push({
```

#### 873. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10962` → after: `L11006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11006) · [Before (L10962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10962)

```diff
-         setup: null !== (aI = KI.prefab.setup) && void 0 !== aI ? aI : null
+         setup: null !== (lV = fV.prefab.setup) && void 0 !== lV ? lV : null
```

#### 874. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10976` → after: `L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11020) · [Before (L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10976)

```diff
-     IL = (0, pL.o)(II, LI),
+     VG = (0, wG.p)(VV, GV),
```

#### 875. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10981` → after: `L11025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11025) · [Before (L10981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10981)

```diff
-       return (null === eI ? LI : LI.slice(0, eI.index + 1)).replace(/^[\s*_#>]+/, "").replace(/[\s*_]+$/, "").trim()
+       return (null === FV ? GV : GV.slice(0, FV.index + 1)).replace(/^[\s*_#>]+/, "").replace(/[\s*_]+$/, "").trim()
```

#### 876. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10987` → after: `L11031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11031) · [Before (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10987)

```diff
-     const II = null !== (SL = KL.get(XI.name)) && void 0 !== SL ? SL : 0;
+     const VV = null !== (KG = fG.get(iV.name)) && void 0 !== KG ? KG : 0;
```

#### 877. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L10997` → after: `L11041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11041) · [Before (L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L10997)

```diff
-           path: null !== (fL = null !== (GL = null !== (yL = XI.args.path) && void 0 !== yL ? yL : GI) && void 0 !== GL ? GL : SI) && void 0 !== fL ? fL : void 0
+           path: null !== (yG = null !== (IG = null !== (XG = iV.args.path) && void 0 !== XG ? XG : IV) && void 0 !== IG ? IG : KV) && void 0 !== yG ? yG : void 0
```

#### 878. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11005-L11006` → after: `L11049-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11049-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11049-L11050) · [Before (L11005-L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11005-L11006)

```diff
-       TI = (0, PI.d)(LI.name),
-       JI = `${LI.name}\n${JSON.stringify({...LI.args,why:void 0})}`,
+       MV = (0, zV.c)(GV.name),
+       eV = `${GV.name}\n${JSON.stringify({...GV.args,why:void 0})}`,
```

#### 879. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11010` → after: `L11054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11054) · [Before (L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11010)

```diff
-       if (iI.add(JI), (0, PI.h)(LI.name)) {
+       if (ZV.add(eV), (0, zV.f)(GV.name)) {
```

#### 880. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11026` → after: `L11070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11070) · [Before (L11026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11026)

```diff
-         const II = void 0 !== fI && "" !== fI.trim() ? mI(fI) : void 0 === GI ? null !== SI && void 0 !== SI ? SI : "index.js" : null;
+         const VV = void 0 !== yV && "" !== yV.trim() ? AV(yV) : void 0 === IV ? null !== KV && void 0 !== KV ? KV : "index.js" : null;
```

#### 881. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11030` → after: `L11074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11074) · [Before (L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11030)

```diff
-           bI(II, LI.args.name, null !== (TL = LI.args.settings) && void 0 !== TL ? TL : "", LI.args.why)
+           bV(VV, GV.args.name, null !== (MG = GV.args.settings) && void 0 !== MG ? MG : "", GV.args.why)
```

#### 882. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11037` → after: `L11081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11081) · [Before (L11037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11037)

```diff
-         if (0 === RI.length) RI = (0, KI.d)(null !== (HL = LI.args.steps) && void 0 !== HL ? HL : "")
+         if (0 === nV.length) nV = (0, fV.f)(null !== (LG = GV.args.steps) && void 0 !== LG ? LG : "")
```

#### 883. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11040` → after: `L11084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11084) · [Before (L11040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11040)

```diff
-         const II = (0, aI.f)(null !== (cL = LI.args.note) && void 0 !== cL ? cL : "");
+         const VV = (0, lV.f)(null !== (RG = GV.args.note) && void 0 !== RG ? RG : "");
```

#### 884. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11054-L11055` → after: `L11098-L11099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11098-L11099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11098-L11099) · [Before (L11054-L11055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11054-L11055)

```diff
-         if ((0, pL.g)(LI))
-           if (void 0 === uI || ("" !== uI.trim() || LL || void 0 !== (rL = LI.args.why) && BI.test(rL)) && !QL(qL(uI), void 0 === fI ? "" : null !== (BL = vI[mI(fI)]) && void 0 !== BL ? BL : "")) {
+         if ((0, wG.h)(GV))
+           if (void 0 === dV || ("" !== dV.trim() || GG || void 0 !== (HG = GV.args.why) && gV.test(HG)) && !rG(xG(dV), void 0 === yV ? "" : null !== (gG = jV[AV(yV)]) && void 0 !== gG ? gG : "")) {
```

#### 885. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11057` → after: `L11101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11101) · [Before (L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11057)

```diff
-             else if (void 0 !== fI && sI(mI(fI)) && "" !== (null !== (zL = eI[mI(fI)]) && void 0 !== zL ? zL : "").trim()) zI(LI.name, mI(fI), "unread", void 0 === uI ? void 0 : {
+             else if (void 0 !== yV && cV(AV(yV)) && "" !== (null !== (oG = FV[AV(yV)]) && void 0 !== oG ? oG : "").trim()) oV(GV.name, AV(yV), "unread", void 0 === dV ? void 0 : {
```

#### 886. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11065` → after: `L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11109) · [Before (L11065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11065)

```diff
-                   XI = AI && !(0, lL.q)(eI, AI.prefab) ? (0, lL.A)(eI, AI.prefab, AI.settings, HI) : null;
+                   iV = kV && !(0, BG.n)(FV, kV.prefab) ? (0, BG.y)(FV, kV.prefab, kV.settings, LV) : null;
```

#### 887. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11076` → after: `L11120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11120) · [Before (L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11076)

```diff
-           XI = null === II ? "" : null !== (wL = vI[II]) && void 0 !== wL ? wL : "",
+           iV = null === VV ? "" : null !== (qG = jV[VV]) && void 0 !== qG ? qG : "",
```

#### 888. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11079-L11080` → after: `L11123-L11124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11123-L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11123-L11124) · [Before (L11079-L11080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11079-L11080)

```diff
-           SI = "replace_function" === LI.name && void 0 !== KI && void 0 !== AI && YL.test(AI) && (0, CL.s)(KI.prefab.code).has(AI),
-           GI = null === II || void 0 === yI || void 0 === eI ? null : SI ? null !== (mL = null === (UL = (0, CL.h)(XI, aI, {
+           KV = "replace_function" === GV.name && void 0 !== fV && void 0 !== kV && PG.test(kV) && (0, tG.A)(fV.prefab.code).has(kV),
+           IV = null === VV || void 0 === XV || void 0 === FV ? null : KV ? null !== (AG = null === (TG = (0, tG.m)(iV, lV, {
```

#### 889. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11083-L11084` → after: `L11127-L11128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11127-L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11127-L11128) · [Before (L11083-L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11083-L11084)

```diff
-           })) || void 0 === UL ? void 0 : UL.text) && void 0 !== mL ? mL : null : "replace_function" === LI.name ? (0, gI.t)(XI, eI, aI) : (0, gI.m)(XI, eI, aI);
-         null === II || null === GI ? zI(LI.name, II, (0, pL.g)(LI) ? "brokenCode" : "missingArgs") : QL(aI, XI) ? zI(LI.name, II, "placeholder") : "replace_function" === LI.name && sI(II) && (0, gI.v)(XI, null !== eI && void 0 !== eI ? eI : "", aI) ? (zI(LI.name, II, "unread", {
+           })) || void 0 === TG ? void 0 : TG.text) && void 0 !== AG ? AG : null : "replace_function" === GV.name ? (0, NV.r)(iV, FV, lV) : (0, NV.l)(iV, FV, lV);
+         null === VV || null === IV ? oV(GV.name, VV, (0, wG.h)(GV) ? "brokenCode" : "missingArgs") : rG(lV, iV) ? oV(GV.name, VV, "placeholder") : "replace_function" === GV.name && cV(VV) && (0, NV.s)(iV, null !== FV && void 0 !== FV ? FV : "", lV) ? (oV(GV.name, VV, "unread", {
```

#### 890. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11089-L11090` → after: `L11133-L11134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11133-L11134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11133-L11134) · [Before (L11089-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11089-L11090)

```diff
-         const II = !0 === (null === (DL = TI._meta) || void 0 === DL ? void 0 : DL.appliesAtOnce) ? null !== GI && void 0 !== GI ? GI : SI : void 0 === fI ? null : mI(fI),
-           eI = null === II ? "" : null !== (OL = vI[II]) && void 0 !== OL ? OL : "",
+         const VV = !0 === (null === (DG = MV._meta) || void 0 === DG ? void 0 : DG.appliesAtOnce) ? null !== IV && void 0 !== IV ? IV : KV : void 0 === yV ? null : AV(yV),
+           FV = null === VV ? "" : null !== (CG = jV[VV]) && void 0 !== CG ? CG : "",
```

#### 891. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11092-L11094` → after: `L11136-L11138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11136-L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11136-L11138) · [Before (L11092-L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11092-L11094)

```diff
-           aI = null !== (ZL = null === XI || void 0 === XI ? void 0 : XI.search) && void 0 !== ZL ? ZL : LI.args.search,
-           KI = null !== (jL = null === XI || void 0 === XI ? void 0 : XI.replace) && void 0 !== jL ? jL : LI.args.replace,
-           uI = (0, pL.g)(LI) && void 0 !== aI,
+           lV = null !== (EG = null === iV || void 0 === iV ? void 0 : iV.search) && void 0 !== EG ? EG : GV.args.search,
+           fV = null !== (uG = null === iV || void 0 === iV ? void 0 : iV.replace) && void 0 !== uG ? uG : GV.args.replace,
+           dV = (0, wG.h)(GV) && void 0 !== lV,
```

#### 892. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11097-L11100` → after: `L11141-L11144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11141-L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11141-L11144) · [Before (L11097-L11100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11097-L11100)

```diff
-           JI = null !== yI && void 0 !== yI ? yI : HI,
-           BI = null !== HI ? (0, pL.s)(null !== KI && void 0 !== KI ? KI : "") : null !== KI && void 0 !== KI ? KI : "",
-           hI = null !== HI && void 0 !== aI ? (0, pL.s)(aI) : null !== aI && void 0 !== aI ? aI : "",
-           pI = null === JI || void 0 === aI ? BI : (0, AL.s)(eI.slice(JI.from, JI.to), (0, AL.p)(eI, JI, hI, BI), (0, AL.n)(eI.slice(JI.to)));
+           eV = null !== XV && void 0 !== XV ? XV : LV,
+           gV = null !== LV ? (0, wG.s)(null !== fV && void 0 !== fV ? fV : "") : null !== fV && void 0 !== fV ? fV : "",
+           YV = null !== LV && void 0 !== lV ? (0, wG.s)(lV) : null !== lV && void 0 !== lV ? lV : "",
+           wV = null === eV || void 0 === lV ? gV : (0, kG.r)(FV.slice(eV.from, eV.to), (0, kG.o)(FV, eV, YV, gV), (0, kG.m)(FV.slice(eV.to)));
```

#### 893. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11102-L11103` → after: `L11146-L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11146-L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11146-L11147) · [Before (L11102-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11102-L11103)

```diff
-           closest: uI ? (0, AL.i)(eI, aI) : null,
-           functions: UI(II) ? (0, gI.y)(eI) : []
+           closest: dV ? (0, kG.g)(FV, lV) : null,
+           functions: TV(VV) ? (0, NV.t)(FV) : []
```

#### 894. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11108` → after: `L11152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11152) · [Before (L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11108)

```diff
-           const XI = UI(II) ? (0, gI.r)(eI, JI.from, JI.to, null !== aI && void 0 !== aI ? aI : "", BI) : null,
+           const iV = TV(VV) ? (0, NV.q)(FV, eV.from, eV.to, null !== lV && void 0 !== lV ? lV : "", gV) : null,
```

#### 895. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11115` → after: `L11159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11159) · [Before (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11115)

```diff
-           vI[II] = null !== (EL = null !== XI && void 0 !== XI ? XI : KI ? uL(eI, hI, BI, JI) : null) && void 0 !== EL ? EL : eI.slice(0, JI.from) + pI + eI.slice(JI.to), cI.add(II), QI(II, LI.args.why, pI)
+           jV[VV] = null !== (vG = null !== iV && void 0 !== iV ? iV : fV ? dG(FV, YV, gV, eV) : null) && void 0 !== vG ? vG : FV.slice(0, eV.from) + wV + FV.slice(eV.to), RV.add(VV), rV(VV, GV.args.why, wV)
```

#### 896. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11122` → after: `L11166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11166) · [Before (L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11122)

```diff
-   if (pI = void 0, dI = eL((0, pL.p)(dI), IL.length > 0), 0 === IL.length) {
+   if (wV = void 0, OV = FG((0, wG.q)(OV), VG.length > 0), 0 === VG.length) {
```

#### 897. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11126-L11127` → after: `L11170-L11171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11170-L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11170-L11171) · [Before (L11126-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11126-L11127)

```diff
-       AI = null !== (Ie = null !== GI && void 0 !== GI ? GI : SI) && void 0 !== Ie ? Ie : "index.js",
-       XI = null !== (Le = vI[AI]) && void 0 !== Le ? Le : "";
+       kV = null !== (VF = null !== IV && void 0 !== IV ? IV : KV) && void 0 !== VF ? VF : "index.js",
+       iV = null !== (GF = jV[kV]) && void 0 !== GF ? GF : "";
```

#### 898. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11142-L11144` → after: `L11186-L11188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11186-L11188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11186-L11188) · [Before (L11142-L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11142-L11144)

```diff
-       vI[aI] = FL(WL(II ? vI[aI] : oL(vI[aI])), null !== (Ae = eI[aI]) && void 0 !== Ae ? Ae : "");
-       const LI = new Set(Object.keys(vI).filter((II => II !== aI && UI(II))).flatMap((II => [...(0, CL.s)(vI[II])]))),
-         AI = (0, lL.e)(vI[aI], LI);
+       jV[lV] = aG(pG(VV ? jV[lV] : QG(jV[lV])), null !== (kF = FV[lV]) && void 0 !== kF ? kF : "");
+       const GV = new Set(Object.keys(jV).filter((VV => VV !== lV && TV(VV))).flatMap((VV => [...(0, tG.A)(jV[VV])]))),
+         kV = (0, BG.d)(jV[lV], GV);
```

#### 899. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11147-L11148` → after: `L11191-L11192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11191-L11192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11191-L11192) · [Before (L11147-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11147-L11148)

```diff
-     const II = null !== (ee = eI[aI]) && void 0 !== ee ? ee : "",
-       LI = uI(kL(bL(vI[aI])), UI(aI) ? fI : [], II);
+     const VV = null !== (FF = FV[lV]) && void 0 !== FF ? FF : "",
+       GV = dV(hG(bG(jV[lV])), TV(lV) ? yV : [], VV);
```

#### 900. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11150` → after: `L11194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11194) · [Before (L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11150)

```diff
-       const LI = (0, AI.t)(aI);
+       const GV = (0, kV.s)(lV);
```

#### 901. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11152` → after: `L11196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11196) · [Before (L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11152)

```diff
-       const eI = eI => (0, XI.C)(vL(eI, II, LI), II, LI);
+       const FV = FV => (0, iV.U)(jG(FV, VV, GV), VV, GV);
```

#### 902. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11154` → after: `L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11198) · [Before (L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11154)

```diff
-       for (const II of null !== (Xe = jI.get(aI)) && void 0 !== Xe ? Xe : []) {
+       for (const VV of null !== (iF = uV.get(lV)) && void 0 !== iF ? iF : []) {
```

#### 903. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11162-L11164` → after: `L11206-L11208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11206-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11206-L11208) · [Before (L11162-L11164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11162-L11164)

```diff
-     const II = AI.problems.length > 0 ? ` Kept as it was: ${AI.problems.join("; ")}.` : "",
-       LI = AI.fixed.length > 0 ? ` Names changed to real ones: ${AI.fixed.join(", ")}.` : "";
-     dI += `\n\nThis uses the ready-made ${AI.title}.${LI}${II}${AI.setup?` ${AI.setup}`:""}`
+     const VV = kV.problems.length > 0 ? ` Kept as it was: ${kV.problems.join("; ")}.` : "",
+       GV = kV.fixed.length > 0 ? ` Names changed to real ones: ${kV.fixed.join(", ")}.` : "";
+     OV += `\n\nThis uses the ready-made ${kV.title}.${GV}${VV}${kV.setup?` ${kV.setup}`:""}`
```

#### 904. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11170` → after: `L11214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11214) · [Before (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11170)

```diff
-     of NI) dI += `\n\nI renamed \`${AI}\` to \`${XI}\`, the name World Code calls.`;
+     of JV) OV += `\n\nI renamed \`${kV}\` to \`${iV}\`, the name World Code calls.`;
```

#### 905. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11174` → after: `L11218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11218) · [Before (L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11174)

```diff
-     const II = null !== (Ke = eI[AI]) && void 0 !== Ke ? Ke : "";
+     const VV = null !== (fF = FV[kV]) && void 0 !== fF ? fF : "";
```

#### 906. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11246` → after: `L11290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11290) · [Before (L11246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11246)

```diff
- }, 54876: (II, LI, eI) => {
+ }, 54644: (VV, GV, FV) => {
```

#### 907. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11249` → after: `L11293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11293) · [Before (L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11249)

```diff
-     h: () => HI,
+     g: () => LV,
```

#### 908. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11251-L11252` → after: `L11295-L11297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11295-L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11295-L11297) · [Before (L11251-L11252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11251-L11252)

```diff
-     m: () => UI,
-     o: () => GI,
+     l: () => TV,
+     n: () => IV,
+     q: () => qV,
```

#### 909. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11254-L11256` → after: `L11299-L11300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11299-L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11299-L11300) · [Before (L11254-L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11254-L11256)

```diff
-     t: () => BI,
-     v: () => zI,
-     y: () => sI
+     s: () => oV,
+     t: () => cV
```

#### 910. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11258` → after: `L11302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11302) · [Before (L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11258)

```diff
-   var AI = eI(54767),
+   var kV = FV(54545),
```

#### 911. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11260` → after: `L11304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11304) · [Before (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11260)

```diff
-     aI = eI(54880);
+     lV = FV(54650);
```

#### 912. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11274` → after: `L11318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11318) · [Before (L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11274)

```diff
-     for (const KI of (null !== (aI = XI().getLeadingCommentRanges(II, LI.getFullStart())) && void 0 !== aI ? aI : []).reverse()) {
+     for (const fV of (null !== (lV = iV().getLeadingCommentRanges(VV, GV.getFullStart())) && void 0 !== lV ? lV : []).reverse()) {
```

#### 913. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11305` → after: `L11349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11349) · [Before (L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11305)

```diff
-           if (XI().isFunctionDeclaration(II)) return null !== (LI = null === (eI = II.name) || void 0 === eI ? void 0 : eI.text) && void 0 !== LI ? LI : null;
+           if (iV().isFunctionDeclaration(VV)) return null !== (GV = null === (FV = VV.name) || void 0 === FV ? void 0 : FV.text) && void 0 !== GV ? GV : null;
```

#### 914. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11351` → after: `L11395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11395) · [Before (L11351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11351)

```diff
-       aI = XI.length > 0 ? XI : AI,
+       lV = iV.length > 0 ? iV : kV,
```

#### 915. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11354` → after: `L11398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11398) · [Before (L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11354)

```diff
-     return null !== (eI = null !== SI && void 0 !== SI ? SI : KI[0]) && void 0 !== eI ? eI : aI[0]
+     return null !== (FV = null !== KV && void 0 !== KV ? KV : fV[0]) && void 0 !== FV ? FV : lV[0]
```

#### 916. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11358` → after: `L11402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11402) · [Before (L11358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11358)

```diff
-     return "" === II.trim() ? `${LI.trim()}\n` : `${II.replace(/\s*$/,"")}\n\n${LI.trim()}\n`
+     return "" === VV.trim() ? `${GV.trim()}\n` : `${VV.replace(/\s*$/,"")}\n\n${GV.trim()}\n`
```

#### 917. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11392` → after: `L11436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11436) · [Before (L11392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11392)

```diff
-         fI = null !== (eI = null === (AI = /^;?\s*\n/.exec(SI)) || void 0 === AI ? void 0 : AI[0]) && void 0 !== eI ? eI : "" === SI.trim() ? SI : "",
+         yV = null !== (FV = null === (kV = /^;?\s*\n/.exec(KV)) || void 0 === kV ? void 0 : kV[0]) && void 0 !== FV ? FV : "" === KV.trim() ? KV : "",
```

#### 918. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11421` → after: `L11465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11465) · [Before (L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11421)

```diff
-     const aI = null !== (AI = eI.find((II => II.topLevel && !II.isProperty))) && void 0 !== AI ? AI : eI.find((II => II.topLevel)),
+     const lV = null !== (kV = FV.find((VV => VV.topLevel && !VV.isProperty))) && void 0 !== kV ? kV : FV.find((VV => VV.topLevel)),
```

#### 919. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11424` → after: `L11468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11468) · [Before (L11424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11424)

```diff
-     return null !== (XI = void 0 !== SI && !eI.some((II => II.topLevel && II.name === KI)) ? SI : cI(II, KI)) && void 0 !== XI ? XI : SI
+     return null !== (iV = void 0 !== KV && !FV.some((VV => VV.topLevel && VV.name === fV)) ? KV : RV(VV, fV)) && void 0 !== iV ? iV : KV
```

#### 920. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11435` → after: `L11479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11479) · [Before (L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11435)

```diff
-     return II.slice(0, GI) + (0, aI.s)(II.slice(GI, eI.to), XI.trim(), (0, aI.n)(II.slice(eI.to))) + II.slice(eI.to)
+     return VV.slice(0, IV) + (0, lV.r)(VV.slice(IV, FV.to), iV.trim(), (0, lV.m)(VV.slice(FV.to))) + VV.slice(FV.to)
```

#### 921. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11448` → after: `L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11492) · [Before (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11448)

```diff
-     return fI && yI ? CI(II, SI, null !== vI && void 0 !== vI ? vI : fI, GI.functions, aI) : function(II, LI, eI, AI, aI) {
+     return yV && XV ? tV(VV, KV, null !== jV && void 0 !== jV ? jV : yV, IV.functions, lV) : function(VV, GV, FV, kV, lV) {
```

#### 922. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11464` → after: `L11508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11508) · [Before (L11464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11464)

```diff
-     return 0 === eI || "\n" === II[eI - 1] ? eI : LI
+     return 0 === FV || "\n" === VV[FV - 1] ? FV : GV
```

#### 923. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11469` → after: `L11513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11513) · [Before (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11469)

```diff
-     if ("" !== II.trim() && ("top" === AI || "start" === AI)) return `${eI.trim()}\n\n${II.replace(/^\s+/,"")}`;
+     if ("" !== VV.trim() && ("top" === kV || "start" === kV)) return `${FV.trim()}\n\n${VV.replace(/^\s+/,"")}`;
```

#### 924. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11471` → after: `L11515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11515) · [Before (L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11471)

```diff
-     return XI ? `${II.slice(0,XI.to)}\n\n${eI.trim()}${II.slice(XI.to)}` : JI(II, eI)
+     return iV ? `${VV.slice(0,iV.to)}\n\n${FV.trim()}${VV.slice(iV.to)}` : eV(VV, FV)
```

#### 925. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11477` → after: `L11521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11521) · [Before (L11477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11477)

```diff
- }, 54880: (II, LI, eI) => {
+ }, 54650: (VV, GV, FV) => {
```

#### 926. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11480` → after: `L11524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11524) · [Before (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11480)

```diff
-     i: () => pI,
+     g: () => wV,
```

#### 927. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11482-L11484` → after: `L11526-L11528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11526-L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11526-L11528) · [Before (L11482-L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11482-L11484)

```diff
-     n: () => cI,
-     p: () => HI,
-     s: () => vI
+     m: () => RV,
+     o: () => LV,
+     r: () => jV
```

#### 928. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11530-L11531` → after: `L11574-L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11574-L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11574-L11575) · [Before (L11530-L11531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11530-L11531)

```diff
-         return "" === aI ? AI : aI
-       }(II, aI) : null) && void 0 !== eI ? eI : II.trim()
+         return "" === lV ? kV : lV
+       }(VV, lV) : null) && void 0 !== FV ? FV : VV.trim()
```

#### 929. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11606` → after: `L11650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11650) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11606)

```diff
-       const eI = /\w/.test(LI[0]) && /\w/.test(null !== (JI = II[cI - 1]) && void 0 !== JI ? JI : "") || /\w/.test(null !== (BI = LI.at(-1)) && void 0 !== BI ? BI : "") && /\w/.test(null !== (hI = II[cI + LI.length]) && void 0 !== hI ? hI : "");
+       const FV = /\w/.test(GV[0]) && /\w/.test(null !== (eV = VV[RV - 1]) && void 0 !== eV ? eV : "") || /\w/.test(null !== (gV = GV.at(-1)) && void 0 !== gV ? gV : "") && /\w/.test(null !== (YV = VV[RV + GV.length]) && void 0 !== YV ? YV : "");
```

#### 930. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11616-L11617` → after: `L11660-L11661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11660-L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11660-L11661) · [Before (L11616-L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11616-L11617)

```diff
-       CI = null !== (eI = dI(SI)) && void 0 !== eI ? eI : (() => {
-         const II = zI.flatMap((II => Array.from(SI(II).matchAll(fI), (II => `"${II[2]}":`))));
+       tV = null !== (FV = OV(KV)) && void 0 !== FV ? FV : (() => {
+         const VV = oV.flatMap((VV => Array.from(KV(VV).matchAll(yV), (VV => `"${VV[2]}":`))));
```

#### 931. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11643` → after: `L11687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11687) · [Before (L11643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11643)

```diff
-     return null !== (LI = null === (eI = /^[ \t]*/.exec(II)) || void 0 === eI ? void 0 : eI[0]) && void 0 !== LI ? LI : ""
+     return null !== (GV = null === (FV = /^[ \t]*/.exec(VV)) || void 0 === FV ? void 0 : FV[0]) && void 0 !== GV ? GV : ""
```

#### 932. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11662` → after: `L11706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11706) · [Before (L11662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11662)

```diff
-       return (null !== (eI = null === (AI = II.replace(/\\`/g, "").match(/`/g)) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0) % 2 === 1 && (yI = !yI), XI || fI && LI !== uI ? II : function(II, LI, eI) {
+       return (null !== (FV = null === (kV = VV.replace(/\\`/g, "").match(/`/g)) || void 0 === kV ? void 0 : kV.length) && void 0 !== FV ? FV : 0) % 2 === 1 && (XV = !XV), iV || yV && GV !== dV ? VV : function(VV, GV, FV) {
```

#### 933. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11683` → after: `L11727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11727) · [Before (L11683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11683)

```diff
-       (null !== (KI = null === (SI = II.replace(/\\`/g, "").match(/`/g)) || void 0 === SI ? void 0 : SI.length) && void 0 !== KI ? KI : 0) % 2 === 1 && (aI = !aI);
+       (null !== (fV = null === (KV = VV.replace(/\\`/g, "").match(/`/g)) || void 0 === KV ? void 0 : KV.length) && void 0 !== fV ? fV : 0) % 2 === 1 && (lV = !lV);
```

#### 934. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11687-L11688` → after: `L11731-L11732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11731-L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11731-L11732) · [Before (L11687-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11687-L11688)

```diff
-       const TI = null !== (fI = XI.slice(LI + 1).find((II => "" !== II.trim()))) && void 0 !== fI ? fI : eI;
-       return /^(?:[([`+-]|\/(?![/*]))/.test(TI.trim()) ? II : II.slice(0, II.length - II.trimStart().length) + yI
+       const MV = null !== (yV = iV.slice(GV + 1).find((VV => "" !== VV.trim()))) && void 0 !== yV ? yV : FV;
+       return /^(?:[([`+-]|\/(?![/*]))/.test(MV.trim()) ? VV : VV.slice(0, VV.length - VV.trimStart().length) + XV
```

#### 935. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11690` → after: `L11734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11734) · [Before (L11690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11690)

```diff
-     return KI.trim() === II.trim() && LI.trim() !== II.trim() ? LI : KI
+     return fV.trim() === VV.trim() && GV.trim() !== VV.trim() ? GV : fV
```

#### 936. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11695` → after: `L11739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11739) · [Before (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11695)

```diff
-     return null !== (LI = II.split("\n").find((II => "" !== II.trim()))) && void 0 !== LI ? LI : ""
+     return null !== (GV = VV.split("\n").find((VV => "" !== VV.trim()))) && void 0 !== GV ? GV : ""
```

#### 937. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11702` → after: `L11746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11746) · [Before (L11702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11702)

```diff
-       eI.set(KI, (null !== (AI = eI.get(KI)) && void 0 !== AI ? AI : 0) + 1)
+       FV.set(fV, (null !== (kV = FV.get(fV)) && void 0 !== kV ? kV : 0) + 1)
```

#### 938. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11707` → after: `L11751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11751) · [Before (L11707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11707)

```diff
-       const II = null !== (aI = eI.get(KI)) && void 0 !== aI ? aI : 0;
+       const VV = null !== (lV = FV.get(fV)) && void 0 !== lV ? lV : 0;
```

#### 939. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11748` → after: `L11792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11792) · [Before (L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11748)

```diff
- }, 54917: (II, LI, eI) => {
+ }, 54680: (VV, GV, FV) => {
```

#### 940. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11750-L11753` → after: `L11794-L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11794-L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11794-L11796) · [Before (L11750-L11753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11750-L11753)

```diff
-     c: () => BI,
-     g: () => HI,
-     k: () => vI,
-     o: () => JI,
+     e: () => gV,
+     h: () => LV,
+     l: () => jV,
```

#### 941. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11755` → after: `L11798-L11799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11798-L11799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11798-L11799) · [Before (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11755)

```diff
-     s: () => AI.n
+     q: () => YV,
+     s: () => kV.l
```

#### 942. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11757-L11759` → after: `L11801-L11803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11801-L11803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11801-L11803) · [Before (L11757-L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11757-L11759)

```diff
-   var AI = eI(54925),
-     XI = eI(54934),
-     aI = eI(54909);
+   var kV = FV(54685),
+     iV = FV(54691),
+     lV = FV(54676);
```

#### 943. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11792` → after: `L11836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11836) · [Before (L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11792)

```diff
-     return (0, aI.d)(II.name).inputSchema.required.every((LI => void 0 !== II.args[LI]))
+     return (0, lV.c)(VV.name).inputSchema.required.every((GV => void 0 !== VV.args[GV]))
```

#### 944. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11797` → after: `L11841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11841) · [Before (L11797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11797)

```diff
-       XI = (0, AI.f)(LI);
+       iV = (0, kV.c)(GV);
```

#### 945. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11806` → after: `L11850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11850) · [Before (L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11806)

```diff
-     for (const aI of (0, XI.d)(LI)) eI.push(...aI((0, AI.e)(II, eI)));
+     for (const lV of (0, iV.f)(GV)) FV.push(...lV((0, kV.b)(VV, FV)));
```

#### 946. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11825` → after: `L11869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11869) · [Before (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11825)

```diff
-       if ("export_game" !== fI.name && "switch_to_world_code" !== fI.name && !(0, aI.h)(fI.name) && !II) AI.set(`${fI.name} ${null!==(XI=fI.args.path)&&void 0!==XI?XI:""} ${null!==(KI=fI.args.search)&&void 0!==KI?KI:""} ${null!==(SI=fI.args.name)&&void 0!==SI?SI:""}`, fI.source)
+       if ("export_game" !== yV.name && "switch_to_world_code" !== yV.name && !(0, lV.f)(yV.name) && !VV) kV.set(`${yV.name} ${null!==(iV=yV.args.path)&&void 0!==iV?iV:""} ${null!==(fV=yV.args.search)&&void 0!==fV?fV:""} ${null!==(KV=yV.args.name)&&void 0!==KV?KV:""}`, yV.source)
```

#### 947. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11855` → after: `L11899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11899) · [Before (L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11855)

```diff
- }, 54953: (II, LI, eI) => {
+ }, 54713: (VV, GV, FV) => {
```

#### 948. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11857` → after: `L11901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L11901) · [Before (L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L11857)

```diff
-     e: () => AI
+     d: () => kV
```

#### 949. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12266` → after: `L12310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12310) · [Before (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12266)

```diff
-     code: '// Ready-made abilities: setAbility(playerId, ability, value) changes how a player moves or how much health they have\n// (doubleJump, maxHealth, speed, jump, fallDamage), and applyBoost(playerId, effect, seconds, level) gives an effect\n// like "Speed" or "Jump Boost" … [truncated]
+     code: '// Ready-made abilities: setAbility(playerId, ability, value) changes how a player moves or how much health they have\n// (doubleJump, maxHealth, speed, jump, fallDamage), and applyBoost(playerId, effect, seconds, level) gives an effect\n// like "Speed" or "Jump Boost" … [truncated]
```

#### 950. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12454` → after: `L12498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12498) · [Before (L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12454)

```diff
- }, 54888: (II, LI, eI) => {
+ }, 54657: (VV, GV, FV) => {
```

#### 951. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12456` → after: `L12500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12500) · [Before (L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12456)

```diff
-     d: () => dI,
+     A: () => CV,
```

#### 952. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12458-L12460` → after: `L12502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12502) · [Before (L12458-L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12458-L12460)

```diff
-     h: () => DI,
-     k: () => GI,
-     l: () => BI,
+     i: () => fV,
```

#### 953. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12463` → after: `L12505-L12507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12505-L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12505-L12507) · [Before (L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12463)

```diff
-     s: () => OI
+     s: () => gV,
+     u: () => UV,
+     x: () => JV
```

#### 954. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12465` → after: `L12509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12509) · [Before (L12465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12465)

```diff
-   var AI = eI(54767),
+   var kV = FV(54545),
```

#### 955. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12467` → after: `L12511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12511) · [Before (L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12467)

```diff
-     aI = eI(7742);
+     lV = FV(7954);
```

#### 956. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12475` → after: `L12519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12519) · [Before (L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12475)

```diff
-         stopsWhen: II => `${II} !== undefined && ${II} !== false`,
+         stopsWhen: VV => `${VV} !== undefined && ${VV} !== false`,
```

#### 957. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12479` → after: `L12523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12523) · [Before (L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12479)

```diff
-         stopsWhen: II => `${II} === false || ${II} === null`,
+         stopsWhen: VV => `${VV} === false || ${VV} === null`,
```

#### 958. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12483` → after: `L12527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12527) · [Before (L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12483)

```diff
-         stopsWhen: II => `${II} === "preventDamage"`,
+         stopsWhen: VV => `${VV} === "preventDamage"`,
```

#### 959. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12496` → after: `L12540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12540) · [Before (L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12496)

```diff
-       hasErrors: (null !== (LI = null === AI || void 0 === AI ? void 0 : AI.length) && void 0 !== LI ? LI : 0) > 0
+       hasErrors: (null !== (GV = null === kV || void 0 === kV ? void 0 : kV.length) && void 0 !== GV ? GV : 0) > 0
```

#### 960. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12506` → after: `L12550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12550) · [Before (L12506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12506)

```diff
-       ly: II,
+       cX: VV,
```

#### 961. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12513` → after: `L12557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12557) · [Before (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12513)

```diff
-         ly: eI,
+         cX: FV,
```

#### 962. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12520` → after: `L12564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12564) · [Before (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12520)

```diff
-       ly: eI,
+       cX: FV,
```

#### 963. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12551` → after: `L12595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12595) · [Before (L12551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12551)

```diff
-           for (const KI of (null !== (aI = XI().getLeadingCommentRanges(II, eI.getFullStart())) && void 0 !== aI ? aI : []).reverse()) {
+           for (const fV of (null !== (lV = iV().getLeadingCommentRanges(VV, FV.getFullStart())) && void 0 !== lV ? lV : []).reverse()) {
```

#### 964. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12617` → after: `L12661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12661) · [Before (L12617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12617)

```diff
-     return /^\s*$/.test(XI) ? XI : `${null!==(eI=null===(AI=/^\s*/.exec(XI))||void 0===AI?void 0:AI[0])&&void 0!==eI?eI:""}\t`
+     return /^\s*$/.test(iV) ? iV : `${null!==(FV=null===(kV=/^\s*/.exec(iV))||void 0===kV?void 0:kV[0])&&void 0!==FV?FV:""}\t`
```

#### 965. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12626-L12627` → after: `L12670-L12671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12670-L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12670-L12671) · [Before (L12626-L12627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12626-L12627)

```diff
-       aI = /^[\w$"']+\s*:/.test(XI) && "" === II.slice(hI(II, LI.getStart(eI)), LI.getStart(eI)).trim() ? AI.replace(/^\s*/, "\t") : `\t${LI.getText(eI)},`;
-     return /,\s*(?:\/\/.*)?$/.test(aI) ? aI : aI.replace(/(\s*(?:\/\/.*)?)$/, ",$1")
+       lV = /^[\w$"']+\s*:/.test(iV) && "" === VV.slice(YV(VV, GV.getStart(FV)), GV.getStart(FV)).trim() ? kV.replace(/^\s*/, "\t") : `\t${GV.getText(FV)},`;
+     return /,\s*(?:\/\/.*)?$/.test(lV) ? lV : lV.replace(/(\s*(?:\/\/.*)?)$/, ",$1")
```

#### 966. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12650` → after: `L12694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12694) · [Before (L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12650)

```diff
-       SI = null !== (eI = KI[KI.length - 1]) && void 0 !== eI ? eI : aI[aI.length - 1];
+       KV = null !== (FV = fV[fV.length - 1]) && void 0 !== FV ? FV : lV[lV.length - 1];
```

#### 967. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12661` → after: `L12705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12705) · [Before (L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12661)

```diff
-     return 1 === GI.length ? TI : null
+     return 1 === IV.length ? MV : null
```

#### 968. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12672` → after: `L12716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12716) · [Before (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12672)

```diff
-       ly: TI
+       cX: MV
```

#### 969. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12681` → after: `L12725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12725) · [Before (L12681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12681)

```diff
-         for (let AI = LI; BI.has(eI); AI++) eI = `${II}${AI}`;
+         for (let kV = GV; gV.has(FV); kV++) FV = `${VV}${kV}`;
```

#### 970. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12689` → after: `L12733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12733) · [Before (L12689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12689)

```diff
-         JI.push(null === II ? "undefined" : `...${II}`);
+         eV.push(null === VV ? "undefined" : `...${VV}`);
```

#### 971. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12693` → after: `L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12737) · [Before (L12693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12693)

```diff
-         JI.push(null !== II && void 0 !== II ? II : "undefined");
+         eV.push(null !== VV && void 0 !== VV ? VV : "undefined");
```

#### 972. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12708` → after: `L12752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12752) · [Before (L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12708)

```diff
-           text: `(${[II.getText(LI),...dI].join(", ")})`
+           text: `(${[VV.getText(GV),...OV].join(", ")})`
```

#### 973. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12715` → after: `L12759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12759) · [Before (L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12715)

```diff
-           text: `${II}${dI.join(", ")}`
+           text: `${VV}${OV.join(", ")}`
```

#### 974. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12719-L12720` → after: `L12763-L12764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12763-L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12763-L12764) · [Before (L12719-L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12719-L12720)

```diff
-     const mI = `${aI}(${JI.join(", ")})`,
-       sI = zI(`${wI(GI)}Result`, 2),
+     const AV = `${lV}(${eV.join(", ")})`,
+       cV = oV(`${qV(IV)}Result`, 2),
```

#### 975. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12722` → after: `L12766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12766) · [Before (L12722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12722)

```diff
-       DI = SI.has(AI) ? [mI] : nI ? [`const ${sI} = ${mI}`, `if (${nI.stopsWhen(sI)}) return ${sI}`] : [`const ${sI} = ${mI}`],
+       DV = KV.has(kV) ? [AV] : mV ? [`const ${cV} = ${AV}`, `if (${mV.stopsWhen(cV)}) return ${cV}`] : [`const ${cV} = ${AV}`],
```

#### 976. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12737` → after: `L12781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12781) · [Before (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12737)

```diff
-               return XI().isIdentifier(AI) && LI.has(AI.text) && II.expression.getText(eI).startsWith(`${AI.text} `)
+               return iV().isIdentifier(kV) && GV.has(kV.text) && VV.expression.getText(FV).startsWith(`${kV.text} `)
```

#### 977. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12742` → after: `L12786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12786) · [Before (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12742)

```diff
-               text: `return ${sI}`
+               text: `return ${cV}`
```

#### 978. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12749` → after: `L12793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12793) · [Before (L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12749)

```diff
-                 text: `${AI.text} !== undefined ? ${AI.text} : ${sI}`
+                 text: `${kV.text} !== undefined ? ${kV.text} : ${cV}`
```

#### 979. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12759` → after: `L12803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12803) · [Before (L12759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12759)

```diff
-           AI = KI ? pI(II, KI.getStart(LI)) : `${II.slice(hI(II,TI.getStart(LI)),TI.getStart(LI)).replace(/\S.*$/,"")}\t`,
+           kV = fV ? wV(VV, fV.getStart(GV)) : `${VV.slice(YV(VV,MV.getStart(GV)),MV.getStart(GV)).replace(/\S.*$/,"")}\t`,
```

#### 980. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12761` → after: `L12805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12805) · [Before (L12761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12761)

```diff
-           aI = /^\s*$/.test(XI) ? `${AI}return ${sI}\n${XI}` : `\n${AI}return ${sI}\n`;
+           lV = /^\s*$/.test(iV) ? `${kV}return ${cV}\n${iV}` : `\n${kV}return ${cV}\n`;
```

#### 981. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12777` → after: `L12821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12821) · [Before (L12777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12777)

```diff
-       text: `\n${pI(II,ZI.getStart(LI))}${mI}`
+       text: `\n${wV(VV,EV.getStart(GV))}${AV}`
```

#### 982. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12781` → after: `L12825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12825) · [Before (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12781)

```diff
-         AI = eI ? pI(II, eI.getStart(LI)) : `${II.slice(hI(II,TI.getStart(LI)),TI.getStart(LI)).replace(/\S.*$/,"")}\t`,
+         kV = FV ? wV(VV, FV.getStart(GV)) : `${VV.slice(YV(VV,MV.getStart(GV)),MV.getStart(GV)).replace(/\S.*$/,"")}\t`,
```

#### 983. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12787` → after: `L12831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12831) · [Before (L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12787)

```diff
-         text: `\n${DI.map((II=>`${AI}${II}`)).join("\n")}${eI?aI?`\n${AI}`:"":"\n"}`
+         text: `\n${DV.map((VV=>`${kV}${VV}`)).join("\n")}${FV?lV?`\n${kV}`:"":"\n"}`
```

#### 984. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12792` → after: `L12836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12836) · [Before (L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12792)

```diff
-         XI = OI ? [`const ${AI} = ${HI.getText(LI)}`, `return ${AI} !== undefined ? ${AI} : ${sI}`] : [`return ${HI.getText(LI)}`];
+         iV = CV ? [`const ${kV} = ${LV.getText(GV)}`, `return ${kV} !== undefined ? ${kV} : ${cV}`] : [`return ${LV.getText(GV)}`];
```

#### 985. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12796` → after: `L12840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12840) · [Before (L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12796)

```diff
-         text: `{\n${[...DI,...XI].map((II=>`${eI}\t${II}`)).join("\n")}\n${eI}}`
+         text: `{\n${[...DV,...iV].map((VV=>`${FV}\t${VV}`)).join("\n")}\n${FV}}`
```

#### 986. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12807` → after: `L12851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12851) · [Before (L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12807)

```diff
-     return XI().isIdentifier(II) ? LI.has(II.text) ? II : null : XI().isConditionalExpression(II) ? FI(II.whenFalse, LI) : null
+     return iV().isIdentifier(VV) ? GV.has(VV.text) ? VV : null : iV().isConditionalExpression(VV) ? aV(VV.whenFalse, GV) : null
```

#### 987. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12820` → after: `L12864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12864) · [Before (L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12820)

```diff
-     return (0, aI.e)(null !== (AI = null === (XI = II.body) || void 0 === XI ? void 0 : XI.getText(LI)) && void 0 !== AI ? AI : "", new RegExp(`${eI}\\s*\\(`), aI.k).length > 0
+     return (0, lV.d)(null !== (kV = null === (iV = VV.body) || void 0 === iV ? void 0 : iV.getText(GV)) && void 0 !== kV ? kV : "", new RegExp(`${FV}\\s*\\(`), lV.k).length > 0
```

#### 988. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12828` → after: `L12872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12872) · [Before (L12828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12828)

```diff
-     } = eI, fI = null !== (AI = eI.overrides) && void 0 !== AI ? AI : new Set;
+     } = FV, yV = null !== (kV = FV.overrides) && void 0 !== kV ? kV : new Set;
```

#### 989. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12830` → after: `L12874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12874) · [Before (L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12830)

```diff
-       const II = `${KI?`${KI}\n`:""}${LI.trim()}\n`,
+       const VV = `${fV?`${fV}\n`:""}${GV.trim()}\n`,
```

#### 990. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12844` → after: `L12888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12888) · [Before (L12844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12844)

```diff
-           return (null !== (LI = null === eI || void 0 === eI ? void 0 : eI.properties) && void 0 !== LI ? LI : []).flatMap((II => {
+           return (null !== (GV = null === FV || void 0 === FV ? void 0 : FV.properties) && void 0 !== GV ? GV : []).flatMap((VV => {
```

#### 991. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12903` → after: `L12947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12947) · [Before (L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12903)

```diff
-               return XI().isPropertyAssignment(II) && void 0 !== eI ? `\t${II.name.getText(LI)}: ${eI},` : `\t${II.getText(LI)},`
+               return iV().isPropertyAssignment(VV) && void 0 !== FV ? `\t${VV.name.getText(GV)}: ${FV},` : `\t${VV.getText(GV)},`
```

#### 992. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12909` → after: `L12953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12953) · [Before (L12909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12909)

```diff
-                 text: `{\n${[...II,...yI].join("\n")}\n}`
+                 text: `{\n${[...VV,...XV].join("\n")}\n}`
```

#### 993. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12924` → after: `L12968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12968) · [Before (L12924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12924)

```diff
-             text: `${yI.join("\n")}\n`
+             text: `${XV.join("\n")}\n`
```

#### 994. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12938` → after: `L12982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12982) · [Before (L12938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12938)

```diff
-             text: `${CI?",":""}\n${yI.join("\n")}\n`
+             text: `${tV?",":""}\n${XV.join("\n")}\n`
```

#### 995. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12955` → after: `L12999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L12999) · [Before (L12955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12955)

```diff
-           text: `${XI}${LI.slice(NI.from,NI.to)}\n\n`
+           text: `${iV}${GV.slice(JV.from,JV.to)}\n\n`
```

#### 996. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12966` → after: `L13010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13010) · [Before (L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12966)

```diff
-         lI.push(0 === lI.length ? II : `${XI}${II}`), jI.push(eI)
+         BV.push(0 === BV.length ? VV : `${iV}${VV}`), uV.push(FV)
```

#### 997. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12982` → after: `L13026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13026) · [Before (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12982)

```diff
-         const fI = `${wI(aI)}${CI(LI)}`,
+         const yV = `${qV(lV)}${tV(GV)}`,
```

#### 998. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12990` → after: `L13034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13034) · [Before (L12990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12990)

```diff
-         const cI = UI(vI.ly).map(((II, LI) => null !== II && void 0 !== II ? II : `arg${LI}`));
+         const RV = TV(jV.cX).map(((VV, GV) => null !== VV && void 0 !== VV ? VV : `arg${GV}`));
```

#### 999. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12992-L12994` → after: `L13036-L13038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13036-L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13036-L13038) · [Before (L12992-L12994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12992-L12994)

```diff
-           const II = `${fI}(${cI.join(", ")})`,
-             eI = `${wI(aI)}Result`;
-           QI(`function ${LI}(${cI.join(", ")}) {\n\t${SI.has(LI)?II:`const ${eI} = ${II}\n\treturn ${eI}`}\n}`, -1), DI.push(LI), WI.add(LI);
+           const VV = `${yV}(${RV.join(", ")})`,
+             FV = `${qV(lV)}Result`;
+           rV(`function ${GV}(${RV.join(", ")}) {\n\t${KV.has(GV)?VV:`const ${FV} = ${VV}\n\treturn ${FV}`}\n}`, -1), DV.push(GV), pV.add(GV);
```

#### 1000. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L12997` → after: `L13041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13041) · [Before (L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L12997)

```diff
-         nI(KI.ly, uI.file, fI) || (FI.push(...sI(II, uI.file, KI, LI, fI, cI, aI, !0 === eI.runsLast)), OI.push(LI));
+         mV(fV.cX, dV.file, yV) || (aV.push(...cV(VV, dV.file, fV, GV, yV, RV, lV, !0 === FV.runsLast)), CV.push(GV));
```

#### 1001. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13009` → after: `L13053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13053) · [Before (L13009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13009)

```diff
-       iI = `${""===II?"":`${II}\n\n`}${KI?`${KI}\n`:""}${lI.join("")}\n`
+       ZV = `${""===VV?"":`${VV}\n\n`}${fV?`${fV}\n`:""}${BV.join("")}\n`
```

#### 1002. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13038` → after: `L13082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13082) · [Before (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13038)

```diff
- }, 54960: (II, LI, eI) => {
+ }, 54727: (VV, GV, FV) => {
```

#### 1003. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13040` → after: `L13084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13084) · [Before (L13040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13040)

```diff
-     b: () => KI,
+     d: () => fV,
```

#### 1004. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13044` → after: `L13088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13088) · [Before (L13044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13044)

```diff
-     j: () => yI,
+     l: () => XV,
```

#### 1005. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13047-L13049` → after: `L13091-L13093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13091-L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13091-L13093) · [Before (L13047-L13049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13047-L13049)

```diff
-   var AI = eI(54902),
-     XI = eI(54953),
-     aI = eI(54946);
+   var kV = FV(54671),
+     iV = FV(54713),
+     lV = FV(54707);
```

#### 1006. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13064-L13067` → after: `L13108-L13111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13108-L13111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13108-L13111) · [Before (L13064-L13067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13064-L13067)

```diff
-     if ("all" === eI.list) return [...aI.N];
-     const XI = (0, aI.w)(II, 4);
-     if (!(!fI(LI) && (SI.test(II) || (0, AI.c)(II)))) return XI;
-     const KI = aI.N.filter((II => "game" === II.kind && !XI.includes(II)));
+     if ("all" === FV.list) return [...lV.K];
+     const iV = (0, lV.u)(VV, 4);
+     if (!(!yV(GV) && (KV.test(VV) || (0, kV.d)(VV)))) return iV;
+     const fV = lV.K.filter((VV => "game" === VV.kind && !iV.includes(VV)));
```

#### 1007. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13072` → after: `L13116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13116) · [Before (L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13072)

```diff
-     return "never" !== eI.offer && ("always" === eI.offer || ((0, aI.w)(II, 1).length > 0 || (0, AI.c)(II) || !fI(LI) && SI.test(II)))
+     return "never" !== FV.offer && ("always" === FV.offer || ((0, lV.u)(VV, 1).length > 0 || (0, kV.d)(VV) || !yV(GV) && KV.test(VV)))
```

#### 1008. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13076-L13079` → after: `L13120-L13123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13120-L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13120-L13123) · [Before (L13076-L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13076-L13079)

```diff
-     const AI = LI ? `\nOther kinds of game have prefabs too: look them up with list_prefabs (${[...aI.F.keys()].join(", ")}).` : "";
-     if (0 === II.length) return LI ? `## Prefabs (ready-made games)${AI}` : "";
-     const XI = eI && II.includes(eI) ? `\nThis request fits ${eI.name}: put it in with use_prefab, then change only what the request wants differently: what it already does needs no code of yours (its sidebar is the text on the right of the screen).\n${(0,aI.l)(eI,!1)}` : "";
-     return `## Prefabs: ready-made games and features to start from (use_prefab)\n${II.map(aI.K).join("\n")}${XI}${AI}`
+     const kV = GV ? `\nOther kinds of game have prefabs too: look them up with list_prefabs (${[...lV.D.keys()].join(", ")}).` : "";
+     if (0 === VV.length) return GV ? `## Prefabs (ready-made games)${kV}` : "";
+     const iV = FV && VV.includes(FV) ? `\nThis request fits ${FV.name}: put it in with use_prefab, then change only what the request wants differently: what it already does needs no code of yours (its sidebar is the text on the right of the screen).\n${(0,lV.i)(FV,!1)}` : "";
+     return `## Prefabs: ready-made games and features to start from (use_prefab)\n${VV.map(lV.H).join("\n")}${iV}${kV}`
```

#### 1009. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13083` → after: `L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13127) · [Before (L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13083)

```diff
-     const LI = (0, aI.w)(II, 1)[0];
+     const GV = (0, lV.u)(VV, 1)[0];
```

#### 1010. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13085-L13086` → after: `L13129-L13130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13129-L13130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13129-L13130) · [Before (L13085-L13086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13085-L13086)

```diff
-     const eI = (0, aI.e)((0, aI.E)(LI)).text;
-     return `## Tested code for this kind of game (${LI.title})\nThis code works. Start from it: put it in the file, keeping what the file already has, and change what the request needs. Change settings in its CONFIG.\n\`\`\`js\n${eI}\`\`\``
+     const FV = (0, lV.d)((0, lV.z)(GV)).text;
+     return `## Tested code for this kind of game (${GV.title})\nThis code works. Start from it: put it in the file, keeping what the file already has, and change what the request needs. Change settings in its CONFIG.\n\`\`\`js\n${FV}\`\`\``
```

#### 1011. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13090` → after: `L13134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13134) · [Before (L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13090)

```diff
-     return `## Ready-made functions (call them by name, without api. and without writing them: their code is added to the file by itself; get_docs shows one)\n${XI.e.map((II=>II.signature)).join(", ")}`
+     return `## Ready-made functions (call them by name, without api. and without writing them: their code is added to the file by itself; get_docs shows one)\n${iV.d.map((VV=>VV.signature)).join(", ")}`
```

#### 1012. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13092` → after: `L13136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13136) · [Before (L13092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13092)

```diff
- }, 54946: (II, LI, eI) => {
+ }, 54707: (VV, GV, FV) => {
```

#### 1013. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13094` → after: `L13138-L13139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13138-L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13138-L13139) · [Before (L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13094)

```diff
-     e: () => sI,
+     d: () => cV,
+     h: () => pV,
```

#### 1014. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13098-L13101` → after: `L13143-L13147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13143-L13147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13143-L13147) · [Before (L13098-L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13098-L13101)

```diff
-     q: () => FI,
-     s: () => MI,
-     w: () => ZI,
-     A: () => DI,
+     r: () => UV,
+     u: () => EV,
+     y: () => DV,
+     z: () => oV,
+     D: () => eV,
```

#### 1015. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L13103-L13106` → after: `L13149-L13150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR13149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L13149-L13150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L13149-L13150) · [Before (L13103-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L13103-L13106)

```diff
-     F: () => JI,
-     J: () => jI,
-     K: () => OI,
-     N: () => cI
+     H: () => CV,
+     K: () => RV
```

#### 1016. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15251` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15295) · [Before (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15251)

```diff
-       about: "true: a player can type /fly to switch their own flying on or off (flying is creative mode, so they can build freely too)"
+       about: "true: a player can type /fly to switch their own flying on or off"
```

#### 1017. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15253` → after: `L15297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15297) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15253)

```diff
-     code: '// Abilities: every player gets the powers in CONFIG when they join and again after they respawn. A setting left at\n// its normal value (jumpBoost 1, speedBoost 1, lowGravity 1, maxHealth 100) is not touched. /fly switches flying on or off.\nconst flying = {}\nlet fly … [truncated]
+     code: '// Abilities: every player gets the powers in CONFIG when they join and again after they respawn. A setting left at\n// its normal value (jumpBoost 1, speedBoost 1, lowGravity 1, maxHealth 100) is not touched. /fly switches flying on or off.\nconst flying = {}\nlet fly … [truncated]
```

#### 1018. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15258` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15302) · [Before (L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15258)

```diff
-     setup: "Flying uses creative mode, so a player who is flying can also place blocks freely: turn off block changes in the world if they shouldn't build."
+     setup: "Nothing to build."
```

#### 1019. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15343-L15345` → after: `L15387-L15389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15387-L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15387-L15389) · [Before (L15343-L15345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15343-L15345)

```diff
-   var XI = eI(54953),
-     aI = eI(54888),
-     KI = eI(54767),
+   var iV = FV(54713),
+     lV = FV(54657),
+     fV = FV(54545),
```

#### 1020. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15352` → after: `L15396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15396) · [Before (L15352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15352)

```diff
-     } = (0, aI.k)(`(${II})`), AI = LI.statements[0];
+     } = (0, lV.q)(`(${VV})`), kV = GV.statements[0];
```

#### 1021. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15390` → after: `L15434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15434) · [Before (L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15390)

```diff
-     }(LI.startsWith("{") ? LI : `{${LI}}`);
+     }(GV.startsWith("{") ? GV : `{${GV}}`);
```

#### 1022. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15401` → after: `L15445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15445) · [Before (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15401)

```diff
-       if (XI && aI > 0) XI[1] += `\n${LI}`;
+       if (iV && lV > 0) iV[1] += `\n${GV}`;
```

#### 1023. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15408` → after: `L15452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15452) · [Before (L15408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15408)

```diff
-       aI = Math.max(0, aI + (null !== (GI = null === (uI = eI.match(/[[{(]/g)) || void 0 === uI ? void 0 : uI.length) && void 0 !== GI ? GI : 0) - (null !== (yI = null === (HI = eI.match(/[\]})]/g)) || void 0 === HI ? void 0 : HI.length) && void 0 !== yI ? yI : 0))
+       lV = Math.max(0, lV + (null !== (IV = null === (dV = FV.match(/[[{(]/g)) || void 0 === dV ? void 0 : dV.length) && void 0 !== IV ? IV : 0) - (null !== (XV = null === (LV = FV.match(/[\]})]/g)) || void 0 === LV ? void 0 : LV.length) && void 0 !== XV ? XV : 0))
```

#### 1024. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15422` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15466) · [Before (L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15422)

```diff
-       problem: `${II.key} must be a plain value like ${II.value}, not ${LI}`
+       problem: `${VV.key} must be a plain value like ${VV.value}, not ${GV}`
```

#### 1025. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15425` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15469) · [Before (L15425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15425)

```diff
-       problem: `${II.key} must be a number, like ${II.value}`
+       problem: `${VV.key} must be a number, like ${VV.value}`
```

#### 1026. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15428` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15472) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15428)

```diff
-       problem: `${II.key} must be true or false`
+       problem: `${VV.key} must be true or false`
```

#### 1027. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15433` → after: `L15477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15477) · [Before (L15433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15433)

```diff
-       problem: `${II.key} must be a position [x, y, z], like ${"null"===II.value?"[0, 10, 0]":II.value}`
+       problem: `${VV.key} must be a position [x, y, z], like ${"null"===VV.value?"[0, 10, 0]":VV.value}`
```

#### 1028. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15436` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15480) · [Before (L15436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15436)

```diff
-       problem: `${II.key} must be a list in [ ], like ${II.value}`
+       problem: `${VV.key} must be a list in [ ], like ${VV.value}`
```

#### 1029. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15464` → after: `L15508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15508) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15464)

```diff
-             KI = aI ? HI.get(null !== (LI = yI(aI.initializer)) && void 0 !== LI ? LI : "") : void 0;
+             fV = lV ? LV.get(null !== (GV = XV(lV.initializer)) && void 0 !== GV ? GV : "") : void 0;
```

#### 1030. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15473` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15517) · [Before (L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15473)

```diff
-         const II = null !== (cI = yI(SI)) && void 0 !== cI ? cI : "",
+         const VV = null !== (RV = XV(KV)) && void 0 !== RV ? RV : "",
```

#### 1031. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15477-L15479` → after: `L15521-L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15521-L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15521-L15523) · [Before (L15477-L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15477-L15479)

```diff
-           const LI = XI.named ? `item: ${JSON.stringify(XI.item)}` : `item: ${JSON.stringify(XI.item)}, name: ${JSON.stringify(II)}`;
-           uI.unshift(`"${II}" isn't an item, so it is a ${XI.item}${XI.named?"":` named "${II}"`}`), GI = `${GI.slice(0,XI.property.getStart()-fI)}${LI}${GI.slice(XI.property.getEnd()-fI)}`
-         } else null === LI ? TI.unshift(`"${II}"`) : LI !== II && (uI.unshift(`"${II}" is "${LI}"`), GI = `${GI.slice(0,SI.getStart()-fI)}${JSON.stringify(LI)}${GI.slice(SI.getEnd()-fI)}`)
+           const GV = iV.named ? `item: ${JSON.stringify(iV.item)}` : `item: ${JSON.stringify(iV.item)}, name: ${JSON.stringify(VV)}`;
+           dV.unshift(`"${VV}" isn't an item, so it is a ${iV.item}${iV.named?"":` named "${VV}"`}`), IV = `${IV.slice(0,iV.property.getStart()-yV)}${GV}${IV.slice(iV.property.getEnd()-yV)}`
+         } else null === GV ? MV.unshift(`"${VV}"`) : GV !== VV && (dV.unshift(`"${VV}" is "${GV}"`), IV = `${IV.slice(0,KV.getStart()-yV)}${JSON.stringify(GV)}${IV.slice(KV.getEnd()-yV)}`)
```

#### 1032. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15482` → after: `L15526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15526) · [Before (L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15482)

```diff
-         problem: `${TI.join(", ")} ${1===TI.length?"item"===eI?"isn't an":"isn't a":"aren't"} ${eI} name${1===TI.length?"":"s"}, so ${II.key} kept ${II.value}`
+         problem: `${MV.join(", ")} ${1===MV.length?"item"===FV?"isn't an":"isn't a":"aren't"} ${FV} name${1===MV.length?"":"s"}, so ${VV.key} kept ${VV.value}`
```

#### 1033. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15494` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15538) · [Before (L15494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15494)

```diff
-         problem: `${II.key} must be text in quotes, like ${II.value}`
+         problem: `${VV.key} must be text in quotes, like ${VV.value}`
```

#### 1034. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15499` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15543) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15499)

```diff
-           problem: `"${LI}" isn't ${"item"===II.kind?"an":"a"} ${II.kind} name, so ${II.key} kept ${II.value}`
+           problem: `"${GV}" isn't ${"item"===VV.kind?"an":"a"} ${VV.kind} name, so ${VV.key} kept ${VV.value}`
```

#### 1035. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15503` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15547) · [Before (L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15503)

```diff
-           fixed: `"${LI}" is "${AI}"`
+           fixed: `"${GV}" is "${kV}"`
```

#### 1036. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15533` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15577) · [Before (L15533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15533)

```diff
-     return null !== (LI = cI.find((II => BI(II.name) === eI || BI(II.title) === eI))) && void 0 !== LI ? LI : null
+     return null !== (GV = RV.find((VV => gV(VV.name) === FV || gV(VV.title) === FV))) && void 0 !== GV ? GV : null
```

#### 1037. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15538` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15582) · [Before (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15538)

```diff
-     return null !== (LI = XI.e.find((LI => LI.name === II))) && void 0 !== LI ? LI : null
+     return null !== (GV = iV.d.find((GV => GV.name === VV))) && void 0 !== GV ? GV : null
```

#### 1038. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15545` → after: `L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15589) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15545)

```diff
-       return 0 === II.length ? "" : `const CONFIG = {\n${II.map((II=>{var eI;return`\t${II.key}: ${null!==(eI=LI.get(II.key))&&void 0!==eI?eI:II.value}, // ${II.about}`})).join("\n")}\n}`
+       return 0 === VV.length ? "" : `const CONFIG = {\n${VV.map((VV=>{var FV;return`\t${VV.key}: ${null!==(FV=GV.get(VV.key))&&void 0!==FV?FV:VV.value}, // ${VV.about}`})).join("\n")}\n}`
```

#### 1039. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15547` → after: `L15591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15591) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15547)

```diff
-     return `${""===eI?"":`${eI}\n\n`}${II.code.trim()}\n`
+     return `${""===FV?"":`${FV}\n\n`}${VV.code.trim()}\n`
```

#### 1040. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15557` → after: `L15601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15601) · [Before (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15557)

```diff
-           for (const II of null !== (aI = XI.uses) && void 0 !== aI ? aI : []) {
+           for (const VV of null !== (lV = iV.uses) && void 0 !== lV ? lV : []) {
```

#### 1041. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15573` → after: `L15617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15617) · [Before (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15573)

```diff
-       AI = new RegExp(`function ${LI.name}\\s*\\([^)]*\\)\\s*\\{`).exec(II);
+       kV = new RegExp(`function ${GV.name}\\s*\\([^)]*\\)\\s*\\{`).exec(VV);
```

#### 1042. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15579` → after: `L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15623) · [Before (L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15579)

```diff
-     if (!(0, aI.q)(II)) return {
+     if (!(0, lV.x)(VV)) return {
```

#### 1043. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15586-L15587` → after: `L15630-L15631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15630-L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15630-L15631) · [Before (L15586-L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15586-L15587)

```diff
-       const II = (0, aI.s)(eI),
-         KI = [...(0, aI.m)(eI)].filter((AI => {
+       const VV = (0, lV.A)(FV),
+         fV = [...(0, lV.u)(FV)].filter((kV => {
```

#### 1044. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15593` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15637) · [Before (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15593)

```diff
-         const fI = (0, aI.h)(eI, LI.code, {
+         const yV = (0, lV.m)(FV, GV.code, {
```

#### 1045. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15597` → after: `L15641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15641) · [Before (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15597)

```diff
-         fI && fI.text !== eI && (eI = fI.text, SI = !0, II.has(LI.name) || AI.push(...XI.e.filter((II => II.group === LI.group && KI.includes(II.name))).map((II => II.name))))
+         yV && yV.text !== FV && (FV = yV.text, KV = !0, VV.has(GV.name) || kV.push(...iV.d.filter((VV => VV.group === GV.group && fV.includes(VV.name))).map((VV => VV.name))))
```

#### 1046. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15610` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15654) · [Before (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15610)

```diff
-       error: `There is no prefab called ${LI}. The prefabs are: ${cI.map((II=>II.name)).join(", ")}.`
+       error: `There is no prefab called ${GV}. The prefabs are: ${RV.map((VV=>VV.name)).join(", ")}.`
```

#### 1047. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15615` → after: `L15659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15659) · [Before (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15615)

```diff
-     const eI = [...(0, aI.s)(LI.code)].filter((II => "CONFIG" !== II && !(0, aI.e)(II)));
+     const FV = [...(0, lV.A)(GV.code)].filter((VV => "CONFIG" !== VV && !(0, lV.i)(VV)));
```

#### 1048. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15617` → after: `L15661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15661) · [Before (L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15617)

```diff
-     const AI = (0, aI.q)(II) ? (0, aI.s)(II) : new Set;
+     const kV = (0, lV.x)(VV) ? (0, lV.A)(VV) : new Set;
```

#### 1049. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15639` → after: `L15683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15683) · [Before (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15639)

```diff
-     for (const AI of dI((0, aI.m)(II.code)))
+     for (const kV of OV((0, lV.u)(VV.code)))
```

#### 1050. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15654` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15698) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15654)

```diff
-             XI.push(`${II.name} has no setting ${SI}`);
+             iV.push(`${VV.name} has no setting ${KV}`);
```

#### 1051. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15671` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15715) · [Before (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15671)

```diff
-       fI = (0, aI.h)(II, zI({
+       yV = (0, lV.m)(VV, oV({
```

#### 1052. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15677` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15721) · [Before (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15677)

```diff
-         heading: "" === II.trim() ? void 0 : `// ---- ${LI.title} (ready-made) ----`
+         heading: "" === VV.trim() ? void 0 : `// ---- ${GV.title} (ready-made) ----`
```

#### 1053. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15680` → after: `L15724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15724) · [Before (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15680)

```diff
-       error: (0, aI.q)(II) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
+       error: (0, lV.x)(VV) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
```

#### 1054. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15694` → after: `L15738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15738) · [Before (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15694)

```diff
-     return `- ${II.name}: ${II.summary}. Settings: ${II.settings.map((II=>II.key)).join(", ")}`
+     return `- ${VV.name}: ${VV.summary}. Settings: ${VV.settings.map((VV=>VV.key)).join(", ")}`
```

#### 1055. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15699` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15743) · [Before (L15699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15699)

```diff
-     const eI = null !== (LI = null === II || void 0 === II ? void 0 : II.trim().toLowerCase()) && void 0 !== LI ? LI : "",
+     const FV = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.trim().toLowerCase()) && void 0 !== GV ? GV : "",
```

#### 1056. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15702-L15703` → after: `L15746-L15747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15746-L15747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15746-L15747) · [Before (L15702-L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15702-L15703)

```diff
-       KI = AI ? XI.e.filter((II => II.category === AI)) : [];
-     return `${AI?`Prefabs for ${JI.get(AI)}:`:""===eI||"all"===eI?"Every prefab:":`There is no category ${II}. Every prefab:`}\n${aI.length>0?aI.map(OI).join("\n"):"(none yet)"}${KI.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${KI.map((II= … [truncated]
+       fV = kV ? iV.d.filter((VV => VV.category === kV)) : [];
+     return `${kV?`Prefabs for ${eV.get(kV)}:`:""===FV||"all"===FV?"Every prefab:":`There is no category ${VV}. Every prefab:`}\n${lV.length>0?lV.map(CV).join("\n"):"(none yet)"}${fV.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${fV.map((VV= … [truncated]
```

#### 1057. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15708-L15711` → after: `L15752-L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15752-L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15752-L15755) · [Before (L15708-L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15708-L15711)

```diff
-     const AI = [...II.settings, ...nI(II)].map((II => `- ${II.key} (${II.kind}, default ${II.value}): ${II.about}`)).join("\n"),
-       XI = null !== (eI = II.changeable) && void 0 !== eI && eI.length ? `\nFunctions to replace by name for a game of their own:\n${II.changeable.map((II=>`- ${II.name}: ${II.about}`)).join("\n")}` : "",
-       aI = LI ? `\nIts code, as it goes in with the default settings:\n${zI(II)}` : "";
-     return `${II.name} (${II.title}): ${II.summary}.\nHow it plays: ${II.howItPlays}\nSettings:\n${AI}${XI}${II.setup?`\nThe creator sets up: ${II.setup}`:""}${aI}`
+     const kV = [...VV.settings, ...mV(VV)].map((VV => `- ${VV.key} (${VV.kind}, default ${VV.value}): ${VV.about}`)).join("\n"),
+       iV = null !== (FV = VV.changeable) && void 0 !== FV && FV.length ? `\nFunctions to replace by name for a game of their own:\n${VV.changeable.map((VV=>`- ${VV.name}: ${VV.about}`)).join("\n")}` : "",
+       lV = GV ? `\nIts code, as it goes in with the default settings:\n${oV(VV)}` : "";
+     return `${VV.name} (${VV.title}): ${VV.summary}.\nHow it plays: ${VV.howItPlays}\nSettings:\n${kV}${iV}${VV.setup?`\nThe creator sets up: ${VV.setup}`:""}${lV}`
```

#### 1058. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15719` → after: `L15763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15763) · [Before (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15719)

```diff
-       AI = ` ${II.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
+       kV = ` ${VV.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
```

#### 1059. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15721-L15722` → after: `L15765-L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15765-L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15765-L15766) · [Before (L15721-L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15721-L15722)

```diff
-       const LI = II.keywords.map((II => II.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((II => II.includes(" ") ? AI.includes(` ${II} `) : eI.has(II))),
-         XI = Math.min(...LI.map((II => AI.indexOf(` ${II} `))));
+       const GV = VV.keywords.map((VV => VV.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((VV => VV.includes(" ") ? kV.includes(` ${VV} `) : FV.has(VV))),
+         iV = Math.min(...GV.map((VV => kV.indexOf(` ${VV} `))));
```

#### 1060. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15732-L15733` → after: `L15776-L15777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15776-L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15776-L15777) · [Before (L15732-L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15732-L15733)

```diff
-     const II = XI.e.map((II => `## ${II.name}\nReady-made function (${II.category}): call it as it is, without api. and without writing it; its code is added to the file by itself.\n${II.about}\n\nUsage: \`${II.signature}\`\n\n\`\`\`js\n${II.example}\n\`\`\``)),
-       LI = cI.map((II => `## ${II.name}\nPrefab (${II.kind}, ${II.category}): put in with use_prefab. ${NI(II,!1)}`));
+     const VV = iV.d.map((VV => `## ${VV.name}\nReady-made function (${VV.category}): call it as it is, without api. and without writing it; its code is added to the file by itself.\n${VV.about}\n\nUsage: \`${VV.signature}\`\n\n\`\`\`js\n${VV.example}\n\`\`\``)),
+       GV = RV.map((VV => `## ${VV.name}\nPrefab (${VV.kind}, ${VV.category}): put in with use_prefab. ${JV(VV,!1)}`));
```

#### 1061. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15735-L15736` → after: `L15779-L15780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15779-L15780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15779-L15780) · [Before (L15735-L15736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15735-L15736)

```diff
-       helpers: `# Ready-made functions\n\n${II.join("\n\n")}\n`,
-       prefabs: `# Prefabs\n\n${LI.join("\n\n")}\n`
+       helpers: `# Ready-made functions\n\n${VV.join("\n\n")}\n`,
+       prefabs: `# Prefabs\n\n${GV.join("\n\n")}\n`
```

#### 1062. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15739` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15783) · [Before (L15739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15739)

```diff
- }, 54897: (II, LI, eI) => {
+ }, 54669: (VV, GV, FV) => {
```

#### 1063. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15741` → after: `L15785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15785) · [Before (L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15741)

```diff
-     b: () => JI,
+     e: () => eV,
```

#### 1064. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15743` → after: `L15787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15787) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15743)

```diff
-     i: () => HI,
+     g: () => LV,
```

#### 1065. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15745` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15789) · [Before (L15745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15745)

```diff
-     n: () => XI,
+     l: () => iV,
```

#### 1066. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15747` → after: `L15791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15791) · [Before (L15747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15747)

```diff
-     t: () => yI
+     r: () => XV
```

#### 1067. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15749` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15793) · [Before (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15749)

```diff
-   var AI = eI(54876);
+   var kV = FV(54644);
```

#### 1068. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15760` → after: `L15804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15804) · [Before (L15760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15760)

```diff
-       LI = `${II.slice(0,Math.max(II.lastIndexOf(" "),aI/2)).trimEnd()}\u2026`
+       GV = `${VV.slice(0,Math.max(VV.lastIndexOf(" "),lV/2)).trimEnd()}\u2026`
```

#### 1069. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15777` → after: `L15821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15821) · [Before (L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15777)

```diff
-         const LI = (0, AI.h)(II),
+         const GV = (0, kV.g)(VV),
```

#### 1070. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15797` → after: `L15841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15841) · [Before (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15797)

```diff
-       for (const aI of (0, AI.y)(KI)) LI.has(aI) ? eI.add(aI) : XI.add(aI);
+       for (const lV of (0, kV.t)(fV)) GV.has(lV) ? FV.add(lV) : iV.add(lV);
```

#### 1071. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15799` → after: `L15843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15843) · [Before (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15799)

```diff
-         SI = II.length > 0 || !/\bplayerCommand\b/.test(KI) ? II : [KI];
+         KV = VV.length > 0 || !/\bplayerCommand\b/.test(fV) ? VV : [fV];
```

#### 1072. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15801` → after: `L15845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15845) · [Before (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15801)

```diff
-         for (const II of LI.matchAll(GI)) aI.add(`/${II[1].split(/\s/)[0]}`)
+         for (const VV of GV.matchAll(IV)) lV.add(`/${VV[1].split(/\s/)[0]}`)
```

#### 1073. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15844` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15888) · [Before (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15844)

```diff
-     return `When: ${II.replace(/^on/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}`
+     return `When: ${VV.replace(/^on/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}`
```

#### 1074. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15848` → after: `L15892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15892) · [Before (L15848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15848)

```diff
-     return [II.callbacks.length > 0 ? `Callbacks: ${II.callbacks.join(", ")}` : "", II.commands.length > 0 ? `Commands: ${II.commands.join(", ")}` : "", II.functions.length > 0 ? `Functions: ${II.functions.join(", ")}` : ""].filter((II => "" !== II)).join("\n")
+     return [VV.callbacks.length > 0 ? `Callbacks: ${VV.callbacks.join(", ")}` : "", VV.commands.length > 0 ? `Commands: ${VV.commands.join(", ")}` : "", VV.functions.length > 0 ? `Functions: ${VV.functions.join(", ")}` : ""].filter((VV => "" !== VV)).join("\n")
```

#### 1075. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15856` → after: `L15900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15900) · [Before (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15856)

```diff
-       this.store = II, this.signal = LI, this.my = new Map
+       this.store = VV, this.signal = GV, this.tX = new Map
```

#### 1076. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15864` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15908) · [Before (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15864)

```diff
-           return null !== (eI = await this.read(II)) && void 0 !== eI ? eI : LI
+           return null !== (FV = await this.read(VV)) && void 0 !== FV ? FV : GV
```

#### 1077. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15866-L15867` → after: `L15910-L15911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15910-L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15910-L15911) · [Before (L15866-L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15866-L15867)

```diff
-         this.my.set(II, AI), AI.then(LI)
-       }))) && void 0 !== eI ? eI : () => {}
+         this.tX.set(VV, kV), kV.then(GV)
+       }))) && void 0 !== FV ? FV : () => {}
```

#### 1078. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15873` → after: `L15917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15917) · [Before (L15873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15873)

```diff
-       return this.update(II, (II => II.includes(LI) || II.length >= XI ? II : [...II, LI]))
+       return this.update(VV, (VV => VV.includes(GV) || VV.length >= iV ? VV : [...VV, GV]))
```

#### 1079. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15885` → after: `L15929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15929) · [Before (L15885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15885)

```diff
-         const aI = LI(null !== (AI = await this.read(II)) && void 0 !== AI ? AI : eI);
+         const lV = GV(null !== (kV = await this.read(VV)) && void 0 !== kV ? kV : FV);
```

#### 1080. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15888` → after: `L15932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15932) · [Before (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15888)

```diff
-       this.my.set(II, AI);
+       this.tX.set(VV, kV);
```

#### 1081. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15896-L15897` → after: `L15940-L15941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15940-L15941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15940-L15941) · [Before (L15896-L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15896-L15897)

```diff
-       let LI = this.my.get(II);
-       return LI || (LI = this.read(II).then((II => null !== II && void 0 !== II ? II : [])), this.my.set(II, LI)), LI
+       let GV = this.tX.get(VV);
+       return GV || (GV = this.read(VV).then((VV => null !== VV && void 0 !== VV ? VV : [])), this.tX.set(VV, GV)), GV
```

#### 1082. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15900` → after: `L15944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15944) · [Before (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15900)

```diff
-       return `worldCodeAiNotes:${II}`
+       return `worldCodeAiNotes:${VV}`
```

#### 1083. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15903` → after: `L15947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15947) · [Before (L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15903)

```diff
- }, 54902: (II, LI, eI) => {
+ }, 54671: (VV, GV, FV) => {
```

#### 1084. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15907` → after: `L15950-L15951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15950-L15951) · [Before (L15907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15907)

```diff
-     h: () => GI
+     f: () => yV,
+     g: () => IV
```

#### 1085. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15917-L15918` → after: `L15961-L15962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15961-L15962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15961-L15962) · [Before (L15917-L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15917-L15918)

```diff
-       XI = new Set((null !== (LI = II.match(aI)) && void 0 !== LI ? LI : []).map((II => II.toLowerCase().replace(/s$/, "")))).size,
-       SI = (null !== (eI = II.match(KI)) && void 0 !== eI ? eI : []).length;
+       iV = new Set((null !== (GV = VV.match(lV)) && void 0 !== GV ? GV : []).map((VV => VV.toLowerCase().replace(/s$/, "")))).size,
+       KV = (null !== (FV = VV.match(fV)) && void 0 !== FV ? FV : []).length;
```

#### 1086. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15923-L15924` → after: `L15967-L15968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15967-L15968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15967-L15968) · [Before (L15923-L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15923-L15924)

```diff
-     const LI = II.split(/\n|\|/).map((II => II.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((II => "" !== II)).slice(0, AI).map((II => II.length > XI ? `${II.slice(0,XI-1).trimEnd()}\u2026` : II));
-     return LI.length >= 2 ? LI : []
+     const GV = VV.split(/\n|\|/).map((VV => VV.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((VV => "" !== VV)).slice(0, kV).map((VV => VV.length > iV ? `${VV.slice(0,iV-1).trimEnd()}\u2026` : VV));
+     return GV.length >= 2 ? GV : []
```

#### 1087. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15928-L15929` → after: `L15972-L15973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15972-L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15972-L15973) · [Before (L15928-L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15928-L15929)

```diff
-     const eI = II.map(((II, eI) => `${eI+1}. ${II}${eI<LI?" (built)":""}`)).join("\n");
-     return `Build step ${LI+1} of our plan now: ${II[LI]}\nThe whole plan:\n${eI}\nBuild only step ${LI+1}, keeping what earlier steps built, so I can try it before the next.`
+     const FV = VV.map(((VV, FV) => `${FV+1}. ${VV}${FV<GV?" (built)":""}`)).join("\n");
+     return `Build step ${GV+1} of our plan now: ${VV[GV]}\nThe whole plan:\n${FV}\nBuild only step ${GV+1}, keeping what earlier steps built, so I can try it before the next.`
```

#### 1088. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15931` → after: `L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15975) · [Before (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15931)

```diff
- }, 54862: (II, LI, eI) => {
+ }, 54622: (VV, GV, FV) => {
```

#### 1089. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15933-L15937` → after: `L15977-L15980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15977-L15980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15977-L15980) · [Before (L15933-L15937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15933-L15937)

```diff
-     B: () => wI,
-     e: () => DI,
-     f: () => sI,
-     i: () => lI,
-     k: () => dI,
+     d: () => DV,
+     g: () => cV,
+     j: () => BV,
+     l: () => OV,
```

#### 1090. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15941` → after: `L15985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15985) · [Before (L15941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15941)

```diff
-     y: () => pI
+     x: () => qV
```

#### 1091. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15943-L15950` → after: `L15987-L15994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15987-L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15987-L15994) · [Before (L15943-L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15943-L15950)

```diff
-   var AI = eI(2017),
-     XI = eI(54868),
-     aI = eI(42623),
-     KI = eI(54902),
-     SI = eI(54955),
-     fI = eI(54909),
-     GI = eI(54960),
-     uI = eI(54946);
+   var kV = FV(2128),
+     iV = FV(54630),
+     lV = FV(42615),
+     fV = FV(54671),
+     KV = FV(54718),
+     yV = FV(54676),
+     IV = FV(54727),
+     dV = FV(54707);
```

#### 1092. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15958` → after: `L16002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16002) · [Before (L15958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15958)

```diff
-     cI = II => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engine  … [truncated]
+     RV = VV => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engine  … [truncated]
```

#### 1093. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15960` → after: `L16004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16004) · [Before (L15960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15960)

```diff
-     BI = II => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to coding … [truncated]
+     gV = VV => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to coding … [truncated]
```

#### 1094. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15970` → after: `L16014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16014) · [Before (L15970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15970)

```diff
-   const zI = `You looked at World Code: its files are below, their paths starting ${aI.k}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${aI. … [truncated]
+   const oV = `You looked at World Code: its files are below, their paths starting ${lV.j}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${lV. … [truncated]
```

#### 1095. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15980` → after: `L16024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16024) · [Before (L15980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15980)

```diff
-       callStyle: CI = (0, SI.y)(eI),
+       callStyle: tV = (0, KV.z)(FV),
```

#### 1096. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15984-L15985` → after: `L16028-L16029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16028-L16029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16028-L16029) · [Before (L15984-L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15984-L15985)

```diff
-     const UI = LI ? aI.b : mI,
-       sI = LI ? `${aI.k}index.js` : UI,
+     const TV = GV ? lV.e : AV,
+       cV = GV ? `${lV.j}index.js` : TV,
```

#### 1097. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15989-L16004` → after: `L16033-L16048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16033-L16048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16033-L16048) · [Before (L15989-L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L15989-L16004)

```diff
-       nI = FI("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${WI("edit_c … [truncated]
-       DI = FI("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world a … [truncated]
-       OI = FI("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a na … [truncated]
-       MI = FI("edit_file") ? `\nFor a file longer than ${vI} characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${WI("edit_file … [truncated]
-       NI = LI ? `2. Then give the whole new code with a write_file call, exactly like this:\n${WI("write_file",{path:UI,why:"what the change does",content:hI.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${WI("write_file … [truncated]
-       ZI = LI ? "" : ` If there is no code yet, write it in ${UI}.`,
-       jI = WI("switch_to_world_code", {}),
-       QI = LI ? cI ? `\n${zI}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is n … [truncated]
-       iI = dI && FI("use_prefab") && pI.length >= 2,
-       VI = iI ? pI.slice(0, 3).map((II => II.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
-       EI = iI ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
-       xI = FI("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or asking  … [truncated]
-       YI = FI("plan") ? `\n${"deepseek"===eI?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, the  … [truncated]
-       rI = null !== (GI = pI[0]) && void 0 !== GI ? GI : (0, uI.n)("parkour"),
-       RI = (null !== (yI = null === rI || void 0 === rI ? void 0 : rI.settings) && void 0 !== yI ? yI : []).slice(0, 2).map((II => `${II.key}: ${II.value}`)).join("\n");
-     return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from w … [truncated]
+       mV = aV("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${pV("edit_c … [truncated]
+       DV = aV("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world a … [truncated]
+       CV = aV("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a na … [truncated]
+       UV = aV("edit_file") ? `\nFor a file longer than ${jV} characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${pV("edit_file … [truncated]
+       JV = GV ? `2. Then give the whole new code with a write_file call, exactly like this:\n${pV("write_file",{path:TV,why:"what the change does",content:YV.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${pV("write_file … [truncated]
+       EV = GV ? "" : ` If there is no code yet, write it in ${TV}.`,
+       uV = pV("switch_to_world_code", {}),
+       rV = GV ? RV ? `\n${oV}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is n … [truncated]
+       ZV = OV && aV("use_prefab") && wV.length >= 2,
+       WV = ZV ? wV.slice(0, 3).map((VV => VV.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
+       vV = ZV ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
+       SV = aV("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or asking  … [truncated]
+       PV = aV("plan") ? `\n${"deepseek"===FV?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, the  … [truncated]
+       HV = null !== (IV = wV[0]) && void 0 !== IV ? IV : (0, dV.l)("parkour"),
+       nV = (null !== (XV = null === HV || void 0 === HV ? void 0 : HV.settings) && void 0 !== XV ? XV : []).slice(0, 2).map((VV => `${VV.key}: ${VV.value}`)).join("\n");
+     return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from w … [truncated]
```

#### 1098. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16006` → after: `L16050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16050) · [Before (L16006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16006)

```diff
-       aI ? `The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to ${XI.g}.` : "Most requests need no look-up: only look  … [truncated]
+       lV ? `The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to ${iV.g}.` : "Most requests need no look-up: only look  … [truncated]
```

#### 1099. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16009` → after: `L16053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16053) · [Before (L16009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16009)

```diff
-       SI.join("\n")
+       KV.join("\n")
```

#### 1100. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16011` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16055) · [Before (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16011)

```diff
-     `}(II,WI,JI)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't a … [truncated]
+     `}(VV,pV,eV)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't a … [truncated]
```

#### 1101. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16014-L16015` → after: `L16058-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16058-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16058-L16059) · [Before (L16014-L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16014-L16015)

```diff
-   function CI(II, LI, eI) {
-     return Object.keys(II).filter((II => !eI || !(0, aI.d)(II))).sort(((II, eI) => (eI === LI ? 1 : 0) - (II === LI ? 1 : 0) || II.localeCompare(eI)))
+   function tV(VV, GV, FV) {
+     return Object.keys(VV).filter((VV => !FV || !(0, lV.h)(VV))).sort(((VV, FV) => (FV === GV ? 1 : 0) - (VV === GV ? 1 : 0) || VV.localeCompare(FV)))
```

#### 1102. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16018-L16021` → after: `L16062-L16065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16062-L16065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16062-L16065) · [Before (L16018-L16021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16018-L16021)

```diff
-   function wI(II, LI, eI) {
-     var AI;
-     const XI = CI(II, LI, eI);
-     return null !== LI && XI.includes(LI) ? LI : null !== (AI = XI[0]) && void 0 !== AI ? AI : null
+   function qV(VV, GV, FV) {
+     var kV;
+     const iV = tV(VV, GV, FV);
+     return null !== GV && iV.includes(GV) ? GV : null !== (kV = iV[0]) && void 0 !== kV ? kV : null
```

#### 1103. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16024-L16025` → after: `L16068-L16069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16068-L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16068-L16069) · [Before (L16024-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16024-L16025)

```diff
-   function mI(II) {
-     return II.includes("index.ts") ? "index.ts" : "index.js"
+   function AV(VV) {
+     return VV.includes("index.ts") ? "index.ts" : "index.js"
```

#### 1104. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16028-L16030` → after: `L16072-L16074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16072-L16074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16072-L16074) · [Before (L16028-L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16028-L16030)

```diff
-   function UI(II) {
-     const LI = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${mI(II)}`;
-     return `Only ${LI} runs by itself: another file runs when ${LI} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${LI}.\n`
+   function TV(VV) {
+     const GV = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${AV(VV)}`;
+     return `Only ${GV} runs by itself: another file runs when ${GV} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${GV}.\n`
```

#### 1105. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16033-L16034` → after: `L16077-L16078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16077-L16078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16077-L16078) · [Before (L16033-L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16033-L16034)

```diff
-   function sI(II, LI) {
-     var eI;
+   function cV(VV, GV) {
+     var FV;
```

#### 1106. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16036-L16041` → after: `L16080-L16085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16080-L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16080-L16085) · [Before (L16036-L16041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16036-L16041)

```diff
-       files: AI,
-       activePath: XI
-     } = II, aI = !0 === II.codeBlock, KI = CI(AI, XI, aI);
-     if (0 === KI.length || KI.every((II => "" === AI[II].trim()))) return aI ? "There is no code yet: the code block is empty." : KI.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
-     const fI = null !== (eI = wI(AI, XI, aI)) && void 0 !== eI ? eI : KI[0];
-     return `${KI.length>1?`Their files:\n${KI.map((II=>{const LI=""===(eI=AI[II])?0:eI.replace(/\n$/,"").split("\n").length;var eI;return`- ${II}: ${1===LI?"1 line":`${LI} lines`}${II===fI?" (open in the editor, its code below)":""}`})).join("\n")}\n${aI?"":UI(KI)}\n`:""}${(0,SI. … [truncated]
+       files: kV,
+       activePath: iV
+     } = VV, lV = !0 === VV.codeBlock, fV = tV(kV, iV, lV);
+     if (0 === fV.length || fV.every((VV => "" === kV[VV].trim()))) return lV ? "There is no code yet: the code block is empty." : fV.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
+     const yV = null !== (FV = qV(kV, iV, lV)) && void 0 !== FV ? FV : fV[0];
+     return `${fV.length>1?`Their files:\n${fV.map((VV=>{const GV=""===(FV=kV[VV])?0:FV.replace(/\n$/,"").split("\n").length;var FV;return`- ${VV}: ${1===GV?"1 line":`${GV} lines`}${VV===yV?" (open in the editor, its code below)":""}`})).join("\n")}\n${lV?"":TV(fV)}\n`:""}${(0,KV. … [truncated]
```

#### 1107. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16044-L16045` → after: `L16088-L16089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16088-L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16088-L16089) · [Before (L16044-L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16044-L16045)

```diff
-   function WI(II) {
-     var LI, eI, AI;
+   function pV(VV) {
+     var GV, FV, kV;
```

#### 1108. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16047-L16087` → after: `L16091-L16131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16091-L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16091-L16131) · [Before (L16047-L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16047-L16087)

```diff
-       codeBlock: !0 === II.codeBlock,
-       hasCode: "" !== (null !== (LI = II.files[null !== (eI = II.activePath) && void 0 !== eI ? eI : ""]) && void 0 !== LI ? LI : "").trim(),
-       hasBigFile: Object.values(II.files).some((II => II.length > vI)),
-       wantsExport: (0, SI.x)(II.request),
-       canAsk: !0 === II.canAsk,
-       canRemember: !0 === (null === (AI = II.about) || void 0 === AI ? void 0 : AI.canRemember),
-       isBigRequest: (0, KI.c)(II.request),
-       canLookUp: !0 === II.canLookUp,
-       hasOtherFiles: Object.keys(II.files).length > 1,
-       hasErrors: II.errors.length > 0,
-       canChangeWorldCode: !0 === II.canChangeWorldCode,
-       hasWorldCodeFiles: Object.keys(II.files).some(aI.d),
-       addsToEntryFile: !0 === II.addsToEntryFile,
-       offersPrefabs: (0, GI.f)(II.request, II.files, FI(II)),
-       listsPrefabs: FI(II).categories,
-       looksUpDocs: !0 === II.looksUpDocs
- ... (25 more removed lines; see GitHub link above)
+       codeBlock: !0 === VV.codeBlock,
+       hasCode: "" !== (null !== (GV = VV.files[null !== (FV = VV.activePath) && void 0 !== FV ? FV : ""]) && void 0 !== GV ? GV : "").trim(),
+       hasBigFile: Object.values(VV.files).some((VV => VV.length > jV)),
+       wantsExport: (0, KV.y)(VV.request),
+       canAsk: !0 === VV.canAsk,
+       canRemember: !0 === (null === (kV = VV.about) || void 0 === kV ? void 0 : kV.canRemember),
+       isBigRequest: (0, fV.d)(VV.request),
+       canLookUp: !0 === VV.canLookUp,
+       hasOtherFiles: Object.keys(VV.files).length > 1,
+       hasErrors: VV.errors.length > 0,
+       canChangeWorldCode: !0 === VV.canChangeWorldCode,
+       hasWorldCodeFiles: Object.keys(VV.files).some(lV.h),
+       addsToEntryFile: !0 === VV.addsToEntryFile,
+       offersPrefabs: (0, IV.f)(VV.request, VV.files, aV(VV)),
+       listsPrefabs: aV(VV).categories,
+       looksUpDocs: !0 === VV.looksUpDocs
+ ... (25 more added lines; see GitHub link above)
```

#### 1109. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16089-L16090` → after: `L16133-L16134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16133-L16134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16133-L16134) · [Before (L16089-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16089-L16090)

```diff
-         docsInTurn: JI = !1,
-         gH: hI = !1
+         docsInTurn: eV = !1,
+         Kj: YV = !1
```

#### 1110. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16092-L16107` → after: `L16136-L16151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16136-L16151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16136-L16151) · [Before (L16092-L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16092-L16107)

```diff
-     const pI = "deepseek" === vI.format,
-       zI = Object.values(LI.files).join("\n"),
-       CI = LI.history.slice(-2).map((II => II.text)).join("\n"),
-       wI = `${LI.request}\n${CI}\n${LI.errors.join("\n")}`,
-       mI = !0 === LI.looksUpDocs,
-       UI = mI && !0 === LI.canLookUp ? [] : II.find(wI, zI, TI),
-       DI = II.matchItemAndBlockNames(wI, HI),
-       OI = !0 === LI.codeBlock,
-       MI = OI ? "myId" : "playerId",
-       NI = lI(LI, vI.format),
-       ZI = NI.some((II => "use_prefab" === II.name)),
-       jI = !ZI || pI && !0 !== WI(LI).offersPrefabs ? [] : (0, GI.n)(LI.request, LI.files, FI(LI)),
-       QI = ZI ? (0, GI.j)(jI, FI(LI).categories, (0, uI.w)(LI.request, 1)[0]) : "",
-       iI = OI || !0 !== FI(LI).inlineCode ? "" : (0, GI.i)(LI.request),
-       VI = [UI.length > 0 ? `## Docs for this request\n${UI.map((II=>II.text)).join("\n\n")}` : "", DI.length > 0 ? `## Exact item and block names that match the request\n${DI.join(", ")}` : ""].filter((II => "" !== II)),
-       EI = [OI ? BI(mI) : cI(mI), ...mI ? [] : [OI ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${II.index("callback")}` : `## Callbacks (all of them)\n${II.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${II. … [truncated]
+     const wV = "deepseek" === jV.format,
+       oV = Object.values(GV.files).join("\n"),
+       tV = GV.history.slice(-2).map((VV => VV.text)).join("\n"),
+       qV = `${GV.request}\n${tV}\n${GV.errors.join("\n")}`,
+       AV = !0 === GV.looksUpDocs,
+       TV = AV && !0 === GV.canLookUp ? [] : VV.find(qV, oV, MV),
+       DV = VV.matchItemAndBlockNames(qV, LV),
+       CV = !0 === GV.codeBlock,
+       UV = CV ? "myId" : "playerId",
+       JV = BV(GV, jV.format),
+       EV = JV.some((VV => "use_prefab" === VV.name)),
+       uV = !EV || wV && !0 !== pV(GV).offersPrefabs ? [] : (0, IV.n)(GV.request, GV.files, aV(GV)),
+       rV = EV ? (0, IV.l)(uV, aV(GV).categories, (0, dV.u)(GV.request, 1)[0]) : "",
+       ZV = CV || !0 !== aV(GV).inlineCode ? "" : (0, IV.i)(GV.request),
+       WV = [TV.length > 0 ? `## Docs for this request\n${TV.map((VV=>VV.text)).join("\n\n")}` : "", DV.length > 0 ? `## Exact item and block names that match the request\n${DV.join(", ")}` : ""].filter((VV => "" !== VV)),
+       vV = [CV ? gV(AV) : RV(AV), ...AV ? [] : [CV ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${VV.index("callback")}` : `## Callbacks (all of them)\n${VV.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${VV. … [truncated]
```

#### 1111. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16114-L16120` → after: `L16158-L16164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16158-L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16158-L16164) · [Before (L16114-L16120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16114-L16120)

```diff
-         hasWorldCodeFiles: !0 === WI(LI).hasWorldCodeFiles,
-         hasLookedUp: (null !== (eI = null === (AI = LI.lookups) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0) > 0,
-         movesToWorldCode: !0 === LI.canChangeWorldCode,
-         listedPrefabs: jI,
-         guidesToPrefabs: !0 === FI(LI).guide
-       })].filter((II => "" !== II)).join("\n\n"),
-       xI = [{
+         hasWorldCodeFiles: !0 === pV(GV).hasWorldCodeFiles,
+         hasLookedUp: (null !== (FV = null === (kV = GV.lookups) || void 0 === kV ? void 0 : kV.length) && void 0 !== FV ? FV : 0) > 0,
+         movesToWorldCode: !0 === GV.canChangeWorldCode,
+         listedPrefabs: uV,
+         guidesToPrefabs: !0 === aV(GV).guide
+       })].filter((VV => "" !== VV)).join("\n\n"),
+       SV = [{
```

#### 1112. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16122` → after: `L16166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16166) · [Before (L16122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16122)

```diff
-         content: (0, SI.e)(EI, NI, vI.format, vI.nativeTools)
+         content: (0, KV.c)(vV, JV, jV.format, jV.nativeTools)
```

#### 1113. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16124-L16127` → after: `L16168-L16171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16168-L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16168-L16171) · [Before (L16124-L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16124-L16127)

```diff
-     if (!pI)
-       for (const SI of LI.history) xI.push({
-         role: SI.role,
-         content: SI.text
+     if (!wV)
+       for (const KV of GV.history) SV.push({
+         role: KV.role,
+         content: KV.text
```

#### 1114. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16129-L16136` → after: `L16173-L16180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16173-L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16173-L16180) · [Before (L16129-L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16129-L16136)

```diff
-     const YI = pI && !hI && LI.history.length > 0 ? `Earlier in this chat:\n${LI.history.map((II=>`${"user"===II.role?"They asked":"You answered"}: ${II.text}`)).join("\n")}\n\n` : "",
-       rI = null !== (XI = LI.about) && void 0 !== XI && XI.notes.length ? `AI notes (notes they kept):\n${LI.about.notes.map((II=>`- ${II}`)).join("\n")}\n\n` : "",
-       RI = null !== (aI = LI.about) && void 0 !== aI && aI.outline ? `Outline of their code:\n${LI.about.outline}\n\n` : "",
-       qI = LI.errors.length > 0 ? `\n\nErrors their world showed recently:\n${LI.errors.slice(-5).join("\n")}` : "",
-       tI = null === (KI = LI.failedEdits) || void 0 === KI || !KI.length || pI && hI ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,SI.n)(LI.failedEdits,vI.format)}`,
-       gI = [...JI ? VI : [], ...pI ? [QI, iI] : []].filter((II => "" !== II)).map((II => `${II}\n\n`)).join(""),
-       PI = null === (fI = LI.lookups) || void 0 === fI || !fI.length || pI && hI ? "" : `\n\nWhat you looked up for this request:\n${(0,SI.t)(LI.lookups,vI.format)}`;
-     return xI.push({
+     const PV = wV && !YV && GV.history.length > 0 ? `Earlier in this chat:\n${GV.history.map((VV=>`${"user"===VV.role?"They asked":"You answered"}: ${VV.text}`)).join("\n")}\n\n` : "",
+       HV = null !== (iV = GV.about) && void 0 !== iV && iV.notes.length ? `AI notes (notes they kept):\n${GV.about.notes.map((VV=>`- ${VV}`)).join("\n")}\n\n` : "",
+       nV = null !== (lV = GV.about) && void 0 !== lV && lV.outline ? `Outline of their code:\n${GV.about.outline}\n\n` : "",
+       xV = GV.errors.length > 0 ? `\n\nErrors their world showed recently:\n${GV.errors.slice(-5).join("\n")}` : "",
+       sV = null === (fV = GV.failedEdits) || void 0 === fV || !fV.length || wV && YV ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,KV.o)(GV.failedEdits,jV.format)}`,
+       NV = [...eV ? WV : [], ...wV ? [rV, ZV] : []].filter((VV => "" !== VV)).map((VV => `${VV}\n\n`)).join(""),
+       zV = null === (yV = GV.lookups) || void 0 === yV || !yV.length || wV && YV ? "" : `\n\nWhat you looked up for this request:\n${(0,KV.t)(GV.lookups,jV.format)}`;
+     return SV.push({
```

#### 1115. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16139-L16152` → after: `L16183-L16196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16183-L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16183-L16196) · [Before (L16139-L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16139-L16152)

```diff
-     }), xI
-   }
- }, 54955: (II, LI, eI) => {
-   eI.d(LI, {
-     e: () => HI,
-     f: () => yI,
-     i: () => BI,
-     m: () => TI,
-     n: () => hI,
-     r: () => JI,
-     t: () => cI,
-     v: () => GI,
-     x: () => fI,
-     y: () => vI
+     }), SV
+   }
+ }, 54718: (VV, GV, FV) => {
+   FV.d(GV, {
+     c: () => LV,
+     g: () => XV,
+     k: () => gV,
+     m: () => MV,
+     o: () => YV,
+     p: () => eV,
+     t: () => RV,
+     w: () => IV,
+     y: () => yV,
+     z: () => jV
```

#### 1116. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16154-L16158` → after: `L16198-L16202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16198-L16202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16198-L16202) · [Before (L16154-L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16154-L16158)

```diff
-   var AI = eI(54934),
-     XI = eI(42623),
-     aI = eI(54909);
-   const KI = 7,
-     SI = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
+   var kV = FV(54691),
+     iV = FV(42615),
+     lV = FV(54676);
+   const fV = 7,
+     KV = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
```

#### 1117. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16160-L16161` → after: `L16204-L16205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16204-L16205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16204-L16205) · [Before (L16160-L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16160-L16161)

```diff
-   function fI(II) {
-     return SI.test(II)
+   function yV(VV) {
+     return KV.test(VV)
```

#### 1118. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16164-L16168` → after: `L16208-L16212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16208-L16212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16208-L16212) · [Before (L16164-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16164-L16168)

```diff
-   function GI(II) {
-     const LI = (II.hasCode || II.hasBigFile) && !II.codeBlock || !0 === II.hasWorldCodeFiles || !0 === II.addsToEntryFile,
-       eI = !0 === II.canLookUp,
-       AI = II.codeBlock && !0 === II.canChangeWorldCode && !0 !== II.hasWorldCodeFiles && eI,
-       XI = {
+   function IV(VV) {
+     const GV = (VV.hasCode || VV.hasBigFile) && !VV.codeBlock || !0 === VV.hasWorldCodeFiles || !0 === VV.addsToEntryFile,
+       FV = !0 === VV.canLookUp,
+       kV = VV.codeBlock && !0 === VV.canChangeWorldCode && !0 !== VV.hasWorldCodeFiles && FV,
+       iV = {
```

#### 1119. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16170-L16171` → after: `L16214-L16215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16214-L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16214-L16215) · [Before (L16170-L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16170-L16171)

```diff
-         edit_file: II.hasBigFile,
-         replace_function: LI,
+         edit_file: VV.hasBigFile,
+         replace_function: GV,
```

#### 1120. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16173-L16190` → after: `L16217-L16234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16217-L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16217-L16234) · [Before (L16173-L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16173-L16190)

```diff
-         add_world_code: II.codeBlock && !0 !== II.hasWorldCodeFiles,
-         edit_code_in_place: II.hasCode,
-         export_game: II.wantsExport,
-         switch_to_world_code: II.codeBlock,
-         ask_creator: II.canAsk,
-         remember: !0 === II.canRemember && !II.codeBlock,
-         plan: !0 === II.isBigRequest && II.canAsk && !II.codeBlock,
-         view_file: eI && !0 === II.hasOtherFiles && !II.codeBlock,
-         view_world_code: AI,
-         view_chunk: eI,
-         view_game_state: eI,
-         get_docs: eI,
-         fetch_url: eI && !0 === II.looksUpDocs,
-         find_names: eI,
-         view_errors: eI && !0 === II.hasErrors,
-         use_prefab: !0 === II.offersPrefabs && !II.codeBlock,
- ... (2 more removed lines; see GitHub link above)
+         add_world_code: VV.codeBlock && !0 !== VV.hasWorldCodeFiles,
+         edit_code_in_place: VV.hasCode,
+         export_game: VV.wantsExport,
+         switch_to_world_code: VV.codeBlock,
+         ask_creator: VV.canAsk,
+         remember: !0 === VV.canRemember && !VV.codeBlock,
+         plan: !0 === VV.isBigRequest && VV.canAsk && !VV.codeBlock,
+         view_file: FV && !0 === VV.hasOtherFiles && !VV.codeBlock,
+         view_world_code: kV,
+         view_chunk: FV,
+         view_game_state: FV,
+         get_docs: FV,
+         fetch_url: FV && !0 === VV.looksUpDocs,
+         find_names: FV,
+         view_errors: FV && !0 === VV.hasErrors,
+         use_prefab: !0 === VV.offersPrefabs && !VV.codeBlock,
+ ... (2 more added lines; see GitHub link above)
```

#### 1121. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16192-L16194` → after: `L16236-L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16236-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16236-L16238) · [Before (L16192-L16194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16192-L16194)

```diff
-     let SI = aI.n.filter((II => XI[II.name]));
-     for (const fI of ["remember", "plan"]) SI.filter((II => !(0, aI.h)(II.name))).length > KI && (SI = SI.filter((II => II.name !== fI)));
-     return SI
+     let KV = lV.q.filter((VV => iV[VV.name]));
+     for (const yV of ["remember", "plan"]) KV.filter((VV => !(0, lV.f)(VV.name))).length > fV && (KV = KV.filter((VV => VV.name !== yV)));
+     return KV
```

#### 1122. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16196` → after: `L16240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16240) · [Before (L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16196)

```diff
-   const uI = {
+   const dV = {
```

#### 1123. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16201-L16203` → after: `L16245-L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16245-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16245-L16247) · [Before (L16201-L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16201-L16203)

```diff
-   function yI(II) {
-     const LI = uI[II ? "codeBlock" : "worldCode"];
-     return aI.n.filter((II => LI.has(II.name)))
+   function XV(VV) {
+     const GV = dV[VV ? "codeBlock" : "worldCode"];
+     return lV.q.filter((VV => GV.has(VV.name)))
```

#### 1124. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16206-L16207` → after: `L16250-L16251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16250-L16251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16250-L16251) · [Before (L16206-L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16206-L16207)

```diff
-   function TI(II, LI, eI) {
-     return AI.g[II].formatCall(LI, eI)
+   function MV(VV, GV, FV) {
+     return kV.h[VV].formatCall(GV, FV)
```

#### 1125. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16210-L16211` → after: `L16254-L16255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16254-L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16254-L16255) · [Before (L16210-L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16210-L16211)

```diff
-   function HI(II, LI, eI, XI) {
-     return AI.g[eI].declareTools(II, LI, XI)
+   function LV(VV, GV, FV, iV) {
+     return kV.h[FV].declareTools(VV, GV, iV)
```

#### 1126. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16214-L16215` → after: `L16258-L16259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16258-L16259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16258-L16259) · [Before (L16214-L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16214-L16215)

```diff
-   function vI(II) {
-     return AI.g[II].callStyle
+   function jV(VV) {
+     return kV.h[VV].callStyle
```

#### 1127. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16218-L16219` → after: `L16262-L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16262-L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16262-L16263) · [Before (L16218-L16219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16218-L16219)

```diff
-   function cI(II, LI) {
-     return II.map((II => AI.g[LI].lookupResult(II.tool, II.about, II.text))).join("\n\n")
+   function RV(VV, GV) {
+     return VV.map((VV => kV.h[GV].lookupResult(VV.tool, VV.about, VV.text))).join("\n\n")
```

#### 1128. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16222-L16223` → after: `L16266-L16267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16266-L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16266-L16267) · [Before (L16222-L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16222-L16223)

```diff
-   function JI(II, LI, eI, XI) {
-     return LI.map((LI => AI.g[XI].fileResult(LI, II[LI], LI === eI))).join("\n\n")
+   function eV(VV, GV, FV, iV) {
+     return GV.map((GV => kV.h[iV].fileResult(GV, VV[GV], GV === FV))).join("\n\n")
```

#### 1129. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16226-L16234` → after: `L16270-L16278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16270-L16278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16270-L16278) · [Before (L16226-L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16226-L16234)

```diff
-   function BI(II) {
-     const LI = null === II.path ? II.tool : `${II.tool} ${II.path}`;
-     var eI;
-     if ("prefab" === II.reason) return `${LI}: ${null!==(eI=II.detail)&&void 0!==eI?eI:"the prefab couldn't go in."} Nothing changed.`;
-     if ("missingArgs" === II.reason) return `${LI}: the call was missing an argument it needs, so nothing changed.`;
-     if ("placeholder" === II.reason) return "write_file" === II.tool ? `${LI}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${LI}: the code had a line standing in for code left out ("// ... exist … [truncated]
-     if ("unread" === II.reason) return `${LI}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==II.path&&(0,XI.d)(II.path)?"view_world_code":"view_file"} shows.`;
-     if ("brokenCode" === II.reason) return `${LI}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
-     return `${LI}: search matched nothing in the file, so nothing changed. ${II.closest?`The closest lines (${II.closest.line}-${II.closest.lastLine}) are:\n${II.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${II.functions.length>0?`, or use replace_f … [truncated]
+   function gV(VV) {
+     const GV = null === VV.path ? VV.tool : `${VV.tool} ${VV.path}`;
+     var FV;
+     if ("prefab" === VV.reason) return `${GV}: ${null!==(FV=VV.detail)&&void 0!==FV?FV:"the prefab couldn't go in."} Nothing changed.`;
+     if ("missingArgs" === VV.reason) return `${GV}: the call was missing an argument it needs, so nothing changed.`;
+     if ("placeholder" === VV.reason) return "write_file" === VV.tool ? `${GV}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${GV}: the code had a line standing in for code left out ("// ... exist … [truncated]
+     if ("unread" === VV.reason) return `${GV}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==VV.path&&(0,iV.h)(VV.path)?"view_world_code":"view_file"} shows.`;
+     if ("brokenCode" === VV.reason) return `${GV}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
+     return `${GV}: search matched nothing in the file, so nothing changed. ${VV.closest?`The closest lines (${VV.closest.line}-${VV.closest.lastLine}) are:\n${VV.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${VV.functions.length>0?`, or use replace_f … [truncated]
```

#### 1130. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16237-L16238` → after: `L16281-L16282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16281-L16282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16281-L16282) · [Before (L16237-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16237-L16238)

```diff
-   function hI(II, LI) {
-     return II.map((II => AI.g[LI].editFailure(II.tool, BI(II)))).join("\n\n")
+   function YV(VV, GV) {
+     return VV.map((VV => kV.h[GV].editFailure(VV.tool, gV(VV)))).join("\n\n")
```

#### 1131. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16240-L16247` → after: `L16284-L16291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16284-L16291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16284-L16291) · [Before (L16240-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16240-L16247)

```diff
- }, 54909: (II, LI, eI) => {
-   eI.d(LI, {
-     d: () => yI,
-     h: () => uI,
-     i: () => GI,
-     k: () => aI,
-     l: () => XI,
-     n: () => fI
+ }, 54676: (VV, GV, FV) => {
+   FV.d(GV, {
+     c: () => XV,
+     f: () => dV,
+     i: () => IV,
+     k: () => lV,
+     m: () => iV,
+     q: () => yV
```

#### 1132. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16249-L16250` → after: `L16293-L16294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16293-L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16293-L16294) · [Before (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16249-L16250)

```diff
-   var AI = eI(2017);
-   const XI = {
+   var kV = FV(2128);
+   const iV = {
```

#### 1133. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16255-L16256` → after: `L16299-L16300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16299-L16300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16299-L16300) · [Before (L16255-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16255-L16256)

```diff
-     aI = Object.keys(XI).map((II => `"${II}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
-     KI = {
+     lV = Object.keys(iV).map((VV => `"${VV}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
+     fV = {
```

#### 1134. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16260` → after: `L16304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16304) · [Before (L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16260)

```diff
-     SI = {
+     KV = {
```

#### 1135. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16266` → after: `L16310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16310) · [Before (L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16266)

```diff
-     fI = [{
+     yV = [{
```

#### 1136. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16277` → after: `L16321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16321) · [Before (L16277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16277)

```diff
-           why: KI,
+           why: fV,
```

#### 1137. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16302` → after: `L16346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16346) · [Before (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16302)

```diff
-           why: KI,
+           why: fV,
```

#### 1138. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16335` → after: `L16379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16379) · [Before (L16335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16335)

```diff
-           why: KI,
+           why: fV,
```

#### 1139. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16364` → after: `L16408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16408) · [Before (L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16364)

```diff
-           why: KI,
+           why: fV,
```

#### 1140. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16397` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16441) · [Before (L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16397)

```diff
-           why: KI
+           why: fV
```

#### 1141. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16434` → after: `L16478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16478) · [Before (L16434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16434)

```diff
-           why: KI,
+           why: fV,
```

#### 1142. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16572` → after: `L16616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16616) · [Before (L16572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16572)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1143. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16585` → after: `L16629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16629) · [Before (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16585)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1144. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16603` → after: `L16647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16647) · [Before (L16603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16603)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1145. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16616` → after: `L16660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16660) · [Before (L16616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16616)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1146. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16623` → after: `L16667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16667) · [Before (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16623)

```diff
-       description: `Reads a page of Bloxd's docs as Markdown. ${AI.k} lists every page with its link; then read the page, or the part of a long page, you need`,
+       description: `Reads a page of Bloxd's docs as Markdown. ${kV.l} lists every page with its link; then read the page, or the part of a long page, you need`,
```

#### 1147. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16629` → after: `L16673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16673) · [Before (L16629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16629)

```diff
-             description: `${AI.k}, or a page it links to`
+             description: `${kV.l}, or a page it links to`
```

#### 1148. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16634` → after: `L16678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16678) · [Before (L16634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16634)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1149. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16647` → after: `L16691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16691) · [Before (L16647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16647)

```diff
-             description: `${aI}, to list every one of them`
+             description: `${lV}, to list every one of them`
```

#### 1150. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16656` → after: `L16700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16700) · [Before (L16656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16656)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1151. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16674` → after: `L16718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16718) · [Before (L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16674)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1152. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16692` → after: `L16736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16736) · [Before (L16692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16692)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1153. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16710` → after: `L16754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16754) · [Before (L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16710)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1154. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16723` → after: `L16767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16767) · [Before (L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16723)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1155. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16729-L16755` → after: `L16773-L16799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16773-L16799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16773-L16799) · [Before (L16729-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16729-L16755)

```diff
-   function GI(II) {
-     return fI.some((LI => LI.name === II))
-   }
- 
-   function uI(II) {
-     var LI;
-     return !0 === (null === (LI = yI(II)._meta) || void 0 === LI ? void 0 : LI.isLookup)
-   }
- 
-   function yI(II) {
-     const LI = fI.find((LI => LI.name === II));
-     if (!LI) throw new Error(`No AI Helper tool ${II}`);
-     return LI
-   }
- }, 54995: (II, LI, eI) => {
-   eI.d(LI, {
- ... (11 more removed lines; see GitHub link above)
+   function IV(VV) {
+     return yV.some((GV => GV.name === VV))
+   }
+ 
+   function dV(VV) {
+     var GV;
+     return !0 === (null === (GV = XV(VV)._meta) || void 0 === GV ? void 0 : GV.isLookup)
+   }
+ 
+   function XV(VV) {
+     const GV = yV.find((GV => GV.name === VV));
+     if (!GV) throw new Error(`No AI Helper tool ${VV}`);
+     return GV
+   }
+ }, 54762: (VV, GV, FV) => {
+   FV.d(GV, {
+ ... (11 more added lines; see GitHub link above)
```

#### 1156. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16757-L16763` → after: `L16801-L16807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16801-L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16801-L16807) · [Before (L16757-L16763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16757-L16763)

```diff
-   var AI = eI(1464),
-     XI = eI(54965),
-     aI = eI(54999),
-     KI = eI(54917);
-   class SI extends Error {
-     constructor(II, LI, eI, AI) {
-       super(`AI key request: ${II}`), this.problem = II, this.retryAfterMs = LI, this.status = eI, this.detail = AI
+   var kV = FV(1591),
+     iV = FV(54730),
+     lV = FV(54764),
+     fV = FV(54680);
+   class KV extends Error {
+     constructor(VV, GV, FV, kV) {
+       super(`AI key request: ${VV}`), this.problem = VV, this.retryAfterMs = GV, this.status = FV, this.detail = kV
```

#### 1157. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16767-L16768` → after: `L16811-L16812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16811-L16812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16811-L16812) · [Before (L16767-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16767-L16768)

```diff
-   function fI(II, LI) {
-     return ("" === LI ? II : II.split(LI).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+   function yV(VV, GV) {
+     return ("" === GV ? VV : VV.split(GV).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
```

#### 1158. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16771-L16773` → after: `L16815-L16817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16815-L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16815-L16817) · [Before (L16771-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16771-L16773)

```diff
-   function GI(II, LI) {
-     const eI = "custom" === LI ? "That server" : aI.t[LI].shortName;
-     switch (II) {
+   function IV(VV, GV) {
+     const FV = "custom" === GV ? "That server" : lV.t[GV].shortName;
+     switch (VV) {
```

#### 1159. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16775` → after: `L16819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16819) · [Before (L16775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16775)

```diff
-         return `${eI} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
+         return `${FV} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
```

#### 1160. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16781` → after: `L16825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16825) · [Before (L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16781)

```diff
-         return "anthropic" === LI ? "Claude didn't accept your key: check it, or make a new one." : "custom" === LI ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
+         return "anthropic" === GV ? "Claude didn't accept your key: check it, or make a new one." : "custom" === GV ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
```

#### 1161. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16783` → after: `L16827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16827) · [Before (L16783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16783)

```diff
-         return "custom" === LI ? "That server stopped your key for now: it has used all it can." : `${eI} stopped your key for now: it has used all it can. Check it on ${eI}'s website.`;
+         return "custom" === GV ? "That server stopped your key for now: it has used all it can." : `${FV} stopped your key for now: it has used all it can. Check it on ${FV}'s website.`;
```

#### 1162. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16785` → after: `L16829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16829) · [Before (L16785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16785)

```diff
-         return `${eI} doesn't work from where you are.`;
+         return `${FV} doesn't work from where you are.`;
```

#### 1163. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16789` → after: `L16833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16833) · [Before (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16789)

```diff
-         return `${eI} had a problem with that. Try again in a minute.`
+         return `${FV} had a problem with that. Try again in a minute.`
```

#### 1164. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16792-L16794` → after: `L16836-L16838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16836-L16838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16836-L16838) · [Before (L16792-L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16792-L16794)

```diff
-   const uI = 16,
-     yI = 48,
-     TI = 240;
+   const dV = 16,
+     XV = 48,
+     MV = 240;
```

#### 1165. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16796-L16797` → after: `L16840-L16841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16840-L16841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16840-L16841) · [Before (L16796-L16797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16796-L16797)

```diff
-   function HI(II) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${II?` Your ${II.name} call${II.path?` for ${II.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
+   function LV(VV) {
+     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${VV?` Your ${VV.name} call${VV.path?` for ${VV.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
```

#### 1166. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16800-L16803` → after: `L16844-L16847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16844-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16844-L16847) · [Before (L16800-L16803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16800-L16803)

```diff
-   function vI(II) {
-     var LI;
-     const eI = II.at(-1);
-     if (!eI || null !== (0, KI.k)(eI.name, eI.args) || function(II) {
+   function jV(VV) {
+     var GV;
+     const FV = VV.at(-1);
+     if (!FV || null !== (0, fV.l)(FV.name, FV.args) || function(VV) {
```

#### 1167. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16805` → after: `L16849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16849) · [Before (L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16805)

```diff
-           return JSON.parse(II), !0
+           return JSON.parse(VV), !0
```

#### 1168. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16809-L16810` → after: `L16853-L16854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16853-L16854) · [Before (L16809-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16809-L16810)

```diff
-       }(eI.args)) return;
-     const AI = null === (LI = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(eI.args)) || void 0 === LI ? void 0 : LI[1];
+       }(FV.args)) return;
+     const kV = null === (GV = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(FV.args)) || void 0 === GV ? void 0 : GV[1];
```

#### 1169. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16820` → after: `L16864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16864) · [Before (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16820)

```diff
-     if ("custom" !== II && !(0, aI.h)(LI)) throw new Error(`AI key request to an unknown host for ${II}`);
+     if ("custom" !== VV && !(0, lV.i)(GV)) throw new Error(`AI key request to an unknown host for ${VV}`);
```

#### 1170. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16829` → after: `L16873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16873) · [Before (L16829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16829)

```diff
-       throw console.warn(`AI key request: ${II} answered ${XI.status}`), new SI(function(II, LI, eI) {
+       throw console.warn(`AI key request: ${VV} answered ${iV.status}`), new KV(function(VV, GV, FV) {
```

#### 1171. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16836` → after: `L16880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16880) · [Before (L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16836)

```diff
-         return Number.isFinite(eI) ? 1e3 * eI : Math.max(0, Date.parse(LI) - Date.now()) || void 0
+         return Number.isFinite(FV) ? 1e3 * FV : Math.max(0, Date.parse(GV) - Date.now()) || void 0
```

#### 1172. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16843` → after: `L16887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16887) · [Before (L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16843)

```diff
-           eI = "string" === typeof XI ? XI : II
+           FV = "string" === typeof iV ? iV : VV
```

#### 1173. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16857` → after: `L16901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16901) · [Before (L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16857)

```diff
-     const XI = (0, AI.h)(II, LI);
+     const iV = (0, kV.k)(VV, GV);
```

#### 1174. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16892` → after: `L16936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16936) · [Before (L16892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16892)

```diff
-       oLI: fI,
+       KFV: yV,
```

#### 1175. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16900-L16901` → after: `L16944-L16945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16944-L16945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16944-L16945) · [Before (L16900-L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16900-L16901)

```diff
-       const KI = null !== (eI = null === (AI = II.match(/```/g)) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0,
-         SI = zI(II) !== II.trim() || KI % 2 === 1 ? yI : uI;
+       const fV = null !== (FV = null === (kV = VV.match(/```/g)) || void 0 === kV ? void 0 : kV.length) && void 0 !== FV ? FV : 0,
+         KV = oV(VV) !== VV.trim() || fV % 2 === 1 ? XV : dV;
```

#### 1176. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16905` → after: `L16949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16949) · [Before (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16905)

```diff
-     }(AI, cI).trim(), BI = (0, XI.p)(JI, "", HI, eI), hI = (0, XI.p)(GI ? zI(JI) : JI, KI, HI, eI, GI), pI = GI ? vI(HI) : void 0;
+     }(kV, RV).trim(), gV = (0, iV.o)(eV, "", LV, FV), YV = (0, iV.o)(IV ? oV(eV) : eV, fV, LV, FV, IV), wV = IV ? jV(LV) : void 0;
```

#### 1177. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16913` → after: `L16957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16957) · [Before (L16913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16913)

```diff
-       written: GI ? BI : void 0,
+       written: IV ? gV : void 0,
```

#### 1178. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16922` → after: `L16966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16966) · [Before (L16922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16922)

```diff
- }, 55008: (II, LI, eI) => {
+ }, 54767: (VV, GV, FV) => {
```

#### 1179. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16924` → after: `L16968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16968) · [Before (L16924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16924)

```diff
-     d: () => uI,
+     c: () => dV,
```

#### 1180. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16926` → after: `L16970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16970) · [Before (L16926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L16926)

```diff
-     h: () => GI,
+     i: () => IV,
```

#### 1181. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17055` → after: `L17099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17099) · [Before (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17055)

```diff
-       name: null !== (AI = null === XI || void 0 === XI ? void 0 : XI.name) && void 0 !== AI ? AI : LI,
+       name: null !== (kV = null === iV || void 0 === iV ? void 0 : iV.name) && void 0 !== kV ? kV : GV,
```

#### 1182. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17079` → after: `L17123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17123) · [Before (L17079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17079)

```diff
-     return null !== (LI = II.find((II => "smart" === II.tier))) && void 0 !== LI ? LI : II[0]
+     return null !== (GV = VV.find((VV => "smart" === VV.tier))) && void 0 !== GV ? GV : VV[0]
```

#### 1183. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17081` → after: `L17125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17125) · [Before (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17081)

```diff
- }, 54999: (II, LI, eI) => {
+ }, 54764: (VV, GV, FV) => {
```

#### 1184. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17083-L17087` → after: `L17127-L17132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17127-L17132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17127-L17132) · [Before (L17083-L17087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17083-L17087)

```diff
-     c: () => SI,
-     d: () => fI,
-     h: () => KI,
-     l: () => yI,
-     m: () => GI,
+     b: () => KV,
+     f: () => yV,
+     i: () => fV,
+     j: () => XV,
+     n: () => IV,
+     o: () => dV,
```

#### 1185. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17148-L17149` → after: `L17192-L17193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17192-L17193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17192-L17193) · [Before (L17148-L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17148-L17149)

```diff
-     if ("custom" === LI) return `key \u2026${II.slice(-4)}`;
-     return `${(null!==(eI=null===(AI=/^[a-zA-Z]+-/.exec(II))||void 0===AI?void 0:AI[0])&&void 0!==eI?eI:II.slice(0,4)).slice(0,6)}\u2026${II.slice(-4)}`
+     if ("custom" === GV) return `key \u2026${VV.slice(-4)}`;
+     return `${(null!==(FV=null===(kV=/^[a-zA-Z]+-/.exec(VV))||void 0===kV?void 0:kV[0])&&void 0!==FV?FV:VV.slice(0,4)).slice(0,6)}\u2026${VV.slice(-4)}`
```

#### 1186. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17160` → after: `L17204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17204) · [Before (L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17160)

```diff
-     return "https:" !== LI.protocol && ("http:" !== LI.protocol || !eI) || LI.username || LI.password || LI.search ? null : `${LI.origin}${LI.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
+     return "https:" !== GV.protocol && ("http:" !== GV.protocol || !FV) || GV.username || GV.password || GV.search ? null : `${GV.origin}${GV.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 1187. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17167` → after: `L17211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17211) · [Before (L17167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17167)

```diff
- }, 54992: (II, LI, eI) => {
+ }, 54754: (VV, GV, FV) => {
```

#### 1188. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17174` → after: `L17217-L17218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17217-L17218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17217-L17218) · [Before (L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17174)

```diff
-     l: () => dI
+     n: () => tV,
+     r: () => OV
```

#### 1189. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17176-L17179` → after: `L17220-L17223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17220-L17223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17220-L17223) · [Before (L17176-L17179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17176-L17179)

```diff
-   var AI = eI(73),
-     XI = eI(54965),
-     aI = eI(54995),
-     KI = eI(54999);
+   var kV = FV(76),
+     iV = FV(54730),
+     lV = FV(54762),
+     fV = FV(54764);
```

#### 1190. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17183` → after: `L17227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17227) · [Before (L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17183)

```diff
-     const AI = null !== (eI = LI.tools) && void 0 !== eI ? eI : [];
+     const kV = null !== (FV = GV.tools) && void 0 !== FV ? FV : [];
```

#### 1191. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17188` → after: `L17232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17232) · [Before (L17188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17188)

```diff
-           tools: (0, XI.r)(AI)
+           tools: (0, iV.p)(kV)
```

#### 1192. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17228` → after: `L17272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17272) · [Before (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17228)

```diff
-       return (0, aI.E)(aI.q, II, (async II => {
+       return (0, lV.y)(lV.m, VV, (async VV => {
```

#### 1193. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17230` → after: `L17274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17274) · [Before (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17230)

```diff
-         const eI = await (0, aI.t)(this.provider, `${this.baseUrl}/models`, {
+         const FV = await (0, lV.p)(this.provider, `${this.baseUrl}/models`, {
```

#### 1194. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17234` → after: `L17278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17278) · [Before (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17234)

```diff
-           models: (null !== (LI = (await eI.json()).data) && void 0 !== LI ? LI : []).map((II => ({
+           models: (null !== (GV = (await FV.json()).data) && void 0 !== GV ? GV : []).map((VV => ({
```

#### 1195. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17243` → after: `L17287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17287) · [Before (L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17243)

```diff
-       return (0, aI.E)(aI.n, eI.signal, (async AI => {
+       return (0, lV.y)(lV.l, FV.signal, (async kV => {
```

#### 1196. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17245` → after: `L17289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17289) · [Before (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17245)

```diff
-         const fI = await (0, aI.t)(this.provider, `${this.baseUrl}/chat/completions`, {
+         const yV = await (0, lV.p)(this.provider, `${this.baseUrl}/chat/completions`, {
```

#### 1197. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17251` → after: `L17295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17295) · [Before (L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17251)

```diff
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: aI.x,
+             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: lV.r,
```

#### 1198. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17261` → after: `L17305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17305) · [Before (L17261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17261)

```diff
-         return await (0, XI.l)(null !== (KI = fI.body) && void 0 !== KI ? KI : new ReadableStream, (LI => {
+         return await (0, iV.k)(null !== (fV = yV.body) && void 0 !== fV ? fV : new ReadableStream, (GV => {
```

#### 1199. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17264` → after: `L17308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17308) · [Before (L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17264)

```diff
-           if (hI.error) throw new aI.e(402 === Number(hI.error.code) ? "noCredit" : "failed");
+           if (YV.error) throw new lV.d(402 === Number(YV.error.code) ? "noCredit" : "failed");
```

#### 1200. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17266-L17267` → after: `L17310-L17311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17310-L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17310-L17311) · [Before (L17266-L17267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17266-L17267)

```diff
-           uI += null !== (KI = null !== (SI = null === pI || void 0 === pI || null === (fI = pI.delta) || void 0 === fI ? void 0 : fI.reasoning) && void 0 !== SI ? SI : null === pI || void 0 === pI || null === (vI = pI.delta) || void 0 === vI ? void 0 : vI.reasoning_content) && v … [truncated]
-           for (const II of null !== (zI = null === pI || void 0 === pI || null === (dI = pI.delta) || void 0 === dI ? void 0 : dI.tool_calls) && void 0 !== zI ? zI : []) {
+           dV += null !== (fV = null !== (KV = null === wV || void 0 === wV || null === (yV = wV.delta) || void 0 === yV ? void 0 : yV.reasoning) && void 0 !== KV ? KV : null === wV || void 0 === wV || null === (jV = wV.delta) || void 0 === jV ? void 0 : jV.reasoning_content) && v … [truncated]
+           for (const VV of null !== (oV = null === wV || void 0 === wV || null === (OV = wV.delta) || void 0 === OV ? void 0 : OV.tool_calls) && void 0 !== oV ? oV : []) {
```

#### 1201. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17269` → after: `L17313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17313) · [Before (L17269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17269)

```diff
-             (0, XI.h)(HI, II)
+             (0, iV.f)(LV, VV)
```

#### 1202. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17276` → after: `L17320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17320) · [Before (L17276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17276)

```diff
-         })), (0, aI.h)(II, {
+         })), (0, lV.f)(VV, {
```

#### 1203. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17279` → after: `L17323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17323) · [Before (L17279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17279)

```diff
-           oLI: yI,
+           KFV: XV,
```

#### 1204. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17299` → after: `L17343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17343) · [Before (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17299)

```diff
-       return await (0, aI.E)(aI.q, II, (async II => (0, aI.t)("openrouter", `${KI.t.openrouter.baseUrl}/key`, {
+       return await (0, lV.y)(lV.m, VV, (async VV => (0, lV.p)("openrouter", `${fV.t.openrouter.baseUrl}/key`, {
```

#### 1205. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17314` → after: `L17358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17358) · [Before (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17314)

```diff
-       return (0, aI.E)(aI.q, II, (async II => {
+       return (0, lV.y)(lV.m, VV, (async VV => {
```

#### 1206. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17316` → after: `L17360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17360) · [Before (L17316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17316)

```diff
-         const eI = await (0, aI.t)("anthropic", `${this.baseUrl}/models?limit=1000`, {
+         const FV = await (0, lV.p)("anthropic", `${this.baseUrl}/models?limit=1000`, {
```

#### 1207. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17320` → after: `L17364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17364) · [Before (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17320)

```diff
-           models: (null !== (LI = (await eI.json()).data) && void 0 !== LI ? LI : []).map((II => ({
+           models: (null !== (GV = (await FV.json()).data) && void 0 !== GV ? GV : []).map((VV => ({
```

#### 1208. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17330` → after: `L17374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17374) · [Before (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17330)

```diff
-         KI = (0, aI.k)(LI).map((II => ({
+         fV = (0, lV.h)(GV).map((VV => ({
```

#### 1209. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17334` → after: `L17378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17378) · [Before (L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17334)

```diff
-       return (0, aI.E)(aI.n, eI.signal, (async LI => {
+       return (0, lV.y)(lV.l, FV.signal, (async GV => {
```

#### 1210. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17336` → after: `L17380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17380) · [Before (L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17336)

```diff
-         const GI = await (0, aI.t)("anthropic", `${this.baseUrl}/messages`, {
+         const IV = await (0, lV.p)("anthropic", `${this.baseUrl}/messages`, {
```

#### 1211. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17341` → after: `L17385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17385) · [Before (L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17341)

```diff
-             max_tokens: aI.x,
+             max_tokens: lV.r,
```

#### 1212. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17353` → after: `L17397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17397) · [Before (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17353)

```diff
-         await (0, XI.l)(null !== (fI = GI.body) && void 0 !== fI ? fI : new ReadableStream, (LI => {
+         await (0, iV.k)(null !== (yV = IV.body) && void 0 !== yV ? yV : new ReadableStream, (GV => {
```

#### 1213. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17357-L17359` → after: `L17401-L17403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17401-L17403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17401-L17403) · [Before (L17357-L17359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17357-L17359)

```diff
-           if ("error" === KI.type) throw new aI.e("overloaded_error" === (null === (SI = KI.error) || void 0 === SI ? void 0 : SI.type) || "rate_limit_error" === (null === (fI = KI.error) || void 0 === fI ? void 0 : fI.type) ? "busy" : "failed");
-           if ("content_block_start" === KI.type && "tool_use" === (null === (AI = KI.content_block) || void 0 === AI ? void 0 : AI.type)) vI.set(null !== (GI = KI.index) && void 0 !== GI ? GI : vI.size, {
-             name: null !== (cI = KI.content_block.name) && void 0 !== cI ? cI : "",
+           if ("error" === fV.type) throw new lV.d("overloaded_error" === (null === (KV = fV.error) || void 0 === KV ? void 0 : KV.type) || "rate_limit_error" === (null === (yV = fV.error) || void 0 === yV ? void 0 : yV.type) ? "busy" : "failed");
+           if ("content_block_start" === fV.type && "tool_use" === (null === (kV = fV.content_block) || void 0 === kV ? void 0 : kV.type)) jV.set(null !== (IV = fV.index) && void 0 !== IV ? IV : jV.size, {
+             name: null !== (RV = fV.content_block.name) && void 0 !== RV ? RV : "",
```

#### 1214. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17364-L17365` → after: `L17408-L17409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17408-L17409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17408-L17409) · [Before (L17364-L17365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17364-L17365)

```diff
-             uI += null !== (JI = null === (BI = KI.delta) || void 0 === BI ? void 0 : BI.text) && void 0 !== JI ? JI : "", yI += null !== (hI = null === (pI = KI.delta) || void 0 === pI ? void 0 : pI.thinking) && void 0 !== hI ? hI : "";
-             const II = vI.get(null !== (zI = KI.index) && void 0 !== zI ? zI : -1);
+             dV += null !== (eV = null === (gV = fV.delta) || void 0 === gV ? void 0 : gV.text) && void 0 !== eV ? eV : "", XV += null !== (YV = null === (wV = fV.delta) || void 0 === wV ? void 0 : wV.thinking) && void 0 !== YV ? YV : "";
+             const VV = jV.get(null !== (oV = fV.index) && void 0 !== oV ? oV : -1);
```

#### 1215. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17367` → after: `L17411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17411) · [Before (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17367)

```diff
-             if (II && "input_json_delta" === (null === (dI = KI.delta) || void 0 === dI ? void 0 : dI.type)) II.args += null !== (CI = KI.delta.partial_json) && void 0 !== CI ? CI : ""
+             if (VV && "input_json_delta" === (null === (OV = fV.delta) || void 0 === OV ? void 0 : OV.type)) VV.args += null !== (tV = fV.delta.partial_json) && void 0 !== tV ? tV : ""
```

#### 1216. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17379` → after: `L17423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17423) · [Before (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17379)

```diff
-         return (0, aI.h)(II, {
+         return (0, lV.f)(VV, {
```

#### 1217. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17382` → after: `L17426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17426) · [Before (L17382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17382)

```diff
-           oLI: TI,
+           KFV: MV,
```

#### 1218. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17402` → after: `L17446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17446) · [Before (L17402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17402)

```diff
-       return (0, aI.E)(aI.q, II, (async II => {
+       return (0, lV.y)(lV.m, VV, (async VV => {
```

#### 1219. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17404` → after: `L17448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17448) · [Before (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17404)

```diff
-         const eI = await (0, aI.t)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
+         const FV = await (0, lV.p)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
```

#### 1220. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17408` → after: `L17452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17452) · [Before (L17408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17408)

```diff
-           models: (null !== (LI = (await eI.json()).models) && void 0 !== LI ? LI : []).filter((II => {
+           models: (null !== (GV = (await FV.json()).models) && void 0 !== GV ? GV : []).filter((VV => {
```

#### 1221. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17423` → after: `L17467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17467) · [Before (L17423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17423)

```diff
-         KI = (0, aI.k)(LI).map((II => ({
+         fV = (0, lV.h)(GV).map((VV => ({
```

#### 1222. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17429` → after: `L17473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17473) · [Before (L17429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17429)

```diff
-       return (0, aI.E)(aI.n, eI.signal, (async LI => {
+       return (0, lV.y)(lV.l, FV.signal, (async GV => {
```

#### 1223. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17431` → after: `L17475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17475) · [Before (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17431)

```diff
-         const GI = await (0, aI.t)("gemini", `${this.baseUrl}/models/${encodeURIComponent(II)}:streamGenerateContent?alt=sse`, {
+         const IV = await (0, lV.p)("gemini", `${this.baseUrl}/models/${encodeURIComponent(VV)}:streamGenerateContent?alt=sse`, {
```

#### 1224. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17440` → after: `L17484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17484) · [Before (L17440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17440)

```diff
-               maxOutputTokens: aI.x
+               maxOutputTokens: lV.r
```

#### 1225. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17450` → after: `L17494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17494) · [Before (L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17450)

```diff
-         return await (0, XI.l)(null !== (fI = GI.body) && void 0 !== fI ? fI : new ReadableStream, (LI => {
+         return await (0, iV.k)(null !== (yV = IV.body) && void 0 !== yV ? yV : new ReadableStream, (GV => {
```

#### 1226. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17454` → after: `L17498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17498) · [Before (L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17454)

```diff
-           for (const II of null !== (fI = null === SI || void 0 === SI || null === (GI = SI.content) || void 0 === GI ? void 0 : GI.parts) && void 0 !== fI ? fI : []) {
+           for (const VV of null !== (yV = null === KV || void 0 === KV || null === (IV = KV.content) || void 0 === IV ? void 0 : IV.parts) && void 0 !== yV ? yV : []) {
```

#### 1227. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17457-L17458` → after: `L17501-L17502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17501-L17502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17501-L17502) · [Before (L17457-L17458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17457-L17458)

```diff
-               name: null !== (cI = II.functionCall.name) && void 0 !== cI ? cI : "",
-               args: JSON.stringify(null !== (JI = II.functionCall.args) && void 0 !== JI ? JI : {})
+               name: null !== (RV = VV.functionCall.name) && void 0 !== RV ? RV : "",
+               args: JSON.stringify(null !== (eV = VV.functionCall.args) && void 0 !== eV ? eV : {})
```

#### 1228. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17462` → after: `L17506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17506) · [Before (L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17462)

```diff
-               yI += null !== (BI = II.text) && void 0 !== BI ? BI : ""
+               XV += null !== (gV = VV.text) && void 0 !== gV ? gV : ""
```

#### 1229. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17465` → after: `L17509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17509) · [Before (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17465)

```diff
-               uI += null !== (hI = II.text) && void 0 !== hI ? hI : ""
+               dV += null !== (YV = VV.text) && void 0 !== YV ? YV : ""
```

#### 1230. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17473` → after: `L17517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17517) · [Before (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17473)

```diff
-         })), (0, aI.h)(II, {
+         })), (0, lV.f)(VV, {
```

#### 1231. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17476` → after: `L17520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17520) · [Before (L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17476)

```diff
-           oLI: TI,
+           KFV: MV,
```

#### 1232. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17501` → after: `L17545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17545) · [Before (L17501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17501)

```diff
-         return new fI("custom", null !== eI && void 0 !== eI ? eI : "", LI)
+         return new yV("custom", null !== FV && void 0 !== FV ? FV : "", GV)
```

#### 1233. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17504` → after: `L17548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17548) · [Before (L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17504)

```diff
-   var HI = eI(55008);
+   var LV = FV(54767);
```

#### 1234. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17510` → after: `L17554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17554) · [Before (L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17510)

```diff
-     return null !== (LI = II.name) && void 0 !== LI ? LI : (0, KI.l)(II.provider, II.baseUrl, eI)
+     return null !== (GV = VV.name) && void 0 !== GV ? GV : (0, fV.j)(VV.provider, VV.baseUrl, FV)
```

#### 1235. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17527` → after: `L17571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17571) · [Before (L17527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17527)

```diff
-       return new URL(null !== (LI = II.baseUrl) && void 0 !== LI ? LI : "").protocol.startsWith("http")
+       return new URL(null !== (GV = VV.baseUrl) && void 0 !== GV ? GV : "").protocol.startsWith("http")
```

#### 1236. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17537` → after: `L17581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17581) · [Before (L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17537)

```diff
-       return console.warn(`AI Helper: no ${II}`, LI), null
+       return console.warn(`AI Helper: no ${VV}`, GV), null
```

#### 1237. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17549` → after: `L17593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17593) · [Before (L17549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17549)

```diff
-       this.state = null !== AI && void 0 !== AI && AI.remember ? null !== XI && void 0 !== XI && XI.remember ? XI : {
+       this.state = null !== kV && void 0 !== kV && kV.remember ? null !== iV && void 0 !== iV && iV.remember ? iV : {
```

#### 1238. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17552` → after: `L17596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17596) · [Before (L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17552)

```diff
-       } : null !== (eI = null !== AI && void 0 !== AI ? AI : XI) && void 0 !== eI ? eI : BI, this.ownsRemembered = this.state.remember && null !== XI
+       } : null !== (FV = null !== kV && void 0 !== kV ? kV : iV) && void 0 !== FV ? FV : gV, this.ownsRemembered = this.state.remember && null !== iV
```

#### 1239. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17569-L17570` → after: `L17613-L17614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17613-L17614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17613-L17614) · [Before (L17569-L17570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17569-L17570)

```diff
-         SI = "custom" !== II.provider ? II.provider : null !== (AI = null === KI || void 0 === KI ? void 0 : KI.id) && void 0 !== AI ? AI : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         fI = void 0 === LI ? (0, HI.d)(II.models) : null !== (XI = II.models.find((II => II.id === LI))) && void 0 !== XI ? XI : II.models[0],
+         KV = "custom" !== VV.provider ? VV.provider : null !== (kV = null === fV || void 0 === fV ? void 0 : fV.id) && void 0 !== kV ? kV : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+         yV = void 0 === GV ? (0, LV.c)(VV.models) : null !== (iV = VV.models.find((VV => VV.id === GV))) && void 0 !== iV ? iV : VV.models[0],
```

#### 1240. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17585` → after: `L17629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17629) · [Before (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17585)

```diff
-         vI = TI ? this.state.keys.filter((II => II.id !== SI)).map((II => II.id === eI ? uI : II)) : yI ? [...this.state.keys, uI] : this.state.keys.map((II => II.id === SI ? uI : II)),
+         jV = MV ? this.state.keys.filter((VV => VV.id !== KV)).map((VV => VV.id === FV ? dV : VV)) : XV ? [...this.state.keys, dV] : this.state.keys.map((VV => VV.id === KV ? dV : VV)),
```

#### 1241. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17604` → after: `L17648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17648) · [Before (L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17604)

```diff
-           return "" === eI ? XI : {
+           return "" === FV ? iV : {
```

#### 1242. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17640` → after: `L17684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17684) · [Before (L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17640)

```diff
-         SI = (0, HI.d)(XI);
+         KV = (0, LV.c)(iV);
```

#### 1243. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17698` → after: `L17742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17742) · [Before (L17698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17698)

```diff
-         AI = (null !== (LI = null === eI || void 0 === eI ? void 0 : eI.keys) && void 0 !== LI ? LI : []).filter((II => this.state.keys.every((LI => !hI(LI, II)))));
+         kV = (null !== (GV = null === FV || void 0 === FV ? void 0 : FV.keys) && void 0 !== GV ? GV : []).filter((VV => this.state.keys.every((GV => !YV(GV, VV)))));
```

#### 1244. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17742` → after: `L17786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17786) · [Before (L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17742)

```diff
-         return Array.isArray(LI.keys) && LI.keys.every(pI) ? LI : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
+         return Array.isArray(GV.keys) && GV.keys.every(wV) ? GV : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 1245. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17784` → after: `L17828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17828) · [Before (L17784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17784)

```diff
-     const fI = null !== (eI = null === SI || void 0 === SI ? void 0 : SI.trim()) && void 0 !== eI ? eI : "";
+     const yV = null !== (FV = null === KV || void 0 === KV ? void 0 : KV.trim()) && void 0 !== FV ? FV : "";
```

#### 1246. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17789` → after: `L17833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17833) · [Before (L17789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17789)

```diff
-       if (!("custom" === AI && uI instanceof aI.e && ("failed" === uI.problem || "noModel" === uI.problem))) throw uI
+       if (!("custom" === kV && dV instanceof lV.d && ("failed" === dV.problem || "noModel" === dV.problem))) throw dV
```

#### 1247. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17795` → after: `L17839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17839) · [Before (L17795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17795)

```diff
-     }] : (0, HI.h)(AI, GI)
+     }] : (0, LV.i)(kV, IV)
```

#### 1248. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17815` → after: `L17859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17859) · [Before (L17815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17815)

```diff
-             return 0 !== (null !== (eI = null === (AI = LI.tools) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0) && II instanceof aI.e && "failed" === II.problem && (400 === II.status || 404 === II.status && /\btool/i.test(null !== (XI = II.detail) && void 0 != … [truncated]
+             return 0 !== (null !== (FV = null === (kV = GV.tools) || void 0 === kV ? void 0 : kV.length) && void 0 !== FV ? FV : 0) && VV instanceof lV.d && "failed" === VV.problem && (400 === VV.status || 404 === VV.status && /\btool/i.test(null !== (iV = VV.detail) && void 0 != … [truncated]
```

#### 1249. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17829-L17830` → after: `L17873-L17874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17873-L17874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17873-L17874) · [Before (L17829-L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17829-L17830)

```diff
-       if (!((yI = HI) instanceof aI.e && void 0 !== yI.status && "noCredit" !== yI.problem && (429 === yI.status || 408 === yI.status || yI.status >= 500))) throw HI;
-       return await (GI = Math.min(null !== (SI = null !== (fI = HI.retryAfterMs) && void 0 !== fI ? fI : eI.retryWaitMs) && void 0 !== SI ? SI : 3e3, mI), uI = eI.signal, new Promise(((II, LI) => {
+       if (!((XV = LV) instanceof lV.d && void 0 !== XV.status && "noCredit" !== XV.problem && (429 === XV.status || 408 === XV.status || XV.status >= 500))) throw LV;
+       return await (IV = Math.min(null !== (KV = null !== (yV = LV.retryAfterMs) && void 0 !== yV ? yV : FV.retryWaitMs) && void 0 !== KV ? KV : 3e3, AV), dV = FV.signal, new Promise(((VV, GV) => {
```

#### 1250. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17842` → after: `L17886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17886) · [Before (L17842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17842)

```diff
- }, 9400: (II, LI, eI) => {
+ }, 9652: (VV, GV, FV) => {
```

#### 1251. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17844-L17845` → after: `L17888-L17889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17888-L17889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17888-L17889) · [Before (L17844-L17845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17844-L17845)

```diff
-     c: () => yI,
-     f: () => KI,
+     e: () => XV,
+     g: () => fV,
```

#### 1252. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17848-L17851` → after: `L17892-L17895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17892-L17895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17892-L17895) · [Before (L17848-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17848-L17851)

```diff
-   eI(9391);
-   var AI = eI(73),
-     XI = eI(7639),
-     aI = eI(1336);
+   FV(9644);
+   var kV = FV(76),
+     iV = FV(7809),
+     lV = FV(1444);
```

#### 1253. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17855` → after: `L17899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17899) · [Before (L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17855)

```diff
-     return II === LI ? II : `${II} (${LI})`
+     return VV === GV ? VV : `${VV} (${GV})`
```

#### 1254. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17865` → after: `L17909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17909) · [Before (L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17865)

```diff
-         children: null !== fI && void 0 !== fI ? fI : GI
+         children: null !== yV && void 0 !== yV ? yV : IV
```

#### 1255. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17945` → after: `L17989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17989) · [Before (L17945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17945)

```diff
-       children: (0, XI.z)(LI).map(((II, LI) => {
+       children: (0, iV.D)(GV).map(((VV, GV) => {
```

#### 1256. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17954` → after: `L17998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17998) · [Before (L17954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17954)

```diff
- }, 7701: (II, LI, eI) => {
+ }, 7898: (VV, GV, FV) => {
```

#### 1257. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17956-L17960` → after: `L18000-L18004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18000-L18004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18000-L18004) · [Before (L17956-L17960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17956-L17960)

```diff
-     d: () => SI,
-     h: () => XI,
-     i: () => fI,
-     l: () => KI,
-     o: () => aI
+     b: () => KV,
+     f: () => iV,
+     g: () => yV,
+     j: () => fV,
+     l: () => lV
```

#### 1258. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17962` → after: `L18006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18006) · [Before (L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17962)

```diff
-   var AI = eI(2017);
+   var kV = FV(2128);
```

#### 1259. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17971` → after: `L18015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18015) · [Before (L17971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17971)

```diff
-     KI = `${AI.k} lists every page of the Bloxd Code API docs.`;
+     fV = `${kV.l} lists every page of the Bloxd Code API docs.`;
```

#### 1260. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17974` → after: `L18018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18018) · [Before (L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17974)

```diff
-     return `${II.url}${encodeURIComponent(LI.toWellFormed())}`
+     return `${VV.url}${encodeURIComponent(GV.toWellFormed())}`
```

#### 1261. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17987` → after: `L18031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18031) · [Before (L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17987)

```diff
- }, 54981: (II, LI, eI) => {
+ }, 54750: (VV, GV, FV) => {
```

#### 1262. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17989-L17990` → after: `L18033-L18034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18033-L18034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18033-L18034) · [Before (L17989-L17990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/124.js#L17989-L17990)

```diff
-     b: () => uI,
-     f: () => SI,
+     d: () => dV,
+     e: () => KV,
```
