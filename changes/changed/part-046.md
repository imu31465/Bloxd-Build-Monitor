# Changed — Bundle Modifications Report (Part 046 / 094)

- **Updated at**: `2026-12-24T01:25 JST`
- **Part**: `46 / 94` (**389** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 045](part-045.md) · [Part 047 →](part-047.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1275 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8)

#### 761. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10694-L10698` → after: `L10695-L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10695-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10695-L10699) · [Before (L10694-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10694-L10698)

```diff
-         if (mI) "charging" === lI ? (NI = `${JT}batLine_charging`, ZI = {
-           time: Sa(yI, (sI - UI) / Math.max(.05, null !== FI && void 0 !== FI ? FI : 0))
-         }, jI = "ok") : "draining" === lI ? (NI = `${JT}batLine_draining`, ZI = {
-           time: Sa(yI, UI / Math.max(.05, -(null !== FI && void 0 !== FI ? FI : 0)))
-         }, jI = "warn") : NI = "full" === lI ? `${JT}batLine_full` : UI <= 0 && MI > 0 ? `${JT}batLine_empty` : `${JT}batLine_steady`;
+         if (AV) "charging" === BV ? (JV = `${OM}batLine_charging`, EV = {
+           time: dl(XV, (cV - TV) / Math.max(.05, null !== aV && void 0 !== aV ? aV : 0))
+         }, uV = "ok") : "draining" === BV ? (JV = `${OM}batLine_draining`, EV = {
+           time: dl(XV, TV / Math.max(.05, -(null !== aV && void 0 !== aV ? aV : 0)))
+         }, uV = "warn") : JV = "full" === BV ? `${OM}batLine_full` : TV <= 0 && UV > 0 ? `${OM}batLine_empty` : `${OM}batLine_steady`;
```

#### 762. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10712` → after: `L10713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10713) · [Before (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10712)

```diff
-             count: String(null !== (QI = II.params.count) && void 0 !== QI ? QI : 0)
+             count: String(null !== (rV = VV.params.count) && void 0 !== rV ? rV : 0)
```

#### 763. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10715` → after: `L10716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10716) · [Before (L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10715)

```diff
-       else NI = `${JT}batLine_steady`;
+       else JV = `${OM}batLine_steady`;
```

#### 764. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10717` → after: `L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10718) · [Before (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10717)

```diff
-       return (0, Ga.jsx)(aK.b, {
+       return (0, Ml.jsx)(If.d, {
```

#### 765. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10732` → after: `L10733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10733) · [Before (L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10732)

```diff
-                 children: (0, Ga.jsx)(cX.b, {
+                 children: (0, Ml.jsx)(ei.e, {
```

#### 766. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10739` → after: `L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10740) · [Before (L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10739)

```diff
-                   children: yI(`${JT}batTitle`)
+                   children: XV(`${OM}batTitle`)
```

#### 767. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10745` → after: `L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10746) · [Before (L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10745)

```diff
-                   children: [zI, "\xd7", dI, "\xd7", CI, " \xb7 ", yI(mI ? `${JT}batState_${lI}` : `${JT}rxSubPlanShort`)]
+                   children: [oV, "\xd7", OV, "\xd7", tV, " \xb7 ", XV(AV ? `${OM}batState_${BV}` : `${OM}rxSubPlanShort`)]
```

#### 768. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10752` → after: `L10753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10753) · [Before (L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10752)

```diff
-                 cap: mI ? wI : void 0,
+                 cap: AV ? qV : void 0,
```

#### 769. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10759` → after: `L10760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10760) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10759)

```diff
-               }), (0, Ga.jsx)(KK.i, {
+               }), (0, Ml.jsx)(df.g, {
```

#### 770. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10771-L10774` → after: `L10772-L10775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10772-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10772-L10775) · [Before (L10771-L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10771-L10774)

```diff
-                 label: yI(`${JT}batMade`),
-                 number: mI ? `\u26a1 ${ff(OI)}/s` : "\u2014",
-                 note: yI(`${JT}batMadeNote`),
-                 share: mI ? OI / iI : void 0,
+                 label: XV(`${OM}batMade`),
+                 number: AV ? `\u26a1 ${Ly(CV)}/s` : "\u2014",
+                 note: XV(`${OM}batMadeNote`),
+                 share: AV ? CV / ZV : void 0,
```

#### 771. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10776` → after: `L10777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10777) · [Before (L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10776)

```diff
-                   JI(`${JT}batWhy_made`)
+                   eV(`${OM}batWhy_made`)
```

#### 772. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10785` → after: `L10786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10786) · [Before (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10785)

```diff
-                   JI(`${JT}batWhy_store`)
+                   eV(`${OM}batWhy_store`)
```

#### 773. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10790` → after: `L10791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10791) · [Before (L10790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10790)

```diff
-                     upTo: mI ? WI : 0,
+                     upTo: AV ? pV : 0,
```

#### 774. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10802` → after: `L10803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10803) · [Before (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10802)

```diff
-                     children: mI ? yI(`${JT}batStoredOf`, {
+                     children: AV ? XV(`${OM}batStoredOf`, {
```

#### 775. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10805` → after: `L10806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10806) · [Before (L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10805)

```diff
-                     }) : yI(`${JT}batWillHold`, {
+                     }) : XV(`${OM}batWillHold`, {
```

#### 776. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10809` → after: `L10810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10810) · [Before (L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10809)

```diff
-                     children: yI(`${JT}batAdds`, {
+                     children: XV(`${OM}batAdds`, {
```

#### 777. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10813` → after: `L10814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10814) · [Before (L10813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10813)

```diff
-                     children: yI(`${JT}batBreakNote`, {
+                     children: XV(`${OM}batBreakNote`, {
```

#### 778. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10824-L10827` → after: `L10825-L10828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10825-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10825-L10828) · [Before (L10824-L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10824-L10827)

```diff
-                 label: yI(`${JT}batUsed`),
-                 number: mI ? `\u26a1 ${ff(MI)}/s` : "\u2014",
-                 note: yI(`${JT}batUsedNote`),
-                 share: mI ? MI / iI : void 0,
+                 label: XV(`${OM}batUsed`),
+                 number: AV ? `\u26a1 ${Ly(UV)}/s` : "\u2014",
+                 note: XV(`${OM}batUsedNote`),
+                 share: AV ? UV / ZV : void 0,
```

#### 779. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10829` → after: `L10830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10830) · [Before (L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10829)

```diff
-                   JI(`${JT}batWhy_used`)
+                   eV(`${OM}batWhy_used`)
```

#### 780. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10838` → after: `L10839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10839) · [Before (L10838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10838)

```diff
-               children: yI(`${JT}rxNotYours`)
+               children: XV(`${OM}rxNotYours`)
```

#### 781. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10853` → after: `L10854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10854) · [Before (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10853)

```diff
-                   label: yI(`${JT}rxGuide`),
+                   label: XV(`${OM}rxGuide`),
```

#### 782. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10857` → after: `L10858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10858) · [Before (L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10857)

```diff
-                 }), BI.baf2BatCanFill && (0, Ga.jsx)(KK.k, {
+                 }), gV.baf2BatCanFill && (0, Ml.jsx)(df.h, {
```

#### 783. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10864` → after: `L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10865) · [Before (L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10864)

```diff
-                   children: yI(`${JT}rxFill`)
+                   children: XV(`${OM}rxFill`)
```

#### 784. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10895` → after: `L10896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10896) · [Before (L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10895)

```diff
-       } = (0, HX.C)(), [GI, uI, yI] = LI, TI = Math.max(0, Math.min(uI - 1, AI)), HI = [];
+       } = (0, ji.D)(), [IV, dV, XV] = GV, MV = Math.max(0, Math.min(dV - 1, kV)), LV = [];
```

#### 785. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10899` → after: `L10900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10900) · [Before (L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10899)

```diff
-           const LI = null !== (vI = eI[(TI * yI + cI) * GI + II]) && void 0 !== vI ? vI : OS,
+           const GV = null !== (jV = FV[(MV * XV + RV) * IV + VV]) && void 0 !== jV ? jV : rK,
```

#### 786. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10907` → after: `L10908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10908) · [Before (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10907)

```diff
-           }, `${II},${cI}`) : (0, Ga.jsx)("rect", {
+           }, `${VV},${RV}`) : (0, Ml.jsx)("rect", {
```

#### 787. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10913` → after: `L10914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10914) · [Before (L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10913)

```diff
-             opacity: XI && !KI ? .5 + .5 * aI : 1,
+             opacity: iV && !fV ? .5 + .5 * lV : 1,
```

#### 788. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10919` → after: `L10920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10920) · [Before (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10919)

```diff
-           }, `${II},${cI}`))
+           }, `${VV},${RV}`))
```

#### 789. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10927` → after: `L10928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10928) · [Before (L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10927)

```diff
-           viewBox: `0 0 ${Math.max(1,GI)} ${Math.max(1,yI)}`,
+           viewBox: `0 0 ${Math.max(1,IV)} ${Math.max(1,XV)}`,
```

#### 790. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10930` → after: `L10931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10931) · [Before (L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10930)

```diff
-           "aria-label": fI(`${hT}rxWhy_core`),
+           "aria-label": yV(`${qM}rxWhy_core`),
```

#### 791. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10932` → after: `L10933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10933) · [Before (L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10932)

```diff
-             SI(`${hT}rxWhy_core`, {})
+             KV(`${qM}rxWhy_core`, {})
```

#### 792. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10939` → after: `L10940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10940) · [Before (L10939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10939)

```diff
-             "aria-label": fI(`${hT}rxLayerDown`),
+             "aria-label": yV(`${qM}rxLayerDown`),
```

#### 793. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10948` → after: `L10949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10949) · [Before (L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10948)

```diff
-               children: fI(`${hT}rxLayer`, {
+               children: yV(`${qM}rxLayer`, {
```

#### 794. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10954` → after: `L10955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10955) · [Before (L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10954)

```diff
-               children: fI(`${hT}rxLayerShort`, {
+               children: yV(`${qM}rxLayerShort`, {
```

#### 795. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10961` → after: `L10962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10962) · [Before (L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10961)

```diff
-             "aria-label": fI(`${hT}rxLayerUp`),
+             "aria-label": yV(`${qM}rxLayerUp`),
```

#### 796. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10996-L10998` → after: `L10997-L10999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10997-L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10997-L10999) · [Before (L10996-L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10996-L10998)

```diff
-           ["fuel", `${CT}rxBarRods`, LI.fuelHeat],
-           ["cooling", `${CT}rxBarCooling`, LI.cooling],
-           ["size", `${CT}rxBarSize`, LI.size]
+           ["fuel", `${pM}rxBarRods`, GV.fuelHeat],
+           ["cooling", `${pM}rxBarCooling`, GV.cooling],
+           ["size", `${pM}rxBarSize`, GV.size]
```

#### 797. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11004` → after: `L11005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11005) · [Before (L11004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11004)

```diff
-           AI(`${CT}rxWhy_bars`)
+           kV(`${pM}rxWhy_bars`)
```

#### 798. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11008` → after: `L11009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11009) · [Before (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11008)

```diff
-           children: eI(`${CT}rxMost`, {
+           children: FV(`${pM}rxMost`, {
```

#### 799. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11046` → after: `L11047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11047) · [Before (L11046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11046)

```diff
-       } = (0, HX.C)(), {
+       } = (0, ji.D)(), {
```

#### 800. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11052` → after: `L11053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11053) · [Before (L11052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11052)

```diff
-       const vI = null !== (LI = eI.plan) && void 0 !== LI ? LI : bS(uI),
+       const jV = null !== (GV = FV.plan) && void 0 !== GV ? GV : Fy(dV),
```

#### 801. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11062` → after: `L11063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11063) · [Before (L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11062)

```diff
-         className: GX()("Baf2RxCore", null !== JI && void 0 !== JI ? JI : "plan"),
+         className: di()("Baf2RxCore", null !== eV && void 0 !== eV ? eV : "plan"),
```

#### 802. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11077` → after: `L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11078) · [Before (L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11077)

```diff
-               fI(`${CT}rxWhy_heat`)
+               yV(`${pM}rxWhy_heat`)
```

#### 803. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11081` → after: `L11082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11082) · [Before (L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11081)

```diff
-                 children: GI(`${CT}rxHeatPct`, {
+                 children: IV(`${pM}rxHeatPct`, {
```

#### 804. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11086` → after: `L11087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11087) · [Before (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11086)

```diff
-                 children: GI(`${CT}rxBand_${JI}`)
+                 children: IV(`${pM}rxBand_${eV}`)
```

#### 805. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11089` → after: `L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11090) · [Before (L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11089)

```diff
-               children: GI(`${CT}rxHeat`)
+               children: IV(`${pM}rxHeat`)
```

#### 806. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11097` → after: `L11098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11098) · [Before (L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11097)

```diff
-               children: [GI(`${CT}rxDamageLine`, {
+               children: [IV(`${pM}rxDamageLine`, {
```

#### 807. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11099` → after: `L11100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11100) · [Before (L11099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11099)

```diff
-               }), " \xb7 ", GI(`${CT}rxDamage_${zI}`), (0, Ga.jsx)("i", {
+               }), " \xb7 ", IV(`${pM}rxDamage_${oV}`), (0, Ml.jsx)("i", {
```

#### 808. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11102` → after: `L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11103) · [Before (L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11102)

```diff
-                     width: `${Math.min(100,pI)}%`
+                     width: `${Math.min(100,wV)}%`
```

#### 809. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11115` → after: `L11116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11116) · [Before (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11115)

```diff
-               fI(`${CT}rxWhy_heat`)
+               yV(`${pM}rxWhy_heat`)
```

#### 810. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11126` → after: `L11127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11127) · [Before (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11126)

```diff
-             fI(`${CT}rxWhy_perPellet`)
+             yV(`${pM}rxWhy_perPellet`)
```

#### 811. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11128` → after: `L11129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11129) · [Before (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11128)

```diff
-           children: GI(`${CT}rxPerPellet`, {
+           children: IV(`${pM}rxPerPellet`, {
```

#### 812. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11138` → after: `L11139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11139) · [Before (L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11138)

```diff
-         note: LI(`${CT}rxUpTo`, {
+         note: GV(`${pM}rxUpTo`, {
```

#### 813. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11143` → after: `L11144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11144) · [Before (L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11143)

```diff
-       const [AI, XI] = II.baf2RxStore, aI = XI > 0 ? AI / XI : 0, KI = String(Math.floor(100 * aI)), SI = null !== (eI = II.baf2RxStoreNetPerS) && void 0 !== eI ? eI : 0, fI = function(II) {
+       const [kV, iV] = VV.baf2RxStore, lV = iV > 0 ? kV / iV : 0, fV = String(Math.floor(100 * lV)), KV = null !== (FV = VV.baf2RxStoreNetPerS) && void 0 !== FV ? FV : 0, yV = function(VV) {
```

#### 814. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11145-L11146` → after: `L11146-L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11146-L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11146-L11147) · [Before (L11145-L11146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11145-L11146)

```diff
-         const [AI, XI] = null !== (LI = II.baf2RxStore) && void 0 !== LI ? LI : [0, 0], aI = null !== (eI = II.baf2RxStoreNetPerS) && void 0 !== eI ? eI : 0;
-         return XI > 0 && AI >= XI - 1 ? "running" === II.baf2RxState ? `${ty}rxStoreFull` : `${ty}rxStoreFullOnly` : aI > .05 ? `${ty}rxStoreLine` : aI < -.05 ? "running" === II.baf2RxState ? `${ty}rxStoreUsesMore` : `${ty}rxStoreDraining` : `${ty}rxStorePct`
+         const [kV, iV] = null !== (GV = VV.baf2RxStore) && void 0 !== GV ? GV : [0, 0], lV = null !== (FV = VV.baf2RxStoreNetPerS) && void 0 !== FV ? FV : 0;
+         return iV > 0 && kV >= iV - 1 ? "running" === VV.baf2RxState ? `${QX}rxStoreFull` : `${QX}rxStoreFullOnly` : lV > .05 ? `${QX}rxStoreLine` : lV < -.05 ? "running" === VV.baf2RxState ? `${QX}rxStoreUsesMore` : `${QX}rxStoreDraining` : `${QX}rxStorePct`
```

#### 815. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11149` → after: `L11150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11150) · [Before (L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11149)

```diff
-         note: LI(fI, fI === `${CT}rxStoreLine` ? {
+         note: GV(yV, yV === `${pM}rxStoreLine` ? {
```

#### 816. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11167` → after: `L11168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11168) · [Before (L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11167)

```diff
-       } = (0, HX.C)(), {
+       } = (0, ji.D)(), {
```

#### 817. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11171` → after: `L11172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11172) · [Before (L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11171)

```diff
-           XI = "cryo" === AI.HT,
+           iV = "cryo" === kV.gM,
```

#### 818. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11177` → after: `L11178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11178) · [Before (L11177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11177)

```diff
-           KI = AI.makersShort > 0 ? LI(XI ? `${CT}rxCryoAddMixer${eI?"":"s"}` : `${CT}rxWaterAddCondenser${eI?"":"s"}${aI}`, {
+           fV = kV.makersShort > 0 ? GV(iV ? `${pM}rxCryoAddMixer${FV?"":"s"}` : `${pM}rxWaterAddCondenser${FV?"":"s"}${lV}`, {
```

#### 819. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11179` → after: `L11180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11180) · [Before (L11179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11179)

```diff
-           }) : LI(`${CT}rxWaterNeeds`, {
+           }) : GV(`${pM}rxWaterNeeds`, {
```

#### 820. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11182` → after: `L11183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11183) · [Before (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11182)

```diff
-         } else if (null !== aI) KI = LI(`${CT}rxWaterRunsOut`, {
+         } else if (null !== lV) fV = GV(`${pM}rxWaterRunsOut`, {
```

#### 821. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11185` → after: `L11186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11186) · [Before (L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11185)

```diff
-         else if (AI.waterBeside > 0) KI = LI(`${CT}rxCryoPlusWater`, {
+         else if (kV.waterBeside > 0) fV = GV(`${pM}rxCryoPlusWater`, {
```

#### 822. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11192` → after: `L11193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11193) · [Before (L11192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11192)

```diff
-           SI = "rxWaterNoSupply" === II, KI = LI(`${CT}${II}`, {
+           KV = "rxWaterNoSupply" === VV, fV = GV(`${pM}${VV}`, {
```

#### 823. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11198-L11200` → after: `L11199-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11199-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11199-L11201) · [Before (L11198-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11198-L11200)

```diff
-           label: LI(XI ? `${CT}rxCryo` : `${CT}rxWater`),
-           number: `${ry(AI.usePerS)}/s`,
-           preview: eI ? `${ry(eI.coolPerS)}/s` : null,
+           label: GV(iV ? `${pM}rxCryo` : `${pM}rxWater`),
+           number: `${zX(kV.usePerS)}/s`,
+           preview: FV ? `${zX(FV.coolPerS)}/s` : null,
```

#### 824. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11204` → after: `L11205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11205) · [Before (L11204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11204)

```diff
-           why: XI ? `${CT}rxWhy_cryo` : `${CT}rxWhy_water`,
+           why: iV ? `${pM}rxWhy_cryo` : `${pM}rxWhy_water`,
```

#### 825. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11215` → after: `L11216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11216) · [Before (L11215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11215)

```diff
-             label: XI(`${CT}rxFuel`),
+             label: iV(`${pM}rxFuel`),
```

#### 826. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11218` → after: `L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11219) · [Before (L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11218)

```diff
-             note: aI.baf2RxFuel <= 0 ? XI(`${CT}rxFuelEmpty`) : SI > 0 ? XI(`${CT}rxFuelLeft`, {
+             note: lV.baf2RxFuel <= 0 ? iV(`${pM}rxFuelEmpty`) : KV > 0 ? iV(`${pM}rxFuelLeft`, {
```

#### 827. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11220` → after: `L11221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11221) · [Before (L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11220)

```diff
-             }) : XI(1 === fI ? `${CT}rxFuelPellet` : `${CT}rxFuelPellets`),
+             }) : iV(1 === yV ? `${pM}rxFuelPellet` : `${pM}rxFuelPellets`),
```

#### 828. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11224` → after: `L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11225) · [Before (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11224)

```diff
-               eI(`${CT}rxWhy_fuel`)
+               FV(`${pM}rxWhy_fuel`)
```

#### 829. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11253` → after: `L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11254) · [Before (L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11253)

```diff
-           settleLine: cI ? XI(`${CT}rxHeatSettles`, {
+           settleLine: RV ? iV(`${pM}rxHeatSettles`, {
```

#### 830. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11266` → after: `L11267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11267) · [Before (L11266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11266)

```diff
-             step: GI && aI.baf2RxFuel - aI.baf2RxPu > 0 ? uI : 0,
+             step: IV && lV.baf2RxFuel - lV.baf2RxPu > 0 ? dV : 0,
```

#### 831. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11273-L11274` → after: `L11274-L11275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11274-L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11274-L11275) · [Before (L11273-L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11273-L11274)

```diff
-             label: XI(`${CT}rxPowerOut`),
-             number: `\u26a1 ${ff(aI.baf2RxOut)}/s`,
+             label: iV(`${pM}rxPowerOut`),
+             number: `\u26a1 ${Ly(lV.baf2RxOut)}/s`,
```

#### 832. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11279` → after: `L11280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11280) · [Before (L11279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11279)

```diff
-               eI(`${CT}rxWhy_power`)
+               FV(`${pM}rxWhy_power`)
```

#### 833. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11283-L11285` → after: `L11284-L11286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11284-L11286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11284-L11286) · [Before (L11283-L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11283-L11285)

```diff
-             label: XI(`${CT}rxWaste`),
-             number: `${Math.floor(aI.baf2RxWaste)}/${KI.waste}`,
-             note: TI.full ? XI(`${CT}rxWasteFull`) : null !== TI.fullInS ? XI(`${CT}rxWasteFullIn`, {
+             label: iV(`${pM}rxWaste`),
+             number: `${Math.floor(lV.baf2RxWaste)}/${fV.waste}`,
+             note: MV.full ? iV(`${pM}rxWasteFull`) : null !== MV.fullInS ? iV(`${pM}rxWasteFullIn`, {
```

#### 834. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11287` → after: `L11288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11288) · [Before (L11287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11287)

```diff
-             }) : XI(`${CT}rxWasteSpent`),
+             }) : iV(`${pM}rxWasteSpent`),
```

#### 835. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11291` → after: `L11292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11292) · [Before (L11291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11291)

```diff
-               eI(`${CT}rxWhy_waste`)
+               FV(`${pM}rxWhy_waste`)
```

#### 836. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11305` → after: `L11306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11306) · [Before (L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11305)

```diff
-       } = (0, HX.C)(), XI = LI.plan;
+       } = (0, ji.D)(), iV = GV.plan;
```

#### 837. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11308` → after: `L11309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11309) · [Before (L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11308)

```diff
-         KI = AI(`${CT}rxPlanAtFull`);
+         fV = kV(`${pM}rxPlanAtFull`);
```

#### 838. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11315-L11316` → after: `L11316-L11317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11316-L11317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11316-L11317) · [Before (L11315-L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11315-L11316)

```diff
-             label: AI(`${CT}rxFuel`),
-             number: AI(`${CT}rxPlanPerMin`, {
+             label: kV(`${pM}rxFuel`),
+             number: kV(`${pM}rxPlanPerMin`, {
```

#### 839. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11319` → after: `L11320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11320) · [Before (L11319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11319)

```diff
-             note: AI(`${CT}rxPlanPellets`),
+             note: kV(`${pM}rxPlanPellets`),
```

#### 840. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11321` → after: `L11322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11322) · [Before (L11321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11321)

```diff
-               eI(`${CT}rxWhy_fuel`)
+               FV(`${pM}rxWhy_fuel`)
```

#### 841. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11325-L11328` → after: `L11326-L11329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11326-L11329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11326-L11329) · [Before (L11325-L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11325-L11328)

```diff
-             label: AI(`${CT}rxWater`),
-             number: `${ry(XI.waterPerS)}/s`,
-             note: LI.status.baf2RxCryoOpen && XI.waterPerS > 0 ? AI(`${CT}rxPlanOrCryo`, {
-               rate: ry(rS(XI, aL.f) * aL.j)
+             label: kV(`${pM}rxWater`),
+             number: `${zX(iV.waterPerS)}/s`,
+             note: GV.status.baf2RxCryoOpen && iV.waterPerS > 0 ? kV(`${pM}rxPlanOrCryo`, {
+               rate: zX(zK(iV, lG.h) * lG.p)
```

#### 842. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11331` → after: `L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11332) · [Before (L11331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11331)

```diff
-               eI(`${CT}rxWhy_water`)
+               FV(`${pM}rxWhy_water`)
```

#### 843. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11349` → after: `L11350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11350) · [Before (L11349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11349)

```diff
-           settleLine: null === aI ? null : AI(`${CT}rxPlanHeat`, {
+           settleLine: null === lV ? null : kV(`${pM}rxPlanHeat`, {
```

#### 844. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11369-L11370` → after: `L11370-L11371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11370-L11371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11370-L11371) · [Before (L11369-L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11369-L11370)

```diff
-             label: AI(`${CT}rxPowerOut`),
-             number: `\u26a1 ${ff(XI.max)}/s`,
+             label: kV(`${pM}rxPowerOut`),
+             number: `\u26a1 ${Ly(iV.max)}/s`,
```

#### 845. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11373` → after: `L11374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11374) · [Before (L11373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11373)

```diff
-               eI(`${CT}rxWhy_power`)
+               FV(`${pM}rxWhy_power`)
```

#### 846. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11377-L11378` → after: `L11378-L11379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11378-L11379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11378-L11379) · [Before (L11377-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11377-L11378)

```diff
-             label: AI(`${CT}rxWaste`),
-             number: AI(`${CT}rxPlanPerMin`, {
+             label: kV(`${pM}rxWaste`),
+             number: kV(`${pM}rxPlanPerMin`, {
```

#### 847. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11381` → after: `L11382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11382) · [Before (L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11381)

```diff
-             note: AI(`${CT}rxWasteSpent`),
+             note: kV(`${pM}rxWasteSpent`),
```

#### 848. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11383` → after: `L11384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11384) · [Before (L11383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11383)

```diff
-               eI(`${CT}rxWhy_waste`)
+               FV(`${pM}rxWhy_waste`)
```

#### 849. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11403` → after: `L11404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11404) · [Before (L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11403)

```diff
-       } = (0, HX.C)(), SI = Ey(XI), {
+       } = (0, ji.D)(), KV = xX(iV), {
```

#### 850. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11437` → after: `L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11438) · [Before (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11437)

```diff
-             rods: null !== (LI = null === (eI = II.plan) || void 0 === eI ? void 0 : eI.rods) && void 0 !== LI ? LI : 0,
+             rods: null !== (GV = null === (FV = VV.plan) || void 0 === FV ? void 0 : FV.rods) && void 0 !== GV ? GV : 0,
```

#### 851. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11448` → after: `L11449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11449) · [Before (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11448)

```diff
-             key: `${qS}rxApartScram`,
+             key: `${hK}rxApartScram`,
```

#### 852. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11451` → after: `L11452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11452) · [Before (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11451)

```diff
-             key: `${qS}rxApartCooling`,
+             key: `${hK}rxApartCooling`,
```

#### 853. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11457-L11459` → after: `L11458-L11460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11458-L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11458-L11460) · [Before (L11457-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11457-L11459)

```diff
-         [WI, FI, lI] = null !== (LI = null === SI || void 0 === SI ? void 0 : SI.dims) && void 0 !== LI ? LI : [0, 0, 0],
-         nI = `${WI}\xd7${FI}\xd7${lI}`;
-       return (0, Ga.jsx)(aK.b, {
+         [pV, aV, BV] = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.dims) && void 0 !== GV ? GV : [0, 0, 0],
+         mV = `${pV}\xd7${aV}\xd7${BV}`;
+       return (0, Ml.jsx)(If.d, {
```

#### 854. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11477` → after: `L11478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11478) · [Before (L11477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11477)

```diff
-                   children: KI(`${nT}rxTitle`)
+                   children: fV(`${EM}rxTitle`)
```

#### 855. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11483` → after: `L11484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11484) · [Before (L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11483)

```diff
-                     "aria-label": KI(`${nT}rxChangeSize`),
+                     "aria-label": fV(`${EM}rxChangeSize`),
```

#### 856. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11491` → after: `L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11492) · [Before (L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11491)

```diff
-                       }).scram && LI.heat < US ? cI(!0) : TI(II ? `${nT}rxResizeCooling` : `${nT}rxResizeHot`, {
+                       }).scram && GV.heat < mK ? RV(!0) : MV(VV ? `${EM}rxResizeCooling` : `${EM}rxResizeHot`, {
```

#### 857. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11496` → after: `L11497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11497) · [Before (L11496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11496)

```diff
-                   }) : nI, " \xb7 ", KI(zI ? null !== (eI = null === wI || void 0 === wI ? void 0 : wI.label) && void 0 !== eI ? eI : `${nT}rxState_running` : `${nT}rxSubPlanShort`)]
+                   }) : mV, " \xb7 ", fV(oV ? null !== (FV = null === qV || void 0 === qV ? void 0 : qV.label) && void 0 !== FV ? FV : `${EM}rxState_running` : `${EM}rxSubPlanShort`)]
```

#### 858. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11512` → after: `L11513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11513) · [Before (L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11512)

```diff
-               }), (0, Ga.jsx)(KK.i, {
+               }), (0, Ml.jsx)(df.g, {
```

#### 859. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11526` → after: `L11527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11527) · [Before (L11526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11526)

```diff
-               text: UI ? `${AT(KI,mI)} ${KI(`${nT}rxTapHint`)}` : AT(KI, mI),
+               text: TV ? `${yM(fV,AV)} ${fV(`${EM}rxTapHint`)}` : yM(fV, AV),
```

#### 860. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11532` → after: `L11533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11533) · [Before (L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11532)

```diff
-                 children: KI(`${nT}rxNotYours`)
+                 children: fV(`${EM}rxNotYours`)
```

#### 861. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11574-L11576` → after: `L11575-L11577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11575-L11577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11575-L11577) · [Before (L11574-L11576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11574-L11576)

```diff
-               title: `${nT}rxResizeConfirmTitle`,
-               body: `${nT}rxResizeConfirmBody`,
-               yes: `${nT}rxChangeSize`,
+               title: `${EM}rxResizeConfirmTitle`,
+               body: `${EM}rxResizeConfirmBody`,
+               yes: `${EM}rxChangeSize`,
```

#### 862. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11626` → after: `L11627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11627) · [Before (L11626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11626)

```diff
-       } = (0, TS.d)(), hI = yS.featureFlags.useSocialFeatures && BI.isLoggedIn(), [pI, zI] = (0, AI.useState)((() => eI.get()));
+       } = (0, gK.e)(), YV = eK.featureFlags.useSocialFeatures && gV.isLoggedIn(), [wV, oV] = (0, kV.useState)((() => FV.get()));
```

#### 863. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11649` → after: `L11650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11650) · [Before (L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11649)

```diff
-           openSocial: hI ? JI : null
+           openSocial: YV ? eV : null
```

#### 864. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11683` → after: `L11684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11684) · [Before (L11683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11683)

```diff
-     var ZT = eI(65578);
+     var vM = FV(65374);
```

#### 865. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11716` → after: `L11717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11717) · [Before (L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11716)

```diff
-         })), this.remPx = 16, this.my = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.Xp = () => {
+         })), this.remPx = 16, this.tX = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.vY = () => {
```

#### 866. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11718` → after: `L11719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11719) · [Before (L11718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11718)

```diff
-         }, window.addEventListener("resize", this.Xp)
+         }, window.addEventListener("resize", this.vY)
```

#### 867. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11731` → after: `L11732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11732) · [Before (L11731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11731)

```diff
-         this.my.length = 0, this.hud && this.my.push(...this.hud.boxes(performance.now()));
+         this.tX.length = 0, this.hud && this.tX.push(...this.hud.boxes(performance.now()));
```

#### 868. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11740` → after: `L11741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11741) · [Before (L11740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11740)

```diff
-           }(null !== (XI = aI.element.dataset.crowded) && void 0 !== XI ? XI : "no") !== LI && ("no" === LI ? delete aI.element.dataset.crowded : aI.element.dataset.crowded = LI), "hidden" !== LI && (0, ZT.b)(aI.element, aI.x, aI.y)
+           }(null !== (iV = lV.element.dataset.crowded) && void 0 !== iV ? iV : "no") !== GV && ("no" === GV ? delete lV.element.dataset.crowded : lV.element.dataset.crowded = GV), "hidden" !== GV && (0, vM.e)(lV.element, lV.x, lV.y)
```

#### 869. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11748` → after: `L11749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11749) · [Before (L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11748)

```diff
-           SI = this.my;
+           KV = this.tX;
```

#### 870. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11754` → after: `L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11755) · [Before (L11754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11754)

```diff
-         this.observer.disconnect(), window.removeEventListener("resize", this.Xp)
+         this.observer.disconnect(), window.removeEventListener("resize", this.vY)
```

#### 871. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11768` → after: `L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11769) · [Before (L11768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11768)

```diff
-           const II = null !== (LI = this.cards[eI][0]) && void 0 !== LI ? LI : null;
+           const VV = null !== (GV = this.cards[FV][0]) && void 0 !== GV ? GV : null;
```

#### 872. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11795` → after: `L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11796) · [Before (L11795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11795)

```diff
-         (eI && this.sizes.unobserve(eI), this.watched[II] = LI, this.stale = !0, LI && this.sizes.observe(LI), 0 === II) && (null === (AI = this.hud) || void 0 === AI || AI.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (XI = null == … [truncated]
+         (FV && this.sizes.unobserve(FV), this.watched[VV] = GV, this.stale = !0, GV && this.sizes.observe(GV), 0 === VV) && (null === (kV = this.hud) || void 0 === kV || kV.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (iV = null == … [truncated]
```

#### 873. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11803` → after: `L11804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11804) · [Before (L11803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11803)

```diff
-     var xT = eI(65586);
+     var sM = FV(65376);
```

#### 874. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11850` → after: `L11851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11851) · [Before (L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11850)

```diff
-           const aI = (0, xT.b)(XI, II, LI, AI.pos, 1.05, 24);
+           const lV = (0, sM.e)(iV, VV, GV, kV.pos, 1.05, 24);
```

#### 875. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11877` → after: `L11878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11878) · [Before (L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11877)

```diff
-         } = (0, HX.C)(), aI = function(II, LI) {
+         } = (0, ji.D)(), lV = function(VV, GV) {
```

#### 876. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11882` → after: `L11883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11883) · [Before (L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11882)

```diff
-             return null !== II && void 0 !== II ? II : rT.noFuel
+             return null !== VV && void 0 !== VV ? VV : zM.noFuel
```

#### 877. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11892` → after: `L11893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11893) · [Before (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11892)

```diff
-             children: (0, Ga.jsx)(cX.b, {
+             children: (0, Ml.jsx)(ei.e, {
```

#### 878. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11901` → after: `L11902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11902) · [Before (L11901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11901)

```diff
-             children: XI(`buildAFactory2Game:stallTag_${LI}`)
+             children: iV(`buildAFactory2Game:stallTag_${GV}`)
```

#### 879. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11921` → after: `L11922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11922) · [Before (L11921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11921)

```diff
-       tT = ae.i + 150;
+       QM = lF.h + 150;
```

#### 880. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11928` → after: `L11929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11929) · [Before (L11928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11928)

```diff
-         null === this.offset || eI < this.offset ? this.offset = eI : this.offset = Math.min(eI, this.offset + .02 * (LI - this.sampledAt)), this.sampledAt = LI
+         null === this.offset || FV < this.offset ? this.offset = FV : this.offset = Math.min(FV, this.offset + .02 * (GV - this.sampledAt)), this.sampledAt = GV
```

#### 881. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11932` → after: `L11933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11933) · [Before (L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11932)

```diff
-         return II + (null !== (LI = this.offset) && void 0 !== LI ? LI : 0) + tT
+         return VV + (null !== (GV = this.offset) && void 0 !== GV ? GV : 0) + QM
```

#### 882. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11935` → after: `L11936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11936) · [Before (L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11935)

```diff
-     var PT = eI(65595);
+     var GL = FV(65384);
```

#### 883. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11989` → after: `L11990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11990) · [Before (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11989)

```diff
-       const fI = ae.f * (null !== KI && void 0 !== KI ? KI : 1),
+       const yV = lF.c * (null !== fV && void 0 !== fV ? fV : 1),
```

#### 884. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11999` → after: `L12000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12000) · [Before (L11999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11999)

```diff
-       for (const HI of null !== SI && void 0 !== SI ? SI : []) TI[HI >> 1] |= 1 & HI ? 2 : 1;
+       for (const LV of null !== KV && void 0 !== KV ? KV : []) MV[LV >> 1] |= 1 & LV ? 2 : 1;
```

#### 885. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12006` → after: `L12007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12007) · [Before (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12006)

```diff
-         eD: yI,
+         uC: XV,
```

#### 886. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12013` → after: `L12014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12014) · [Before (L12013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12013)

```diff
-           return eH(LI, (0, ae.z)(LI, AI, eI, fI).at)
+           return KL(GV, (0, lF.w)(GV, kV, FV, yV).at)
```

#### 887. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12039-L12041` → after: `L12040-L12042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12040-L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12040-L12042) · [Before (L12039-L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12039-L12041)

```diff
-         aI = XI ? II.edges[eI] : II.eD[eI],
-         KI = XI ? II.eD[eI] : II.edges[eI + 1],
-         SI = XI ? 2 * AI : 2 * AI - 1;
+         lV = iV ? VV.edges[FV] : VV.uC[FV],
+         fV = iV ? VV.uC[FV] : VV.edges[FV + 1],
+         KV = iV ? 2 * kV : 2 * kV - 1;
```

#### 888. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12058` → after: `L12059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12059) · [Before (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12058)

```diff
-         }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.Xp = () => {
+         }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.vY = () => {
```

#### 889. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12070` → after: `L12071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12071) · [Before (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12070)

```diff
-         for (const [AI, XI, aI, KI] of II.baf2BeltMoveList) null === XI ? this.queue(eI - aI, null, AI, null, null, null !== KI && void 0 !== KI ? KI : 0) : this.queue(eI - aI, null, AI, XI, null !== KI && void 0 !== KI ? KI : null, 0);
+         for (const [kV, iV, lV, fV] of VV.baf2BeltMoveList) null === iV ? this.queue(FV - lV, null, kV, null, null, null !== fV && void 0 !== fV ? fV : 0) : this.queue(FV - lV, null, kV, iV, null !== fV && void 0 !== fV ? fV : null, 0);
```

#### 890. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12074` → after: `L12075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12075) · [Before (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12074)

```diff
-         this.pool = new PT.b(II, {
+         this.pool = new GL.c(VV, {
```

#### 891. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12077` → after: `L12078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12078) · [Before (L12077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12077)

```diff
-         }, 64), this.Xp(), window.addEventListener("resize", this.Xp)
+         }, 64), this.vY(), window.addEventListener("resize", this.vY)
```

#### 892. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12098` → after: `L12099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12099) · [Before (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12098)

```diff
-           II.changed = !1, II.loop && (aH(II, XI), (0, ae.u)(II.items, II.length, XI, II.cellsPerMs));
+           VV.changed = !1, VV.loop && (dL(VV, iV), (0, lF.p)(VV.items, VV.length, iV, VV.cellsPerMs));
```

#### 893. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12102-L12103` → after: `L12103-L12104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12103-L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12103-L12104) · [Before (L12102-L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12102-L12103)

```diff
-               AI = (0, ae.B)(eI.at, aI, XI, II.cellsPerMs);
-             if (aI = AI - ae.n, KH(II, AI)) {
+               kV = (0, lF.y)(FV.at, lV, iV, VV.cellsPerMs);
+             if (lV = kV - lF.j, XL(VV, kV)) {
```

#### 894. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12119` → after: `L12120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12120) · [Before (L12119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12119)

```diff
-         window.removeEventListener("resize", this.Xp), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (II = this.pool) || void 0 === II || II.dispose(), this.pool = null
+         window.removeEventListener("resize", this.vY), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (VV = this.pool) || void 0 === VV || VV.dispose(), this.pool = null
```

#### 895. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12177` → after: `L12178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12178) · [Before (L12177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12177)

```diff
-         II.changed = !0, II.loop && (aH(II, eI), (0, ae.u)(II.items, II.length, eI, II.cellsPerMs)), null !== AI && null !== XI ? (0, ae.y)(II.items, II.length, eH(AI, eI), XI, eI, II.cellsPerMs) : null !== AI ? II.items.push(eH(AI, eI)) : II.items.length > aI && this.release((0, … [truncated]
+         VV.changed = !0, VV.loop && (dL(VV, FV), (0, lF.p)(VV.items, VV.length, FV, VV.cellsPerMs)), null !== kV && null !== iV ? (0, lF.s)(VV.items, VV.length, KL(kV, FV), iV, FV, VV.cellsPerMs) : null !== kV ? VV.items.push(KL(kV, FV)) : VV.items.length > lV && this.release((0, … [truncated]
```

#### 896. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12190-L12191` → after: `L12191-L12192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12191-L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12191-L12192) · [Before (L12190-L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12190-L12191)

```diff
-     var uH = eI(42380),
-       yH = eI(65602);
+     var RL = FV(42367),
+       eL = FV(65386);
```

#### 897. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12201` → after: `L12202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12202) · [Before (L12201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12201)

```diff
-         return (0, MG.i)(wX, eI), (0, AI.useEffect)((() => {
+         return (0, uI.d)(Ai, FV), (0, kV.useEffect)((() => {
```

#### 898. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12206` → after: `L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12207) · [Before (L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12206)

```diff
-       const [KI, SI] = LI, fI = aI > KI ? KI : null !== SI && aI < SI ? SI : null, GI = {
+       const [fV, KV] = GV, yV = lV > fV ? fV : null !== KV && lV < KV ? KV : null, IV = {
```

#### 899. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12214` → after: `L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12215) · [Before (L12214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12214)

```diff
-         children: XI(`${QG}${null===fI?"questDepthReached":"questDepth"}`, GI)
+         children: iV(`${vI}${null===yV?"questDepthReached":"questDepth"}`, IV)
```

#### 900. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12233` → after: `L12234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12234) · [Before (L12233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12233)

```diff
-             children: AI(`${QG}questAlsoDownHere`)
+             children: kV(`${vI}questAlsoDownHere`)
```

#### 901. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12240` → after: `L12241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12241) · [Before (L12240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12240)

```diff
-                 "aria-label": AI(`${QG}questAlsoItem`, {
+                 "aria-label": kV(`${vI}questAlsoItem`, {
```

#### 902. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12249` → after: `L12250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12250) · [Before (L12249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12249)

```diff
-                   children: `${XI}/${aI}`
+                   children: `${iV}/${lV}`
```

#### 903. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12252` → after: `L12253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12253) · [Before (L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12252)

```diff
-                   children: AI(`${QG}questAlsoDepth`, {
+                   children: kV(`${vI}questAlsoDepth`, {
```

#### 904. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12280` → after: `L12281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12281) · [Before (L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12280)

```diff
-       return AI > 0 ? AI : II
+       return kV > 0 ? kV : VV
```

#### 905. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12305-L12306` → after: `L12306-L12307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12306-L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12306-L12307) · [Before (L12305-L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12305-L12306)

```diff
-     var BH = eI(6254),
-       hH = eI(6744);
+     var tL = FV(6425),
+       qL = FV(6920);
```

#### 906. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12321-L12322` → after: `L12322-L12323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12322-L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12322-L12323) · [Before (L12321-L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12321-L12322)

```diff
-           SI = `${KI}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
-         return (0, yH.e)(SI, [AI, XI], (() => {
+           KV = `${fV}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
+         return (0, eL.c)(KV, [kV, iV], (() => {
```

#### 907. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12324` → after: `L12325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12325) · [Before (L12324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12324)

```diff
-           if (0 === aI.length && !(0, hH.h)()) return;
+           if (0 === lV.length && !(0, qL.f)()) return;
```

#### 908. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12331` → after: `L12332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12332) · [Before (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12331)

```diff
-             II.style.setProperty("--baf2-quest-room", `${eI}px`), II.classList.toggle("NoRoom", eI < 150)
+             VV.style.setProperty("--baf2-quest-room", `${FV}px`), VV.classList.toggle("NoRoom", FV < 150)
```

#### 909. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12337` → after: `L12338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12338) · [Before (L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12337)

```diff
-                 aI = (0, BH.i)(XI.left, XI.right, AI.top + eI);
+                 lV = (0, tL.l)(iV.left, iV.right, kV.top + FV);
```

#### 910. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12349` → after: `L12350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12350) · [Before (L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12349)

```diff
-                 KI = XI ? II : Math.max(II, Math.min(AI - aI / 2, LI - aI));
+                 fV = iV ? VV : Math.max(VV, Math.min(kV - lV / 2, GV - lV));
```

#### 911. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12354` → after: `L12355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12355) · [Before (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12354)

```diff
-             }(uI, yI, HI, TI, (0, fa.e)());
+             }(dV, XV, LV, MV, (0, Xl.c)());
```

#### 912. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12357` → after: `L12358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12358) · [Before (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12357)

```diff
-             JI = HI <= cI + 8 ? HI : cH(cI, JH(XI), 8);
+             eV = LV <= RV + 8 ? LV : oL(RV, OL(iV), 8);
```

#### 913. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12362` → after: `L12363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12363) · [Before (L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12362)

```diff
-               JI = LI <= cI + 8 ? LI : cH(cI, JH(XI), 8)
+               eV = GV <= RV + 8 ? GV : oL(RV, OL(iV), 8)
```

#### 914. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12365` → after: `L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12366) · [Before (L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12365)

```diff
-           II.style.top = `${vI}px`, II.style.maxHeight = `${JI}px`
+           VV.style.top = `${jV}px`, VV.style.maxHeight = `${eV}px`
```

#### 915. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12389` → after: `L12390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12390) · [Before (L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12389)

```diff
-           children: eI(`${QG}questStepsDone`, {
+           children: FV(`${vI}questStepsDone`, {
```

#### 916. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12411` → after: `L12412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12412) · [Before (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12411)

```diff
-       const XI = (0, MG.m)(CX, eI.get()),
+       const iV = (0, uI.f)(qi, FV.get()),
```

#### 917. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12415-L12418` → after: `L12416-L12419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12416-L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12416-L12419) · [Before (L12415-L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12415-L12418)

```diff
-         } = (0, HX.C)(),
-         fI = (0, fa.h)(),
-         GI = (0, KX.l)(),
-         uI = "inventory" === (0, SX.t)(GI),
+         } = (0, ji.D)(),
+         yV = (0, Xl.f)(),
+         IV = (0, Ki.k)(),
+         dV = "inventory" === (0, yi.x)(IV),
```

#### 918. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12430` → after: `L12431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12431) · [Before (L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12430)

```diff
-         cI = fI ? vI : function(II, LI) {
+         RV = yV ? jV : function(VV, GV) {
```

#### 919. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12448` → after: `L12449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12449) · [Before (L12448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12448)

```diff
-         zI = pI ? SI(`${QG}questLineComplete`) : XI.tier ? qG(SI, XI.tier) : SI(`${QG}currentQuest`),
+         oV = wV ? KV(`${vI}questLineComplete`) : iV.tier ? zI(KV, iV.tier) : KV(`${vI}currentQuest`),
```

#### 920. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12462` → after: `L12463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12463) · [Before (L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12462)

```diff
-             fI = SI >= 0 ? SI : KI(!1);
+             yV = KV >= 0 ? KV : fV(!1);
```

#### 921. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12467` → after: `L12468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12468) · [Before (L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12467)

```diff
-       return (0, Ga.jsx)(uH.h, {
+       return (0, Ml.jsx)(RL.f, {
```

#### 922. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12486` → after: `L12487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12487) · [Before (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12486)

```diff
-                     "aria-label": SI(`${QG}questPlaceLabel`, {
+                     "aria-label": KV(`${vI}questPlaceLabel`, {
```

#### 923. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12490` → after: `L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12491) · [Before (L12490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12490)

```diff
-                     children: SI(`${QG}questPlace`, {
+                     children: KV(`${vI}questPlace`, {
```

#### 924. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12501` → after: `L12502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12502) · [Before (L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12501)

```diff
-                 children: SI(`${QG}${XI.name[0]}`, EG(XI.name[1]))
+                 children: KV(`${vI}${iV.name[0]}`, HI(iV.name[1]))
```

#### 925. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12516` → after: `L12517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12517) · [Before (L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12516)

```diff
-                     children: SI(`${QG}questStepsToggle`, {
+                     children: KV(`${vI}questStepsToggle`, {
```

#### 926. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12532` → after: `L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12533) · [Before (L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12532)

```diff
-                     children: [(null !== (aI = BI[LI]) && void 0 !== aI ? aI : 0) > 0 && (0, Ga.jsx)(zH, {
+                     children: [(null !== (lV = gV[GV]) && void 0 !== lV ? lV : 0) > 0 && (0, Ml.jsx)(TL, {
```

#### 927. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12546` → after: `L12547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12547) · [Before (L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12546)

```diff
-                 })), (null !== (LI = BI[JI.length]) && void 0 !== LI ? LI : 0) > 0 && (0, Ga.jsx)(zH, {
+                 })), (null !== (GV = gV[eV.length]) && void 0 !== GV ? GV : 0) > 0 && (0, Ml.jsx)(TL, {
```

#### 928. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12556` → after: `L12557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12557) · [Before (L12556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12556)

```diff
-                 children: [SI(`${QG}questReward`), (0, Ga.jsx)(YG, {
+                 children: [KV(`${vI}questReward`), (0, Ml.jsx)(xI, {
```

#### 929. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12566` → after: `L12567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12567) · [Before (L12566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12566)

```diff
-                 children: SI(`${QG}questSide`)
+                 children: KV(`${vI}questSide`)
```

#### 930. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12569` → after: `L12570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12570) · [Before (L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12569)

```diff
-                 children: SI(`${QG}${XI.side.name[0]}`, EG(XI.side.name[1]))
+                 children: KV(`${vI}${iV.side.name[0]}`, HI(iV.side.name[1]))
```

#### 931. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12627` → after: `L12628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12628) · [Before (L12627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12627)

```diff
-         }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === II.baf2ToastStyle ? 1500 : LI), this.zy();
+         }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === VV.baf2ToastStyle ? 1500 : GV), this.wX();
```

#### 932. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12637-L12638` → after: `L12638-L12639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12638-L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12638-L12639) · [Before (L12637-L12638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12637-L12638)

```diff
-         }, this.zy(), this.timer = setTimeout((() => {
-           this.timer = null, this.view = null, this.zy()
+         }, this.wX(), this.timer = setTimeout((() => {
+           this.timer = null, this.view = null, this.wX()
```

#### 933. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12650` → after: `L12651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12651) · [Before (L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12650)

```diff
-         pX.i.zy(wH, this.view, !0)
+         oi.i.wX(aL, this.view, !0)
```

#### 934. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12653` → after: `L12654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12654) · [Before (L12653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12653)

```diff
-     var UH = eI(97);
+     var mL = FV(89);
```

#### 935. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12665-L12666` → after: `L12666-L12667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12666-L12667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12666-L12667) · [Before (L12665-L12666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12665-L12666)

```diff
-       const eI = (0, MG.m)(wH, LI.get()),
-         AI = null !== (0, KX.o)(),
+       const FV = (0, uI.f)(aL, GV.get()),
+         kV = null !== (0, Ki.q)(),
```

#### 936. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12680` → after: `L12681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12681) · [Before (L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12680)

```diff
-             children: (0, Ga.jsx)(JX.b, {
+             children: (0, Ml.jsx)(gi.c, {
```

#### 937. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12688` → after: `L12689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12689) · [Before (L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12688)

```diff
-       }), document.body) : (0, Ga.jsx)(uH.h, {
+       }), document.body) : (0, Ml.jsx)(RL.f, {
```

#### 938. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12706` → after: `L12707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12707) · [Before (L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12706)

```diff
-         }(II) ? this.held = II : this.show(II)
+         }(VV) ? this.held = VV : this.show(VV)
```

#### 939. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12719-L12720` → after: `L12720-L12721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12720-L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12720-L12721) · [Before (L12719-L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12719-L12720)

```diff
-         }, this.zy(), this.timer = setTimeout((() => {
-           this.timer = null, this.view = null, this.zy()
+         }, this.wX(), this.timer = setTimeout((() => {
+           this.timer = null, this.view = null, this.wX()
```

#### 940. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12730` → after: `L12731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12731) · [Before (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12730)

```diff
-         pX.i.zy(FH, this.view, !0)
+         oi.i.wX(UL, this.view, !0)
```

#### 941. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12741` → after: `L12742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12742) · [Before (L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12741)

```diff
-       } = (0, HX.C)(), XI = (0, MG.m)(FH, eI.get());
+       } = (0, ji.D)(), iV = (0, uI.f)(UL, FV.get());
```

#### 942. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12750` → after: `L12751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12751) · [Before (L12750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12750)

```diff
-           "--baf2-area-ms": `${XI.ms}ms`
+           "--baf2-area-ms": `${iV.ms}ms`
```

#### 943. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12762` → after: `L12763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12763) · [Before (L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12762)

```diff
-           children: null !== (LI = aI.baf2AreaNameText) && void 0 !== LI ? LI : AI(aI.baf2AreaName)
+           children: null !== (GV = lV.baf2AreaNameText) && void 0 !== GV ? GV : kV(lV.baf2AreaName)
```

#### 944. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12803` → after: `L12804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12804) · [Before (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12803)

```diff
-         this.view = II, pX.i.zy(DH, II, !0)
+         this.view = VV, oi.i.wX(uL, VV, !0)
```

#### 945. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12820` → after: `L12821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12821) · [Before (L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12820)

```diff
-       const eI = (0, MG.m)(DH, LI.get());
+       const FV = (0, uI.f)(uL, GV.get());
```

#### 946. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12834` → after: `L12835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12835) · [Before (L12834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12834)

```diff
-       } = (0, HX.C)(), {
+       } = (0, ji.D)(), {
```

#### 947. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12874` → after: `L12875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12875) · [Before (L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12874)

```diff
-       } = (0, HX.C)(), AI = function(II, LI) {
+       } = (0, ji.D)(), kV = function(VV, GV) {
```

#### 948. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12897` → after: `L12898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12898) · [Before (L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12897)

```diff
-       return null === AI ? null : (0, Ga.jsx)(uH.h, {
+       return null === kV ? null : (0, Ml.jsx)(RL.f, {
```

#### 949. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12910` → after: `L12911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12911) · [Before (L12910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12910)

```diff
-         return `${(40*Math.cos(LI)).toFixed(2)} ${(40*Math.sin(LI)).toFixed(2)}`
+         return `${(40*Math.cos(GV)).toFixed(2)} ${(40*Math.sin(GV)).toFixed(2)}`
```

#### 950. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12912` → after: `L12913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12913) · [Before (L12912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12912)

```diff
-       return `M ${II(160)} A 40 40 0 1 1 ${II(380)}`
+       return `M ${VV(160)} A 40 40 0 1 1 ${VV(380)}`
```

#### 951. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12922` → after: `L12923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12923) · [Before (L12922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12922)

```diff
-           const II = `${eI},${AI},${XI}`,
+           const VV = `${FV},${kV},${iV}`,
```

#### 952. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12924` → after: `L12925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12925) · [Before (L12924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12924)

```diff
-           null === aI ? LI = this.labels.delete(II) || LI : SI && SI.item === aI && (SI.count === KI || SI.count >= 0 && KI >= 0) ? SI.count !== KI && (SI.count = KI, this.writeCount(II, KI)) : (this.labels.set(II, {
+           null === lV ? GV = this.labels.delete(VV) || GV : KV && KV.item === lV && (KV.count === fV || KV.count >= 0 && fV >= 0) ? KV.count !== fV && (KV.count = fV, this.writeCount(VV, fV)) : (this.labels.set(VV, {
```

#### 953. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12937` → after: `L12938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12938) · [Before (L12937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12937)

```diff
-         const LI = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${II}`;
+         const GV = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${VV}`;
```

#### 954. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12941` → after: `L12942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12942) · [Before (L12941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12941)

```diff
-           eI ? (this.countElements.set(LI, eI), this.writeCount(II, null !== (AI = null === (XI = this.labels.get(II)) || void 0 === XI ? void 0 : XI.count) && void 0 !== AI ? AI : -1)) : (this.countElements.delete(LI), this.countRefs.delete(LI))
+           FV ? (this.countElements.set(GV, FV), this.writeCount(VV, null !== (kV = null === (iV = this.labels.get(VV)) || void 0 === iV ? void 0 : iV.count) && void 0 !== kV ? kV : -1)) : (this.countElements.delete(GV), this.countRefs.delete(GV))
```

#### 955. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12946` → after: `L12947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12947) · [Before (L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12946)

```diff
-         for (const [LI, eI] of this.labels) this.writePart(`words|${LI}`, II(eI.count), eI.count)
+         for (const [GV, FV] of this.labels) this.writePart(`words|${GV}`, VV(FV.count), FV.count)
```

#### 956. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12949` → after: `L12950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12950) · [Before (L12949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12949)

```diff
-         this.writePart(`bare|${II}`, aa(LI), LI), this.countElements.has(`words|${II}`) && this.writePart(`words|${II}`, this.countWords(LI), LI)
+         this.writePart(`bare|${VV}`, yl(GV), GV), this.countElements.has(`words|${VV}`) && this.writePart(`words|${VV}`, this.countWords(GV), GV)
```

#### 957. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12961` → after: `L12962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12962) · [Before (L12961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12961)

```diff
-         return this.labels.get(`${II[0]},${II[1]},${II[2]}`)
+         return this.labels.get(`${VV[0]},${VV[1]},${VV[2]}`)
```

#### 958. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12985` → after: `L12986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12986) · [Before (L12985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12985)

```diff
-             (0, ZT.d)(aI, !0);
+             (0, vM.f)(lV, !0);
```

#### 959. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12988` → after: `L12989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R12989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12989) · [Before (L12988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12988)

```diff
-           const KI = (0, xT.b)(aI, II, LI, XI.pos, 1.1, 24);
+           const fV = (0, sM.e)(lV, VV, GV, iV.pos, 1.1, 24);
```

#### 960. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12999` → after: `L13000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13000) · [Before (L12999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12999)

```diff
-           children: (0, Ga.jsx)(cX.b, {
+           children: (0, Ml.jsx)(ei.e, {
```

#### 961. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13036` → after: `L13037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13037) · [Before (L13036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13036)

```diff
-         } = (0, HX.C)(), [XI, aI] = (0, AI.useState)((() => LI.list()));
+         } = (0, ji.D)(), [iV, lV] = (0, kV.useState)((() => GV.list()));
```

#### 962. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13059` → after: `L13060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13060) · [Before (L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13059)

```diff
-       return `${II[0]},${II[1]},${II[2]}`
+       return `${VV[0]},${VV[1]},${VV[2]}`
```

#### 963. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13086` → after: `L13087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13087) · [Before (L13086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13086)

```diff
-         this.plans = eI, this.layouts = new Map((null !== (LI = II.baf2RxLayouts) && void 0 !== LI ? LI : []).map((II => {
+         this.plans = FV, this.layouts = new Map((null !== (GV = VV.baf2RxLayouts) && void 0 !== GV ? GV : []).map((VV => {
```

#### 964. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13117` → after: `L13118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13118) · [Before (L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13117)

```diff
-         return this.predicted.has(eI) ? null : null !== (LI = this.layouts.get(eI)) && void 0 !== LI ? LI : null
+         return this.predicted.has(FV) ? null : null !== (GV = this.layouts.get(FV)) && void 0 !== GV ? GV : null
```

#### 965. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13157-L13158` → after: `L13158-L13159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13158-L13159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13158-L13159) · [Before (L13157-L13158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13157-L13158)

```diff
-     var tH = eI(896),
-       gH = eI(65373);
+     var QL = FV(948),
+       Vj = FV(65217);
```

#### 966. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13194` → after: `L13195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13195) · [Before (L13194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13194)

```diff
-           return eI && null !== (GI = Xf(eI)) && void 0 !== GI ? GI : null
+           return FV && null !== (IV = Iy(FV)) && void 0 !== IV ? IV : null
```

#### 967. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13200` → after: `L13201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13201) · [Before (L13200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13200)

```diff
-       return null === uI ? null : null !== (aI = Xf(uI)) && void 0 !== aI ? aI : null
+       return null === dV ? null : null !== (lV = Iy(dV)) && void 0 !== lV ? lV : null
```

#### 968. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13292` → after: `L13293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13293) · [Before (L13292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13292)

```diff
-       const aI = (0, gH.q)([eI - .02, AI - .02, XI - .02], [eI + 1.02, AI + 1.02, XI + 1.02], .07);
+       const lV = (0, Vj.r)([FV - .02, kV - .02, iV - .02], [FV + 1.02, kV + 1.02, iV + 1.02], .07);
```

#### 969. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13319` → after: `L13320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13320) · [Before (L13319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13319)

```diff
-           this.setGoal(null !== (LI = null === II || void 0 === II ? void 0 : II.goal) && void 0 !== LI ? LI : null, null !== (eI = null === II || void 0 === II ? void 0 : II.startsBattery) && void 0 !== eI && eI)
+           this.setGoal(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.goal) && void 0 !== GV ? GV : null, null !== (FV = null === VV || void 0 === VV ? void 0 : VV.startsBattery) && void 0 !== FV && FV)
```

#### 970. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13328` → after: `L13329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13329) · [Before (L13328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13328)

```diff
-             startsBattery: JSON.stringify(null !== AI && void 0 !== AI ? AI : null).includes("arrowStartBattery")
+             startsBattery: JSON.stringify(null !== kV && void 0 !== kV ? kV : null).includes("arrowStartBattery")
```

#### 971. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13354` → after: `L13355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13355) · [Before (L13354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13354)

```diff
-             const eI = tH.i.jy,
+             const FV = QL.h.UX,
```

#### 972. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13365` → after: `L13366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13366) · [Before (L13365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13365)

```diff
-                     AI.set(`${eI},${LI},${aI}`, null !== (XI = II.getChunkVersion(eI, LI, aI)) && void 0 !== XI ? XI : -1)
+                     kV.set(`${FV},${GV},${lV}`, null !== (iV = VV.getChunkVersion(FV, GV, lV)) && void 0 !== iV ? iV : -1)
```

#### 973. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13401` → after: `L13402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13402) · [Before (L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13401)

```diff
-                 LI = II ? `${uI}Dim` : uI;
+                 GV = VV ? `${dV}Dim` : dV;
```

#### 974. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13421` → after: `L13422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13422) · [Before (L13421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13421)

```diff
-             const II = null !== (KI = AI.get("cell")) && void 0 !== KI ? KI : {
+             const VV = null !== (fV = kV.get("cell")) && void 0 !== fV ? fV : {
```

#### 975. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13432` → after: `L13433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13433) · [Before (L13432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13432)

```diff
-           fI = [...SI.map((II => `${II}:${AI.get(II).list.join(";")}`)), `cue:${XI.join(";")}`].join("|");
+           yV = [...KV.map((VV => `${VV}:${kV.get(VV).list.join(";")}`)), `cue:${iV.join(";")}`].join("|");
```

#### 976. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13442` → after: `L13443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13443) · [Before (L13442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13442)

```diff
-           for (const [LI, eI] of XI) this.cues.push((0, gH.n)(II, yv(LI, eI), Gv))
+           for (const [GV, FV] of iV) this.cues.push((0, Vj.m)(VV, ej(GV, FV), jj))
```

#### 977. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13481` → after: `L13482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13482) · [Before (L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13481)

```diff
-           KI = null === (AI = II.tV(LI)) || void 0 === AI ? void 0 : AI.name,
+           fV = null === (kV = VV.uE(GV)) || void 0 === kV ? void 0 : kV.name,
```

#### 978. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13483` → after: `L13484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13484) · [Before (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13483)

```diff
-           fI = SI ? [SI.YF[0], SI.YF[1], SI.YF[2]] : null,
+           yV = KV ? [KV.YC[0], KV.YC[1], KV.YC[2]] : null,
```

#### 979. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13485` → after: `L13486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13486) · [Before (L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13485)

```diff
-           uI = GI ? `${GI.box.ctrl.join()}|${GI.box.rot}|${GI.fits}` : "";
+           dV = IV ? `${IV.box.ctrl.join()}|${IV.box.rot}|${IV.fits}` : "";
```

#### 980. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13499` → after: `L13500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13500) · [Before (L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13499)

```diff
-         } = eI, aI = XI ? hv : pv, {
+         } = FV, lV = iV ? qj : Aj, {
```

#### 981. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13503` → after: `L13504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13504) · [Before (L13503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13503)

```diff
-         this.meshes.push((0, gH.n)(II, (0, gH.q)(KI, SI, .05), {
+         this.meshes.push((0, Vj.m)(VV, (0, Vj.r)(fV, KV, .05), {
```

#### 982. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13516` → after: `L13517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13517) · [Before (L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13516)

```diff
-         this.meshes.push((0, gH.n)(II, fI, {
+         this.meshes.push((0, Vj.m)(VV, yV, {
```

#### 983. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13540` → after: `L13541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13541) · [Before (L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13540)

```diff
-         } = II.box, KI = "reactor" === II.kind ? `${dv}rxTitle` : `${dv}batTitle`;
+         } = VV.box, fV = "reactor" === VV.kind ? `${cj}rxTitle` : `${cj}batTitle`;
```

#### 984. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13542` → after: `L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13543) · [Before (L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13542)

```diff
-           key: `${dv}lookPlanFormed`,
+           key: `${cj}lookPlanFormed`,
```

#### 985. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13560` → after: `L13561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13561) · [Before (L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13560)

```diff
-           return "blocked" === XI ? `${dv}lookWhy_blocked` : "wrong" === XI ? "ctrl" === AI ? `${dv}lookWhy_ctrl` : `${dv}lookWhy_reactor_${AI}` : void 0
+           return "blocked" === iV ? `${cj}lookWhy_blocked` : "wrong" === iV ? "ctrl" === kV ? `${cj}lookWhy_ctrl` : `${cj}lookWhy_reactor_${kV}` : void 0
```

#### 986. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13563` → after: `L13564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13564) · [Before (L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13563)

```diff
-           key: `${dv}lookPlanToBuild`,
+           key: `${cj}lookPlanToBuild`,
```

#### 987. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13572` → after: `L13573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13573) · [Before (L13572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13572)

```diff
-           key: `${dv}lookPlanTakeOut`,
+           key: `${cj}lookPlanTakeOut`,
```

#### 988. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13581` → after: `L13582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13582) · [Before (L13581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13581)

```diff
-           key: "reactor" === II.kind ? `${dv}lookPlanNoRods` : `${dv}lookPlanDone`,
+           key: "reactor" === VV.kind ? `${cj}lookPlanNoRods` : `${cj}lookPlanDone`,
```

#### 989. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13630` → after: `L13631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13631) · [Before (L13630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13630)

```diff
-         return null !== (II = null === (LI = this.echoes.at(-1)) || void 0 === LI ? void 0 : LI.age()) && void 0 !== II ? II : null
+         return null !== (VV = null === (GV = this.echoes.at(-1)) || void 0 === GV ? void 0 : GV.age()) && void 0 !== VV ? VV : null
```

#### 990. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13641` → after: `L13642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13642) · [Before (L13641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13641)

```diff
-         return null === this.value ? II : this.down || this.value !== this.sent ? this.value : II === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), II) : this.value
+         return null === this.value ? VV : this.down || this.value !== this.sent ? this.value : VV === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), VV) : this.value
```

#### 991. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13679` → after: `L13680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13680) · [Before (L13679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13679)

```diff
-         const XI = null !== (AI = this.pending.get(II)) && void 0 !== AI ? AI : {
+         const iV = null !== (kV = this.pending.get(VV)) && void 0 !== kV ? kV : {
```

#### 992. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13690` → after: `L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13691) · [Before (L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13690)

```diff
-           }] of this.pending) 0 !== (II & eI) === AI && XI.agreeCounts() || XI.answered() ? this.pending.delete(eI) : LI = AI ? LI | eI : LI & ~eI;
+           }] of this.pending) 0 !== (VV & FV) === kV && iV.agreeCounts() || iV.answered() ? this.pending.delete(FV) : GV = kV ? GV | FV : GV & ~FV;
```

#### 993. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13707` → after: `L13708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13708) · [Before (L13707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13707)

```diff
-           if (null !== KI) LI = Math.max(null !== (eI = LI) && void 0 !== eI ? eI : 0, KI)
+           if (null !== fV) GV = Math.max(null !== (FV = GV) && void 0 !== FV ? FV : 0, fV)
```

#### 994. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13721` → after: `L13722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13722) · [Before (L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13721)

```diff
-         return this.dims && (nv(this.dims, II) && this.echoes.agreeCounts() || this.echoes.answered()) && (nv(this.dims, II) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (LI = this.dims) && void 0 !== LI ? LI : II
+         return this.dims && (Ej(this.dims, VV) && this.echoes.agreeCounts() || this.echoes.answered()) && (Ej(this.dims, VV) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (GV = this.dims) && void 0 !== GV ? GV : VV
```

#### 995. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13858` → after: `L13859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13859) · [Before (L13858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13858)

```diff
-         !II.baf2RxOpen && this.raw && jv(this.raw.baf2RxAt) === jv(II.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(II), this.zy(II)
+         !VV.baf2RxOpen && this.raw && Sj(this.raw.baf2RxAt) === Sj(VV.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(VV), this.wX(VV)
```

#### 996. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13867` → after: `L13868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13868) · [Before (L13867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13867)

```diff
-         this.raw && (this.size.Xv(this.plans, this.raw.baf2RxAt, II), this.zy(this.raw))
+         this.raw && (this.size.Rj(this.plans, this.raw.baf2RxAt, VV), this.wX(this.raw))
```

#### 997. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13872` → after: `L13873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13873) · [Before (L13872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13872)

```diff
-         this.plans.setStarter(II, !this.plans.showsStarter(II)), this.zy(this.raw)
+         this.plans.setStarter(VV, !this.plans.showsStarter(VV)), this.wX(this.raw)
```

#### 998. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13875` → after: `L13876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13876) · [Before (L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13875)

```diff
-         this.plans.setGuide(!this.plans.guideOn()), this.raw && this.zy(this.raw)
+         this.plans.setGuide(!this.plans.guideOn()), this.raw && this.wX(this.raw)
```

#### 999. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13878` → after: `L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13879) · [Before (L13878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13878)

```diff
-         this.odConfirmed = !0, this.raw && this.zy(this.raw)
+         this.odConfirmed = !0, this.raw && this.wX(this.raw)
```

#### 1000. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13892` → after: `L13893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13893) · [Before (L13892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13892)

```diff
-         }(II, this.raw), LI) && ("start" === II && (this.startedAt = this.now()), this.zy(this.raw))
+         }(VV, this.raw), GV) && ("start" === VV && (this.startedAt = this.now()), this.wX(this.raw))
```

#### 1001. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13903` → after: `L13904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13904) · [Before (L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13903)

```diff
-         this.flags.set(II, LI, eI), LI && II === OI && this.throttle.assume(0, eI), this.zy(this.raw)
+         this.flags.set(VV, GV, FV), GV && VV === CV && this.throttle.assume(0, FV), this.wX(this.raw)
```

#### 1002. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13909` → after: `L13910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13910) · [Before (L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13909)

```diff
-         this.throttle.drag(II), this.raw && this.zy(this.raw)
+         this.throttle.drag(VV), this.raw && this.wX(this.raw)
```

#### 1003. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13912` → after: `L13913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13913) · [Before (L13912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13912)

```diff
-         this.throttle.release(), this.raw && this.zy(this.raw)
+         this.throttle.release(), this.raw && this.wX(this.raw)
```

#### 1004. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13946` → after: `L13947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13947) · [Before (L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13946)

```diff
-           TI = [Math.max(0, II - 2), Math.max(0, LI - 2), Math.max(0, eI - 2)], GI = Array.from(AI.baf2RxCells, Number), uI = `${TI.join(",")}:${AI.baf2RxCells}`
+           MV = [Math.max(0, VV - 2), Math.max(0, GV - 2), Math.max(0, FV - 2)], IV = Array.from(kV.baf2RxCells, Number), dV = `${MV.join(",")}:${kV.baf2RxCells}`
```

#### 1005. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13952` → after: `L13953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13953) · [Before (L13952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13952)

```diff
-           yI = DS(TI, eI), GI = eI, uI = `${TI.join(",")}:${eI.join("")}`
+           XV = uK(MV, FV), IV = FV, dV = `${MV.join(",")}:${FV.join("")}`
```

#### 1006. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13970` → after: `L13971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13971) · [Before (L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13970)

```diff
-           this.redraw = null, this.raw && this.zy(this.raw)
+           this.redraw = null, this.raw && this.wX(this.raw)
```

#### 1007. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13980` → after: `L13981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13981) · [Before (L13980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13980)

```diff
-         !II.baf2BatOpen && this.view && jv(this.view.status.baf2BatAt) === jv(II.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(II), this.zy(II)
+         !VV.baf2BatOpen && this.view && Sj(this.view.status.baf2BatAt) === Sj(VV.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(VV), this.wX(VV)
```

#### 1008. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13985` → after: `L13986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13986) · [Before (L13985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13985)

```diff
-         this.oneShots.tap(II, (II => Zv(II) !== eI), LI) && this.zy(this.view.status)
+         this.oneShots.tap(VV, (VV => vj(VV) !== FV), GV) && this.wX(this.view.status)
```

#### 1009. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13994` → after: `L13995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13995) · [Before (L13994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13994)

```diff
-         this.view && (this.size.Xv(this.plans, this.view.status.baf2BatAt, II), this.zy(this.view.status))
+         this.view && (this.size.Rj(this.plans, this.view.status.baf2BatAt, VV), this.wX(this.view.status))
```

#### 1010. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13997` → after: `L13998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R13998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13998) · [Before (L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13997)

```diff
-         this.plans.setGuide(!this.plans.guideOn()), this.view && this.zy(this.view.status)
+         this.plans.setGuide(!this.plans.guideOn()), this.view && this.wX(this.view.status)
```

#### 1011. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14015` → after: `L14016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14016) · [Before (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14015)

```diff
-           this.redraw = null, this.view && this.zy(this.view.status)
+           this.redraw = null, this.view && this.wX(this.view.status)
```

#### 1012. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14034` → after: `L14035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14035) · [Before (L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14034)

```diff
-       }(LI.getBoundingClientRect(), null !== (II = null === eI || void 0 === eI ? void 0 : eI.getBoundingClientRect()) && void 0 !== II ? II : null)
+       }(GV.getBoundingClientRect(), null !== (VV = null === FV || void 0 === FV ? void 0 : FV.getBoundingClientRect()) && void 0 !== VV ? VV : null)
```

#### 1013. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14042` → after: `L14043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14043) · [Before (L14042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14042)

```diff
-       } = (0, HX.C)(), [XI, aI] = (0, AI.useState)((() => LI.get())), [KI, SI] = (0, AI.useState)((() => performance.now()));
+       } = (0, ji.D)(), [iV, lV] = (0, kV.useState)((() => GV.get())), [fV, KV] = (0, kV.useState)((() => performance.now()));
```

#### 1014. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14074` → after: `L14075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14075) · [Before (L14074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14074)

```diff
-           children: eI(fI.hot ? `${Yv}rxAlarmSiren` : `${Yv}rxAlarmDamaged`, {
+           children: FV(yV.hot ? `${Nj}rxAlarmSiren` : `${Nj}rxAlarmDamaged`, {
```

#### 1015. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14079` → after: `L14080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14080) · [Before (L14079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14079)

```diff
-           style: null !== yI && void 0 !== yI ? yI : void 0,
+           style: null !== XV && void 0 !== XV ? XV : void 0,
```

#### 1016. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14081` → after: `L14082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14082) · [Before (L14081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14081)

```diff
-           children: eI(`${Yv}rxAlarmCountdown`, {
+           children: FV(`${Nj}rxAlarmCountdown`, {
```

#### 1017. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14107` → after: `L14108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14108) · [Before (L14107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14107)

```diff
-             secs: null !== (XI = II.baf2RxAlarmSecs) && void 0 !== XI ? XI : null,
+             secs: null !== (iV = VV.baf2RxAlarmSecs) && void 0 !== iV ? iV : null,
```

#### 1018. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14112` → after: `L14113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14113) · [Before (L14112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14112)

```diff
-         this.zy(AI)
+         this.wX(kV)
```

#### 1019. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14117` → after: `L14118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14118) · [Before (L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14117)

```diff
-         LI && this.zy(this.snapshot.boomAt)
+         GV && this.wX(this.snapshot.boomAt)
```

#### 1020. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14161` → after: `L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14162) · [Before (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14161)

```diff
-       return `${II[0]},${II[1]},${II[2]}`
+       return `${VV[0]},${VV[1]},${VV[2]}`
```

#### 1021. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14174` → after: `L14175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14175) · [Before (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14174)

```diff
-               log: [...null !== (II = this.devLog) && void 0 !== II ? II : []]
+               log: [...null !== (VV = this.devLog) && void 0 !== VV ? VV : []]
```

#### 1022. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14182` → after: `L14183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14183) · [Before (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14182)

```diff
-         return null !== (II = this.devLog) && void 0 !== II ? II : []
+         return null !== (VV = this.devLog) && void 0 !== VV ? VV : []
```

#### 1023. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14203` → after: `L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14204) · [Before (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14203)

```diff
-           return null !== (eI = LI.find((II => rH(II.box.ctrl) === AI))) && void 0 !== eI ? eI : null
+           return null !== (FV = GV.find((VV => zL(VV.box.ctrl) === kV))) && void 0 !== FV ? FV : null
```

#### 1024. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14217` → after: `L14218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14218) · [Before (L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14217)

```diff
-             visibility: "formed" === XI ? 1 - SI : Math.sin(Math.PI * SI)
+             visibility: "formed" === iV ? 1 - KV : Math.sin(Math.PI * KV)
```

#### 1025. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14244` → after: `L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14245) · [Before (L14244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14244)

```diff
-           mesh: this.build(II, eI, (0, gH.q)(XI, aI, tv[eI].thick)),
+           mesh: this.build(VV, FV, (0, Vj.r)(iV, lV, Qj[FV].thick)),
```

#### 1026. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14251` → after: `L14252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14252) · [Before (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14251)

```diff
-         const AI = (0, gH.n)(II, eI, {
+         const kV = (0, Vj.m)(VV, FV, {
```

#### 1027. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14273` → after: `L14274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14274) · [Before (L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14273)

```diff
-         blendMode: HS.d.Standard,
+         blendMode: YK.b.Standard,
```

#### 1028. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14292` → after: `L14293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14293) · [Before (L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14292)

```diff
-         blendMode: HS.d.Add,
+         blendMode: YK.b.Add,
```

#### 1029. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14302` → after: `L14303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14303) · [Before (L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14302)

```diff
-       return null === LI.fuelSlot || tL(LI) ? Xc.includes(II) ? Ac : ec : ov
+       return null === GV.fuelSlot || sG(GV) ? IR.includes(VV) ? yR : KR : iR
```

#### 1030. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14315` → after: `L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14316) · [Before (L14315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14315)

```diff
-         texture: II.soft ? Kc : "square_particle",
+         texture: VV.soft ? XR : "square_particle",
```

#### 1031. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14349` → after: `L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14350) · [Before (L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14349)

```diff
-         const aI = null !== (AI = this.fixed) && void 0 !== AI ? AI : SI() ? Ic : ov;
+         const lV = null !== (kV = this.fixed) && void 0 !== kV ? kV : KV() ? lR : iR;
```

#### 1032. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14372` → after: `L14373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14373) · [Before (L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14372)

```diff
-             const XI = II.blockNameToBlockId(`${LI}|meta|rot${AI}|Running`, !0);
+             const iV = VV.blockNameToBlockId(`${GV}|meta|rot${kV}|Running`, !0);
```

#### 1033. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14404` → after: `L14405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14405) · [Before (L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14404)

```diff
-             uS: II,
+             Af: VV,
```

#### 1034. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14416` → after: `L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14417) · [Before (L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14416)

```diff
-             this.cursor = (this.cursor + 1) % eI, II.getBlockId(LI.pos[0], LI.pos[1], LI.pos[2]) === LI.uS && (LI.puffer.puff(II, LI.pos, this.frame) && this.budget--)
+             this.cursor = (this.cursor + 1) % FV, VV.getBlockId(GV.pos[0], GV.pos[1], GV.pos[2]) === GV.Af && (GV.puffer.puff(VV, GV.pos, this.frame) && this.budget--)
```

#### 1035. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14446` → after: `L14447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14447) · [Before (L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14446)

```diff
-       return `${II.ctrl.join(",")}:${II.rot}:${II.cu},${II.cv}:${II.w},${II.h},${II.d}`
+       return `${VV.ctrl.join(",")}:${VV.rot}:${VV.cu},${VV.cv}:${VV.w},${VV.h},${VV.d}`
```

#### 1036. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14526-L14528` → after: `L14527-L14529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14527-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14527-L14529) · [Before (L14526-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14526-L14528)

```diff
-             budget: null !== (KI = null === TI || void 0 === TI ? void 0 : TI.budget) && void 0 !== KI ? KI : 0,
-             cursor: null !== (SI = null === TI || void 0 === TI ? void 0 : TI.cursor) && void 0 !== SI ? SI : 0,
-             glassBudget: null !== (fI = null === TI || void 0 === TI ? void 0 : TI.glassBudget) && void 0 !== fI ? fI : 0
+             budget: null !== (fV = null === MV || void 0 === MV ? void 0 : MV.budget) && void 0 !== fV ? fV : 0,
+             cursor: null !== (KV = null === MV || void 0 === MV ? void 0 : MV.cursor) && void 0 !== KV ? KV : 0,
+             glassBudget: null !== (yV = null === MV || void 0 === MV ? void 0 : MV.glassBudget) && void 0 !== yV ? yV : 0
```

#### 1037. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14541-L14542` → after: `L14542-L14543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14542-L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14542-L14543) · [Before (L14541-L14542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14541-L14542)

```diff
-         const KI = XI > 8 ? 8 / XI : 1,
-           SI = aI > 6 ? 6 / aI : 1;
+         const fV = iV > 8 ? 8 / iV : 1,
+           KV = lV > 6 ? 6 / lV : 1;
```

#### 1038. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14551` → after: `L14552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14552) · [Before (L14551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14551)

```diff
-         const [yI, TI] = fI, HI = null !== (AI = this.emitter) && void 0 !== AI ? AI : this.create(II, yI, TI);
+         const [XV, MV] = yV, LV = null !== (kV = this.emitter) && void 0 !== kV ? kV : this.create(VV, XV, MV);
```

#### 1039. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14591` → after: `L14592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14592) · [Before (L14591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14591)

```diff
-         blendMode: HS.d.Standard
+         blendMode: YK.b.Standard
```

#### 1040. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14617` → after: `L14618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14618) · [Before (L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14617)

```diff
-           NI: [XI.box.ctrl[0] + .5, XI.box.ctrl[1], XI.box.ctrl[2] + .5],
+           MG: [iV.box.ctrl[0] + .5, iV.box.ctrl[1], iV.box.ctrl[2] + .5],
```

#### 1041. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14655` → after: `L14656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14656) · [Before (L14655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14655)

```diff
-         for (const KI of eI) "reactor" === KI.kind && KI.level > 0 && sc(KI.box.ctrl, AI) <= 576 && XI.set(`${aI=KI.box.ctrl,`${aI[0]},${aI[1]},${aI[2]}`}:${KI.level}`, KI);
+         for (const fV of FV) "reactor" === fV.kind && fV.level > 0 && DR(fV.box.ctrl, kV) <= 576 && iV.set(`${lV=fV.box.ctrl,`${lV[0]},${lV[1]},${lV[2]}`}:${fV.level}`, fV);
```

#### 1042. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14664` → after: `L14665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14665) · [Before (L14664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14664)

```diff
-             NI: XI,
+             MG: iV,
```

#### 1043. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14689` → after: `L14690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14690) · [Before (L14689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14689)

```diff
-           this.zy({
+           this.wX({
```

#### 1044. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14699` → after: `L14700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14700) · [Before (L14699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14699)

```diff
-         } else this.zy({
+         } else this.wX({
```

#### 1045. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14734` → after: `L14735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14735) · [Before (L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14734)

```diff
-       } = (0, HX.C)(), [aI, KI] = (0, AI.useState)((() => eI.get())), [SI, fI] = (0, AI.useState)((() => performance.now()));
+       } = (0, ji.D)(), [lV, fV] = (0, kV.useState)((() => FV.get())), [KV, yV] = (0, kV.useState)((() => performance.now()));
```

#### 1046. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14771` → after: `L14772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14772) · [Before (L14771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14771)

```diff
-             radius: String(null !== (LI = null === GI || void 0 === GI ? void 0 : GI.r) && void 0 !== LI ? LI : 0)
+             radius: String(null !== (GV = null === IV || void 0 === IV ? void 0 : IV.r) && void 0 !== GV ? GV : 0)
```

#### 1047. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14812` → after: `L14813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14813) · [Before (L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14812)

```diff
-         blend: HS.d.Standard,
+         blend: YK.b.Standard,
```

#### 1048. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14829` → after: `L14830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14830) · [Before (L14829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14829)

```diff
-         blend: HS.d.Standard,
+         blend: YK.b.Standard,
```

#### 1049. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14846` → after: `L14847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14847) · [Before (L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14846)

```diff
-         blend: HS.d.Standard,
+         blend: YK.b.Standard,
```

#### 1050. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14876` → after: `L14877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R14877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L14877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14877) · [Before (L14876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14876)

```diff
-         blendMode: HS.d.Add
+         blendMode: YK.b.Add
```

#### 1051. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15087` → after: `L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15088) · [Before (L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15087)

```diff
-           return II ? Yc : xc
+           return VV ? NR : sR
```

#### 1052. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15097` → after: `L15098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15098) · [Before (L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15097)

```diff
-         this.state.vT(II, performance.now())
+         this.state.YM(VV, performance.now())
```

#### 1053. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15112` → after: `L15113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15113) · [Before (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15112)

```diff
-         const fI = null !== (eI = this.systems) && void 0 !== eI ? eI : this.create(II, SI),
+         const yV = null !== (FV = this.systems) && void 0 !== FV ? FV : this.create(VV, KV),
```

#### 1054. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15119` → after: `L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15120) · [Before (L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15119)

```diff
-         for (const LI of null !== (II = this.systems) && void 0 !== II ? II : []) {
+         for (const GV of null !== (VV = this.systems) && void 0 !== VV ? VV : []) {
```

#### 1055. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15157` → after: `L15158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15158) · [Before (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15157)

```diff
-             blendMode: HS.d.Standard
+             blendMode: YK.b.Standard
```

#### 1056. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15177-L15179` → after: `L15178-L15180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15178-L15180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15178-L15180) · [Before (L15177-L15179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15177-L15179)

```diff
-     var IJ = eI(719),
-       LJ = eI(65611);
-     const eJ = new Set(IJ.h);
+     var le = FV(463),
+       fe = FV(65393);
+     const Ke = new Set(le.m);
```

#### 1057. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15184` → after: `L15185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15185) · [Before (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15184)

```diff
-       return null !== LI && eJ.has(LI) ? LI : null
+       return null !== GV && Ke.has(GV) ? GV : null
```

#### 1058. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15191` → after: `L15192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15192) · [Before (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15191)

```diff
-       } = (0, LJ.c)(II).hitBoxDimensions;
+       } = (0, fe.b)(VV).hitBoxDimensions;
```

#### 1059. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15400` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15401) · [Before (L15400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15400)

```diff
-             const [aI, KI, SI] = XI[Math.floor(Math.random() * XI.length)], fI = .04, GI = (II, LI, eI) => II > 0 ? LI + eI + fI : II < 0 ? LI - fI : LI + .1, uI = (II, LI, eI) => II > 0 ? LI + eI + fI : II < 0 ? LI - fI : LI + eI - .1, yI = [GI(aI, II, 1), GI(KI, LI, AI), GI(SI, … [truncated]
+             const [lV, fV, KV] = iV[Math.floor(Math.random() * iV.length)], yV = .04, IV = (VV, GV, FV) => VV > 0 ? GV + FV + yV : VV < 0 ? GV - yV : GV + .1, dV = (VV, GV, FV) => VV > 0 ? GV + FV + yV : VV < 0 ? GV - yV : GV + FV - .1, XV = [IV(lV, VV, 1), IV(fV, GV, kV), IV(KV, … [truncated]
```

#### 1060. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15459` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15460) · [Before (L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15459)

```diff
-         this.green.gy(II, eI, AI), this.pink.gy(II, eI, AI)
+         this.green.PX(VV, FV, kV), this.pink.PX(VV, FV, kV)
```

#### 1061. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15478` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15479) · [Before (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15478)

```diff
-             scale: [eI.alongX ? 1 : AI, AI, eI.alongX ? AI : 1]
+             scale: [FV.alongX ? 1 : kV, kV, FV.alongX ? kV : 1]
```

#### 1062. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15503` → after: `L15504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15504) · [Before (L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15503)

```diff
-           yJ(yI, 0, 0, 0, uI ? aI : .2, .2, uI ? .2 : aI);
+           ee(XV, 0, 0, 0, dV ? lV : .2, .2, dV ? .2 : lV);
```

#### 1063. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15554` → after: `L15555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15555) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15554)

```diff
-         return `${LI.join(";")}|${eI.join(";")}|${AI.join(";")}|${XI.join(";")}`
+         return `${GV.join(";")}|${FV.join(";")}|${kV.join(";")}|${iV.join(";")}`
```

#### 1064. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15575` → after: `L15576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15576) · [Before (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15575)

```diff
-         const XI = null === (AI = II.tV(LI)) || void 0 === AI ? void 0 : AI.name;
+         const iV = null === (kV = VV.uE(GV)) || void 0 === kV ? void 0 : kV.name;
```

#### 1065. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15603` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15604) · [Before (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15603)

```diff
-           AI = eI ? [eI.YF[0], eI.YF[1], eI.YF[2]] : null,
+           kV = FV ? [FV.YC[0], FV.YC[1], FV.YC[2]] : null,
```

#### 1066. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15625` → after: `L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15626) · [Before (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15625)

```diff
-           fI = KI ? `preview ${AI.join(",")}|${KI.fits}|${WJ(SI)}` : "";
+           yV = fV ? `preview ${kV.join(",")}|${fV.fits}|${Ce(KV)}` : "";
```

#### 1067. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15627` → after: `L15628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15628) · [Before (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15627)

```diff
-         fI !== this.shownKey && this.show(II, fI, SI, null !== (GI = null === KI || void 0 === KI ? void 0 : KI.column) && void 0 !== GI ? GI : [], null === (uI = null === KI || void 0 === KI ? void 0 : KI.fits) || void 0 === uI || uI)
+         yV !== this.shownKey && this.show(VV, yV, KV, null !== (IV = null === fV || void 0 === fV ? void 0 : fV.column) && void 0 !== IV ? IV : [], null === (dV = null === fV || void 0 === fV ? void 0 : fV.fits) || void 0 === dV || dV)
```

#### 1068. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15632` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15633) · [Before (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15632)

```diff
-         this.clear(II), this.shownKey = LI, AI.length > 0 && this.meshes.push(FJ(II, AI, TJ(XI ? wJ : CJ)));
+         this.clear(VV), this.shownKey = GV, kV.length > 0 && this.meshes.push(Ue(VV, kV, ge(iV ? ae : pe)));
```

#### 1069. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15717` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15718) · [Before (L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15717)

```diff
-         let eI = null !== (LI = this.stored.get(II)) && void 0 !== LI ? LI : 0;
+         let FV = null !== (GV = this.stored.get(VV)) && void 0 !== GV ? GV : 0;
```

#### 1070. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15723` → after: `L15724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15724) · [Before (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15723)

```diff
-         let eI = null !== (LI = this.held.get(II)) && void 0 !== LI ? LI : 0;
+         let FV = null !== (GV = this.held.get(VV)) && void 0 !== GV ? GV : 0;
```

#### 1071. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15756` → after: `L15757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15757) · [Before (L15756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15756)

```diff
-     var DJ = eI(65616);
+     var ue = FV(65395);
```

#### 1072. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15758` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15759) · [Before (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15758)

```diff
-       isBlock: II => void 0 !== WI.j[II],
+       isBlock: VV => void 0 !== pV.l[VV],
```

#### 1073. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15761` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15762) · [Before (L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15761)

```diff
-         return null === (LI = WI.j[II]) || void 0 === LI ? void 0 : LI.harvestType
+         return null === (GV = pV.l[VV]) || void 0 === GV ? void 0 : GV.harvestType
```

#### 1074. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15765` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15766) · [Before (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15765)

```diff
-         return null === (LI = WI.j[II]) || void 0 === LI ? void 0 : LI.harvestLevel
+         return null === (GV = pV.l[VV]) || void 0 === GV ? void 0 : GV.harvestLevel
```

#### 1075. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15769` → after: `L15770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15770) · [Before (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15769)

```diff
-         return null === (null === (LI = WI.j[II]) || void 0 === LI ? void 0 : LI.drops)
+         return null === (null === (GV = pV.l[VV]) || void 0 === GV ? void 0 : GV.drops)
```

#### 1076. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15773` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15774) · [Before (L15773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15773)

```diff
-         return null === (LI = lK.h[II]) || void 0 === LI ? void 0 : LI.displayName
+         return null === (GV = Jf.m[VV]) || void 0 === GV ? void 0 : GV.displayName
```

#### 1077. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15777` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15778) · [Before (L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15777)

```diff
-         return null === (LI = lK.h[II]) || void 0 === LI ? void 0 : LI.description
+         return null === (GV = Jf.m[VV]) || void 0 === GV ? void 0 : GV.description
```

#### 1078. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15781` → after: `L15782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15782) · [Before (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15781)

```diff
-         return null === (LI = lK.h[II]) || void 0 === LI ? void 0 : LI.harvests
+         return null === (GV = Jf.m[VV]) || void 0 === GV ? void 0 : GV.harvests
```

#### 1079. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15785` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15786) · [Before (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15785)

```diff
-         return null === (LI = lK.h[II]) || void 0 === LI ? void 0 : LI.level
+         return null === (GV = Jf.m[VV]) || void 0 === GV ? void 0 : GV.level
```

#### 1080. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15793` → after: `L15794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15794) · [Before (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15793)

```diff
-           SI = II.isBlock(LI) ? LI : II.isBlock(KI) ? KI : null;
+           KV = VV.isBlock(GV) ? GV : VV.isBlock(fV) ? fV : null;
```

#### 1081. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15795-L15797` → after: `L15796-L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15796-L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15796-L15798) · [Before (L15795-L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15795-L15797)

```diff
-         const fI = eI && "rock" === II.harvests(eI) ? null !== (XI = II.level(eI)) && void 0 !== XI ? XI : 0 : null,
-           GI = null !== (aI = null !== AI && void 0 !== AI ? AI : II.harvestLevel(SI)) && void 0 !== aI ? aI : 0;
-         return (null !== fI ? GI <= fI : 0 === II.harvestLevel(SI)) ? null : JA(II, GI)
+         const yV = FV && "rock" === VV.harvests(FV) ? null !== (iV = VV.level(FV)) && void 0 !== iV ? iV : 0 : null,
+           IV = null !== (lV = null !== kV && void 0 !== kV ? kV : VV.harvestLevel(KV)) && void 0 !== lV ? lV : 0;
+         return (null !== yV ? IV <= yV : 0 === VV.harvestLevel(KV)) ? null : ek(VV, IV)
```

#### 1082. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15803` → after: `L15804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15804) · [Before (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15803)

```diff
-         if (LI === cA[0]) return [(0, xI.gd)({
+         if (GV === Rk[0]) return [(0, SV.Qc)({
```

#### 1083. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15805` → after: `L15806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15806) · [Before (L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15805)

```diff
-         }, xI.x.whiteUiText)];
+         }, SV.s.whiteUiText)];
```

#### 1084. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15808-L15809` → after: `L15809-L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15809-L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15809-L15810) · [Before (L15808-L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15808-L15809)

```diff
-           aI = "string" === typeof XI ? XI : XI && "translationKey" in XI ? `$t(${XI.translationKey})` : AI;
-         return [(0, xI.gd)({
+           lV = "string" === typeof iV ? iV : iV && "translationKey" in iV ? `$t(${iV.translationKey})` : kV;
+         return [(0, SV.Qc)({
```

#### 1085. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15814-L15816` → after: `L15815-L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15815-L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15815-L15817) · [Before (L15814-L15816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15814-L15816)

```diff
-         }, xI.x.whiteUiText), (0, xI.gd)({
-           translationKey: `item:${(0,xI.sd)(LI)}`
-         }, xI.x.yellowUiText)]
+         }, SV.s.whiteUiText), (0, SV.Qc)({
+           translationKey: `item:${(0,SV.cd)(GV)}`
+         }, SV.s.yellowUiText)]
```

#### 1086. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15861` → after: `L15862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15862) · [Before (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15861)

```diff
-         this.live = II, this.planAt = LI, this.tierOf = eI, this.uS = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, th … [truncated]
+         this.live = VV, this.planAt = GV, this.tierOf = FV, this.Af = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, th … [truncated]
```

#### 1087. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15866` → after: `L15867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15867) · [Before (L15866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15866)

```diff
-         const SI = null !== (AI = null === (XI = II.tV(LI)) || void 0 === XI ? void 0 : XI.name) && void 0 !== AI ? AI : null,
+         const KV = null !== (kV = null === (iV = VV.uE(GV)) || void 0 === iV ? void 0 : iV.name) && void 0 !== kV ? kV : null,
```

#### 1088. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15878-L15879` → after: `L15879-L15880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15879-L15880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15879-L15880) · [Before (L15878-L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15878-L15879)

```diff
-           HI = null === KI ? null : (0, DJ.f)(eI),
-           vI = null !== HI && null !== KI && (0, DJ.i)(function(II) {
+           LV = null === fV ? null : (0, ue.e)(FV),
+           jV = null !== LV && null !== fV && (0, ue.h)(function(VV) {
```

#### 1089. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15883-L15884` → after: `L15884-L15885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15884-L15885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15884-L15885) · [Before (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15883-L15884)

```diff
-         if (eI === this.uS && vI === this.missesMaker && cI === this.afloat && SI === this.held && fI === this.crouching && uI === this.express && TI === this.tier && !yI && (!this.targetsLive || !this.liveMoved(KI))) return;
-         this.uS = eI, this.missesMaker = vI, this.afloat = cI, this.held = SI, this.crouching = fI, this.express = uI;
+         if (FV === this.Af && jV === this.missesMaker && RV === this.afloat && KV === this.held && yV === this.crouching && dV === this.express && MV === this.tier && !XV && (!this.targetsLive || !this.liveMoved(fV))) return;
+         this.Af = FV, this.missesMaker = jV, this.afloat = RV, this.held = KV, this.crouching = yV, this.express = dV;
```

#### 1090. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15889` → after: `L15890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15890) · [Before (L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15889)

```diff
-             detail: `${xJ}lookKeepsUpExpress`,
+             detail: `${se}lookKeepsUpExpress`,
```

#### 1091. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15892` → after: `L15893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15893) · [Before (L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15892)

```diff
-         }(GI) : null !== GI && vI && null !== HI ? this.besideMaker(GI, eI, HI) : null !== GI && cI ? this.hanging(GI) : null !== (aI = null === GI || void 0 === GI ? void 0 : GI.info) && void 0 !== aI ? aI : null;
+         }(IV) : null !== IV && jV && null !== LV ? this.besideMaker(IV, FV, LV) : null !== IV && RV ? this.hanging(IV) : null !== (lV = null === IV || void 0 === IV ? void 0 : IV.info) && void 0 !== lV ? lV : null;
```

#### 1092. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15896` → after: `L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15897) · [Before (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15896)

```diff
-           const XI = WI.j[II];
+           const iV = pV.l[VV];
```

#### 1093. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15898-L15900` → after: `L15899-L15901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15899-L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15899-L15901) · [Before (L15898-L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15898-L15900)

```diff
-           const aI = null !== (eI = XI.harvestLevel) && void 0 !== eI ? eI : 0,
-             KI = LI ? lK.h[LI] : void 0;
-           if ("rock" === (null === KI || void 0 === KI ? void 0 : KI.harvests) && (null !== (AI = KI.level) && void 0 !== AI ? AI : 0) >= aI) return null;
+           const lV = null !== (FV = iV.harvestLevel) && void 0 !== FV ? FV : 0,
+             fV = GV ? Jf.m[GV] : void 0;
+           if ("rock" === (null === fV || void 0 === fV ? void 0 : fV.harvests) && (null !== (kV = fV.level) && void 0 !== kV ? kV : 0) >= lV) return null;
```

#### 1094. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15904` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15905) · [Before (L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15904)

```diff
-           const GI = (0, xX.e)(SI),
+           const IV = (0, Hi.b)(KV),
```

#### 1095. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15907-L15908` → after: `L15908-L15909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15908-L15909) · [Before (L15907-L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15907-L15908)

```diff
-             key: `${xJ}lookToolTooWeak${uI}`,
-             held: (0, xX.e)(LI),
+             key: `${se}lookToolTooWeak${dV}`,
+             held: (0, Hi.b)(GV),
```

#### 1096. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15912` → after: `L15913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15913) · [Before (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15912)

```diff
-             key: SI === cA[0] ? `${xJ}lookNeedAnyPickaxe` : `${xJ}lookNeedPickaxe${uI}`,
+             key: KV === Rk[0] ? `${se}lookNeedAnyPickaxe` : `${se}lookNeedPickaxe${dV}`,
```

#### 1097. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15920` → after: `L15921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15921) · [Before (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15920)

```diff
-         const pI = null === JI ? iJ : function(II, LI, eI) {
+         const wV = null === eV ? He : function(VV, GV, FV) {
```

#### 1098. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15924` → after: `L15925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15925) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15924)

```diff
-               const XI = `${ZJ}lookPortMode_${AI}`,
+               const iV = `${ve}lookPortMode_${kV}`,
```

#### 1099. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15929` → after: `L15930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15930) · [Before (L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15929)

```diff
-                 next: `${ZJ}lookWrenchPickUp`,
+                 next: `${ve}lookWrenchPickUp`,
```

#### 1100. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15942-L15943` → after: `L15943-L15944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15943-L15944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15943-L15944) · [Before (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15942-L15943)

```diff
-                 next: aI ? `${ZJ}lookWrenchNext` : `${ZJ}lookPortWrench`,
-                 nextState: `${ZJ}lookPortState_${SI}`
+                 next: lV ? `${ve}lookWrenchNext` : `${ve}lookPortWrench`,
+                 nextState: `${ve}lookPortState_${KV}`
```

#### 1101. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15948` → after: `L15949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15949) · [Before (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15948)

```diff
-             return null === XI.mode && null === XI.next ? iJ : XI
+             return null === iV.mode && null === iV.next ? He : iV
```

#### 1102. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15983` → after: `L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15984) · [Before (L15983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15983)

```diff
-         this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = EJ, this.uS = 0, this.held = null, this.ex … [truncated]
+         this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = xe, this.Af = 0, this.held = null, this.ex … [truncated]
```

#### 1103. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15987` → after: `L15988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R15988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15988) · [Before (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15987)

```diff
-         const AI = `${eI[0]},${eI[1]},${eI[2]},${LI}`,
+         const kV = `${FV[0]},${FV[1]},${FV[2]},${GV}`,
```

#### 1104. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16027` → after: `L16028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16028) · [Before (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16027)

```diff
-             detail: `${xJ}${II}`,
+             detail: `${se}${VV}`,
```

#### 1105. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16042` → after: `L16043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16043) · [Before (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16042)

```diff
-           detail: `${xJ}lookOreAfloat`,
+           detail: `${se}lookOreAfloat`,
```

#### 1106. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16048` → after: `L16049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16049) · [Before (L16048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16048)

```diff
-         const eI = `${II}|${LI}`;
+         const FV = `${VV}|${GV}`;
```

#### 1107. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16054` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16055) · [Before (L16054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16054)

```diff
-             const AI = null !== (eI = mL[II]) && void 0 !== eI ? eI : [],
+             const kV = null !== (FV = AG[VV]) && void 0 !== FV ? FV : [],
```

#### 1108. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16059` → after: `L16060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16060) · [Before (L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16059)

```diff
-                 const II = null !== (aI = XI.get(KI.output)) && void 0 !== aI ? aI : [];
+                 const VV = null !== (lV = iV.get(fV.output)) && void 0 !== lV ? lV : [];
```

#### 1109. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16072` → after: `L16073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16073) · [Before (L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16072)

```diff
-           AI = XI.length > 0 ? XI : VJ, this.rowsByKey.set(eI, AI)
+           kV = iV.length > 0 ? iV : ne, this.rowsByKey.set(FV, kV)
```

#### 1110. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16080` → after: `L16081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16081) · [Before (L16080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16080)

```diff
-         } = II.getMetaInfo(LI), XI = (0, Xe.l)(AI) ? LI : eI;
+         } = VV.getMetaInfo(GV), iV = (0, iF.g)(kV) ? GV : FV;
```

#### 1111. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16099` → after: `L16100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16100) · [Before (L16099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16099)

```diff
-     var tJ = eI(12858);
+     var Qe = FV(6669);
```

#### 1112. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16107` → after: `L16108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16108) · [Before (L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16107)

```diff
-         } = (0, HX.C)(), [KI, SI] = (0, AI.useState)(null), {
+         } = (0, ji.D)(), [fV, KV] = (0, kV.useState)(null), {
```

#### 1113. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16109` → after: `L16110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16110) · [Before (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16109)

```diff
-         } = (0, tJ.G)(KI), [GI, uI] = (0, AI.useState)((() => XI.get()));
+         } = (0, Qe.J)(fV), [IV, dV] = (0, kV.useState)((() => iV.get()));
```

#### 1114. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16117` → after: `L16118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16118) · [Before (L16117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16117)

```diff
-           return II.style.setProperty("--baf2-look-target-top", `${fI}px`), () => {
+           return VV.style.setProperty("--baf2-look-target-top", `${yV}px`), () => {
```

#### 1115. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16123` → after: `L16124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16124) · [Before (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16123)

```diff
-         } = (0, XX.n)(["isTouchScreen"]), HI = (0, KX.l)().length > 0, {
+         } = (0, li.l)(["isTouchScreen"]), LV = (0, Ki.k)().length > 0, {
```

#### 1116. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16181-L16182` → after: `L16182-L16183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16182-L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16182-L16183) · [Before (L16181-L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16181-L16182)

```diff
-                 const AI = eI.length > 1 ? ` ${aI("buildAFactory2Game:recipeMore",{count:String(eI.length-1)})}` : "";
-                 return `${aI((0,xX.e)(eI[0]))}${AI} \u2192 ${aI((0,xX.e)(LI))}`
+                 const kV = FV.length > 1 ? ` ${lV("buildAFactory2Game:recipeMore",{count:String(FV.length-1)})}` : "";
+                 return `${lV((0,Hi.b)(FV[0]))}${kV} \u2192 ${lV((0,Hi.b)(GV))}`
```

#### 1117. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16201` → after: `L16202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16202) · [Before (L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16201)

```diff
-       for (let eI = 1; eI <= 4; eI++) eI > 1 && LI.push(`${II}|meta|rot${eI}`), LI.push(`${II}|meta|rot${eI}|Running`);
+       for (let FV = 1; FV <= 4; FV++) FV > 1 && GV.push(`${VV}|meta|rot${FV}`), GV.push(`${VV}|meta|rot${FV}|Running`);
```

#### 1118. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16210` → after: `L16211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16211) · [Before (L16210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16210)

```diff
-       return `${II},${LI},${eI}`
+       return `${VV},${GV},${FV}`
```

#### 1119. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16251` → after: `L16252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16252) · [Before (L16251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16251)

```diff
-         const AI = tH.i.jy,
+         const kV = QL.h.UX,
```

#### 1120. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16309` → after: `L16310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16310) · [Before (L16309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16309)

```diff
-         const KI = tH.i.jy,
+         const fV = QL.h.UX,
```

#### 1121. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16356` → after: `L16357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16357) · [Before (L16356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16356)

```diff
-                   uI = `${aI},${fI},${GI}`;
+                   dV = `${lV},${yV},${IV}`;
```

#### 1122. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16373` → after: `L16374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16374) · [Before (L16373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16373)

```diff
-           rgb: eI ? XB : AB,
+           rgb: FV ? Ig : yg,
```

#### 1123. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16440` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16441) · [Before (L16440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16440)

```diff
-         const fI = aI > this.budget ? this.budget / aI : 1;
+         const yV = lV > this.budget ? this.budget / lV : 1;
```

#### 1124. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16454` → after: `L16455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16455) · [Before (L16454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16454)

```diff
-             SI = 0 === LI && KI > 0 ? Math.min(.5, .1 * KI) / KI : 0;
+             KV = 0 === GV && fV > 0 ? Math.min(.5, .1 * fV) / fV : 0;
```

#### 1125. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16486` → after: `L16487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16487) · [Before (L16486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16486)

```diff
-             blendMode: HS.d.Add
+             blendMode: YK.b.Add
```

#### 1126. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16558` → after: `L16559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16559) · [Before (L16558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16558)

```diff
-         blendMode: HS.d.OneOne
+         blendMode: YK.b.OneOne
```

#### 1127. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16570` → after: `L16571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16571) · [Before (L16570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16570)

```diff
-         for (const [XI, aI] of this.flames)(XI === LI ? AI : this.lit.has(XI)) || this.setEmitting(aI, !1), XI === LI || II.getPositionView(XI) ? !aI.emitting && eI - aI.offAt >= 1300 && (aI.particles.stop(), this.flames.delete(XI)) : (aI.particles.dispose(), this.flames.delete(X … [truncated]
+         for (const [iV, lV] of this.flames)(iV === GV ? kV : this.lit.has(iV)) || this.setEmitting(lV, !1), iV === GV || VV.getPositionView(iV) ? !lV.emitting && FV - lV.offAt >= 1300 && (lV.particles.stop(), this.flames.delete(iV)) : (lV.particles.dispose(), this.flames.delete(i … [truncated]
```

#### 1128. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16582` → after: `L16583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16583) · [Before (L16582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16582)

```diff
-           option: null !== (eI = II.getClientOption(LI, "jumpHoldThrust")) && void 0 !== eI ? eI : null,
+           option: null !== (FV = VV.getClientOption(GV, "jumpHoldThrust")) && void 0 !== FV ? FV : null,
```

#### 1129. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16598-L16599` → after: `L16599-L16600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16599-L16600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16599-L16600) · [Before (L16598-L16599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16598-L16599)

```diff
-         const SI = null !== (AI = this.flames.get(eI)) && void 0 !== AI ? AI : this.create(II, eI, aI),
-           fI = null !== (XI = II.getDrawnHeading(eI)) && void 0 !== XI ? XI : 0,
+         const KV = null !== (kV = this.flames.get(FV)) && void 0 !== kV ? kV : this.create(VV, FV, lV),
+           yV = null !== (iV = VV.getDrawnHeading(FV)) && void 0 !== iV ? iV : 0,
```

#### 1130. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16672` → after: `L16673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16673) · [Before (L16672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16672)

```diff
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
+         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
```

#### 1131. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16674` → after: `L16675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16675) · [Before (L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16674)

```diff
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Xp = () => {
+         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.vY = () => {
```

#### 1132. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16679-L16680` → after: `L16680-L16681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16680-L16681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16680-L16681) · [Before (L16679-L16680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16679-L16680)

```diff
-           this.queued = !1, this.Av || this.clear()
-         }, window.addEventListener("resize", this.Xp)
+           this.queued = !1, this.jj || this.clear()
+         }, window.addEventListener("resize", this.vY)
```

#### 1133. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16684` → after: `L16685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16685) · [Before (L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16684)

```diff
-         this.api = II, this.project = null !== (eI = null === LI || void 0 === LI ? void 0 : LI.projectWorldPosToScreenPos) && void 0 !== eI ? eI : null, this.queued || this.Av || (this.queued = !0, queueMicrotask(this.run))
+         this.api = VV, this.project = null !== (FV = null === GV || void 0 === GV ? void 0 : GV.projectWorldPosToScreenPos) && void 0 !== FV ? FV : null, this.queued || this.jj || (this.queued = !0, queueMicrotask(this.run))
```

#### 1134. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16687` → after: `L16688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16688) · [Before (L16687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16687)

```diff
-         this.Av = !0;
+         this.jj = !0;
```

#### 1135. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16691` → after: `L16692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16692) · [Before (L16691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16691)

```diff
-         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.Xp)
+         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.vY)
```

#### 1136. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16711` → after: `L16712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16712) · [Before (L16711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16711)

```diff
-             const II = 0 === SI ? `translateX(${KI}px)` : `translate(${KI}px, ${SI}px)`;
+             const VV = 0 === KV ? `translateX(${fV}px)` : `translate(${fV}px, ${KV}px)`;
```

#### 1137. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16718` → after: `L16719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16719) · [Before (L16718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16718)

```diff
-         const eI = null !== (II = this.tracker) && void 0 !== II && II.isConnected ? this.tracker : null !== (LI = this.trackers[0]) && void 0 !== LI ? LI : null;
+         const FV = null !== (VV = this.tracker) && void 0 !== VV && VV.isConnected ? this.tracker : null !== (GV = this.trackers[0]) && void 0 !== GV ? GV : null;
```

#### 1138. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16724-L16725` → after: `L16725-L16726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16725-L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16725-L16726) · [Before (L16724-L16725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16724-L16725)

```diff
-             KI = II && LI ? Math.max(II.top, LI.top) : null !== (XI = null === II || void 0 === II ? void 0 : II.top) && void 0 !== XI ? XI : 0,
-             SI = II && LI ? Math.min(II.bottom, LI.bottom) : null !== (aI = null === II || void 0 === II ? void 0 : II.bottom) && void 0 !== aI ? aI : 0;
+             fV = VV && GV ? Math.max(VV.top, GV.top) : null !== (iV = null === VV || void 0 === VV ? void 0 : VV.top) && void 0 !== iV ? iV : 0,
+             KV = VV && GV ? Math.min(VV.bottom, GV.bottom) : null !== (lV = null === VV || void 0 === VV ? void 0 : VV.bottom) && void 0 !== lV ? lV : 0;
```

#### 1139. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16751` → after: `L16752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16752) · [Before (L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16751)

```diff
-         const eI = null !== (LI = this.toasts[0]) && void 0 !== LI ? LI : null;
+         const FV = null !== (GV = this.toasts[0]) && void 0 !== GV ? GV : null;
```

#### 1140. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16768` → after: `L16769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16769) · [Before (L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16768)

```diff
-         const aI = XI.x + eI + (null !== (AI = this.labelOffsets.get(II)) && void 0 !== AI ? AI : 0),
+         const lV = iV.x + FV + (null !== (kV = this.labelOffsets.get(VV)) && void 0 !== kV ? kV : 0),
```

#### 1141. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16778` → after: `L16779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16779) · [Before (L16778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16778)

```diff
-         this.tracker && this.sizes.unobserve(this.tracker), null === (LI = this.hud) || void 0 === LI || LI.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = II, this.hud = null !== (eI = null === II || void 0 === II ? void 0 : II.closest(". … [truncated]
+         this.tracker && this.sizes.unobserve(this.tracker), null === (GV = this.hud) || void 0 === GV || GV.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = VV, this.hud = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.closest(". … [truncated]
```

#### 1142. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16791` → after: `L16792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16792) · [Before (L16791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16791)

```diff
-         } = AI, aI = AI.x + (null !== (eI = this.labelOffsets.get(II)) && void 0 !== eI ? eI : 0), KI = this.em, {
+         } = kV, lV = kV.x + (null !== (FV = this.labelOffsets.get(VV)) && void 0 !== FV ? FV : 0), fV = this.em, {
```

#### 1143. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16803-L16804` → after: `L16804-L16805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16804-L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16804-L16805) · [Before (L16803-L16804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16803-L16804)

```diff
-         } = this.extentOf(II), XI = eI.x + (null !== (LI = this.labelOffsets.get(II)) && void 0 !== LI ? LI : 0), aI = XI + AI - (this.innerWidth - 6);
-         return aI > 0 ? -aI : Math.max(0, 6 - (XI - AI))
+         } = this.extentOf(VV), iV = FV.x + (null !== (GV = this.labelOffsets.get(VV)) && void 0 !== GV ? GV : 0), lV = iV + kV - (this.innerWidth - 6);
+         return lV > 0 ? -lV : Math.max(0, 6 - (iV - kV))
```

#### 1144. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16816` → after: `L16817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16817) · [Before (L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16816)

```diff
-         return aI !== (null !== (eI = this.sideLabels.get(AI)) && void 0 !== eI ? eI : 0) && (AI.style.transform = 0 === aI ? "" : `translateX(-50%) translateX(${aI}px)`, 0 === aI ? this.sideLabels.delete(AI) : this.sideLabels.set(AI, aI)), aI
+         return lV !== (null !== (FV = this.sideLabels.get(kV)) && void 0 !== FV ? FV : 0) && (kV.style.transform = 0 === lV ? "" : `translateX(-50%) translateX(${lV}px)`, 0 === lV ? this.sideLabels.delete(kV) : this.sideLabels.set(kV, lV)), lV
```

#### 1145. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16866` → after: `L16867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16867) · [Before (L16866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16866)

```diff
-         null !== AI && this.Xv(II, AI, eI)
+         null !== kV && this.Rj(VV, kV, FV)
```

#### 1146. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16875` → after: `L16876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16876) · [Before (L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16875)

```diff
-             aI !== AI && (null !== aI && LI(AI) > XI ? this.Xv(eI, aI, LI) : this.picks.delete(eI))
+             lV !== kV && (null !== lV && GV(kV) > iV ? this.Rj(FV, lV, GV) : this.picks.delete(FV))
```

#### 1147. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16899` → after: `L16900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16900) · [Before (L16899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16899)

```diff
-       II.getClientOption(LI, "canCraft") && "inventory" !== (null === (XI = KX.h.topDialog()) || void 0 === XI ? void 0 : XI.menu) && (WB.open(eI, AI.get(), FB(II)), KX.h.toggleDialog("inventory", eI))
+       VV.getClientOption(GV, "canCraft") && "inventory" !== (null === (iV = Ki.f.topDialog()) || void 0 === iV ? void 0 : iV.menu) && (Cg.open(FV, kV.get(), Ug(VV)), Ki.f.toggleDialog("inventory", FV))
```

#### 1148. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16905-L16906` → after: `L16906-L16907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16906-L16907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16906-L16907) · [Before (L16905-L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16905-L16906)

```diff
-       const LI = (0, fa.e)();
-       II === nB && LI === DB || (nB = II, DB = LI, (0, zX.r)(function(II, LI) {
+       const GV = (0, Xl.c)();
+       VV === Eg && GV === ug || (Eg = VV, ug = GV, (0, Oi.o)(function(VV, GV) {
```

#### 1149. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16921-L16922` → after: `L16922-L16923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16922-L16923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16922-L16923) · [Before (L16921-L16922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16921-L16922)

```diff
-       return (0, zX.v)(Wa(Object.keys(mI), Ca)), () => {
-         (0, zX.v)([])
+       return (0, Oi.u)(ml(Object.keys(AV), Tl)), () => {
+         (0, Oi.u)([])
```
