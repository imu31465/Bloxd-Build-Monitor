# Changed — Bundle Modifications Report (Part 025 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `25 / 90` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (521 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 75. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6083-L6084` → after: `L1872-L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1872-L1873) · [Before (L6083-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6083-L6084)

```diff
-       beginMonitoring() {
-         RU.Enabled && (this._startMonitoringTime = qU.d.Now)
+       enable() {
+         this._enabled = !0
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6086-L6091` → after: `L1875-L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1875-L1876) · [Before (L6086-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6086-L6091)

```diff
-       endMonitoring() {
-         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         if (!RU.Enabled) return;
-         UU && this.fetchNewFrame();
-         const oU = qU.d.Now;
-         this._current = oU - this._startMonitoringTime, this._hasCurrentValue = !0, UU && this._fetchResult()
+       disable() {
+         this._enabled = !1, this._lastFrameTimeMs = null
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6093-L6094` → after: `L1878-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1878-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1878-L1879) · [Before (L6093-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6093-L6094)

```diff
-       QT() {
-         this._fetchResult()
+       get isEnabled() {
+         return this._enabled
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6096-L6100` → after: `L1881-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1881-L1882) · [Before (L6096-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6096-L6100)

```diff
-       _fetchResult() {
-         if (!this._hasCurrentValue) return;
-         this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult  … [truncated]
-         const UU = qU.d.Now;
-         UU - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = UU, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
+       reset() {
+         this._lastFrameTimeMs = null, this._rollingFrameTime.reset()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6112` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1887) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6112)

```diff
-         this.length = 0, this.data = new Array(UU), this._id = qU._GlobalId++
+         this._samples = new Array(UU), this.reset()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6114-L6115` → after: `L1889-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1889-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1889-L1895) · [Before (L6114-L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6114-L6115)

```diff
-       push(UU) {
-         this.data[this.length++] = UU, this.length > this.data.length && (this.data.length *= 2)
+       add(UU) {
+         let uU;
+         if (this.isSaturated()) {
+           const UU = this._samples[this._pos];
+           uU = UU - this.average, this.average -= uU / (this._sampleCount - 1), this._m2 -= uU * (UU - this.average)
+         } else this._sampleCount++;
+         uU = UU - this.average, this.average += uU / this._sampleCount, this._m2 += uU * (UU - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = UU, this._pos++, this._pos %= this._samples.length
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6117-L6118` → after: `L1897-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1897-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1897-L1900) · [Before (L6117-L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6117-L6118)

```diff
-       forEach(UU) {
-         for (let oU = 0; oU < this.length; oU++) UU(this.data[oU])
+       history(UU) {
+         if (UU >= this._sampleCount || UU >= this._samples.length) return 0;
+         const uU = this._wrapPosition(this._pos - 1);
+         return this._samples[this._wrapPosition(uU - UU)]
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6120-L6121` → after: `L1902-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1902-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1902-L1903) · [Before (L6120-L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6120-L6121)

```diff
-       sort(UU) {
-         this.data.sort(UU)
+       isSaturated() {
+         return this._sampleCount >= this._samples.length
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6124` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1906) · [Before (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6124)

```diff
-         this.length = 0
+         this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6126-L6127` → after: `L1908-L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1908-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1908-L1910) · [Before (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6126-L6127)

```diff
-       dispose() {
-         this.reset(), this.data && (this.data.length = 0)
+       _wrapPosition(UU) {
+         const uU = this._samples.length;
+         return (UU % uU + uU) % uU
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6129-L6132` → after: `L1912-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1912-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1912-L1975) · [Before (L6129-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6129-L6132)

```diff
-       concat(UU) {
-         if (0 !== UU.length) {
-           this.length + UU.length > this.data.length && (this.data.length = 2 * (this.length + UU.length));
-           for (let oU = 0; oU < UU.length; oU++) this.data[this.length++] = (UU.data || UU)[oU]
+     }
+     var dU = FU(43698),
+       AU = FU(42047),
+       oU = FU(43708),
+       WU = FU(43673),
+       KU = FU(43644);
+ 
+     function xU(UU) {
+       const uU = function(UU) {
+         if (!(0, KU.f)() || !document.body) return null;
+         const uU = document.createElement("span");
+         uU.textContent = "Hg", uU.style.font = UU;
+         const FU = document.createElement("div");
+         FU.style.display = "inline-block", FU.style.width = "1px", FU.style.height = "0px", FU.style.verticalAlign = "bottom";
+         const tU = document.createElement("div");
+         let aU, gU;
+ ... (48 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6135-L6137` → after: `L2000-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2000-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2000-L2001) · [Before (L6135-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6135-L6137)

```diff
-       indexOf(UU) {
-         const oU = this.data.indexOf(UU);
-         return oU >= this.length ? -1 : oU
+       static get Version() {
+         return WU.b.Version
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6139-L6140` → after: `L2003-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2003-L2004) · [Before (L6139-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6139-L6140)

```diff
-       contains(UU) {
-         return -1 !== this.indexOf(UU)
+       static get Instances() {
+         return aU.e.Instances
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6142-L6146` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2006-L2007) · [Before (L6142-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6142-L6146)

```diff
-     }
-     qU._GlobalId = 0;
-     class RU extends qU {
-       constructor() {
-         super(...arguments), this._duplicateId = 0
+       static get LastCreatedEngine() {
+         return aU.e.LastCreatedEngine
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6148-L6149` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2009-L2010) · [Before (L6148-L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6148-L6149)

```diff
-       push(UU) {
-         super.push(UU), UU.__smartArrayFlags || (UU.__smartArrayFlags = {}), UU.__smartArrayFlags[this._id] = this._duplicateId
+       static get LastCreatedScene() {
+         return aU.e.LastCreatedScene
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6151-L6152` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2012-L2013) · [Before (L6151-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6151-L6152)

```diff
-       pushNoDuplicate(UU) {
-         return (!UU.__smartArrayFlags || UU.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(UU), !0)
+       static DefaultLoadingScreenFactory(UU) {
+         return WU.b.DefaultLoadingScreenFactory(UU)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6154-L6155` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2015-L2016) · [Before (L6154-L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6154-L6155)

```diff
-       reset() {
-         super.reset(), this._duplicateId++
+       get _supportsHardwareTextureRescaling() {
+         return !!iU._RescalePostProcessFactory
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6157-L6164` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2018-L2019) · [Before (L6157-L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6157-L6164)

```diff
-       concatWithNoDuplicate(UU) {
-         if (0 !== UU.length) {
-           this.length + UU.length > this.data.length && (this.data.length = 2 * (this.length + UU.length));
-           for (let oU = 0; oU < UU.length; oU++) {
-             const yU = (UU.data || UU)[oU];
-             this.pushNoDuplicate(yU)
-           }
-         }
+       _measureFps() {
+         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6166-L6174` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2021-L2022) · [Before (L6166-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6166-L6174)

```diff
-     }
-   },
-   43416: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => RU
-     });
-     class qU {
-       static Eval(UU, oU) {
-         return "true" === (UU = UU.match(/\([^()]*\)/g) ? UU.replace(/\([^()]*\)/g, (UU => (UU = UU.slice(1, UU.length - 1), qU._HandleParenthesisContent(UU, oU)))) : qU._HandleParenthesisContent(UU, oU)) || "false" !== UU && qU.Eval(UU, oU)
+       get performanceMonitor() {
+         return this._performanceMonitor
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6176-L6197` → after: `L2024-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2024-L2026) · [Before (L6176-L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6176-L6197)

```diff
-       static _HandleParenthesisContent(UU, oU) {
-         let yU;
-         oU = oU || (UU => "true" === UU);
-         const RU = UU.split("||");
-         for (const DU in RU)
-           if (Object.prototype.hasOwnProperty.call(RU, DU)) {
-             let UU = qU._SimplifyNegation(RU[DU].trim());
-             const VU = UU.split("&&");
-             if (VU.length > 1)
-               for (let RU = 0; RU < VU.length; ++RU) {
-                 const DU = qU._SimplifyNegation(VU[RU].trim());
-                 if (yU = "true" !== DU && "false" !== DU ? "!" === DU[0] ? !oU(DU.substring(1)) : oU(DU) : "true" === DU, !yU) {
-                   UU = "false";
-                   break
-                 }
-               }
- ... (6 more removed lines; see GitHub link above)
+       constructor(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         (0, CU.b)(), (0, vU.b)(), super(UU, uU, FU, tU), this._performanceMonitor = new nU, this._drawCalls = new bU.d, UU && (this._features.supportRenderPasses = !0)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6199-L6200` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2028-L2029) · [Before (L6199-L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6199-L6200)

```diff
-       static _SimplifyNegation(UU) {
-         return "!true" === (UU = (UU = UU.replace(/^[\s!]+/, (UU => (UU = UU.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? UU = "false" : "!false" === UU && (UU = "true"), UU
+       _initGLContext() {
+         super._initGLContext(), this._rescalePostProcess = null
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6202-L6205` → after: `L2031-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2031-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2031-L2055) · [Before (L6202-L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6202-L6205)

```diff
-     }
-     class RU {
-       static EnableFor(UU) {
-         UU._tags = UU._tags || {}, UU.hasTags = () => RU.HasTags(UU), UU.addTags = oU => RU.AddTagsTo(UU, oU), UU.removeTags = oU => RU.RemoveTagsFrom(UU, oU), UU.matchesTagsQuery = oU => RU.MatchesQuery(UU, oU)
+       _sharedInit(UU) {
+         super._sharedInit(UU),
+           function(UU, uU, FU) {
+             UU._onCanvasFocus = () => {
+               UU.onCanvasFocusObservable.notifyObservers(UU)
+             }, UU._onCanvasBlur = () => {
+               UU.onCanvasBlurObservable.notifyObservers(UU)
+             }, UU._onCanvasContextMenu = uU => {
+               UU.disableContextMenu && uU.preventDefault()
+             }, uU.addEventListener("focus", UU._onCanvasFocus), uU.addEventListener("blur", UU._onCanvasBlur), uU.addEventListener("contextmenu", UU._onCanvasContextMenu), UU._onBlur = () => {
+               UU.disablePerformanceMonitorInBackground && UU.performanceMonitor.disable(), UU._windowIsBackground = !0
+             }, UU._onFocus = () => {
+               UU.disablePerformanceMonitorInBackground && UU.performanceMonitor.enable(), UU._windowIsBackground = !1
+             }, UU._onCanvasPointerOut = FU => {
+               document.elementFromPoint(FU.clientX, FU.clientY) !== uU && UU.onCanvasPointerOutObservable.notifyObservers(FU)
+             };
+ ... (9 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6207-L6208` → after: `L2057-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2057-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2057-L2078) · [Before (L6207-L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6207-L6208)

```diff
-       static DisableFor(UU) {
-         delete UU._tags, delete UU.hasTags, delete UU.addTags, delete UU.removeTags, delete UU.matchesTagsQuery
+       resizeImageBitmap(UU, uU, FU) {
+         return function(UU, uU, FU, tU) {
+           const aU = UU.createCanvas(FU, tU).getContext("2d");
+           if (!aU) throw new Error("Unable to get 2d context for resizeImageBitmap");
+           return aU.drawImage(uU, 0, 0), aU.getImageData(0, 0, FU, tU).data
+         }(this, UU, uU, FU)
+       }
+       async _createImageBitmapFromSource(UU, uU) {
+         return await async function(UU, uU, FU) {
+           return await new Promise(((tU, aU) => {
+             const gU = new Image;
+             gU.onload = () => {
+               gU.decode().then((() => {
+                 UU.createImageBitmap(gU, FU).then((UU => {
+                   tU(UU)
+                 }))
+ ... (6 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6210-L6215` → after: `L2080-L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2080-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2080-L2081) · [Before (L6210-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6210-L6215)

```diff
-       static HasTags(UU) {
-         if (!UU._tags) return !1;
-         const oU = UU._tags;
-         for (const yU in oU)
-           if (Object.prototype.hasOwnProperty.call(oU, yU)) return !0;
-         return !1
+       switchFullscreen(UU) {
+         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(UU)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6217-L6225` → after: `L2083-L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2083-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2083-L2087) · [Before (L6217-L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6217-L6225)

```diff
-       static GetTags(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!UU._tags) return null;
-         if (oU) {
-           const oU = [];
-           for (const yU in UU._tags) Object.prototype.hasOwnProperty.call(UU._tags, yU) && !0 === UU._tags[yU] && oU.push(yU);
-           return oU.join(" ")
-         }
-         return UU._tags
+       enterFullscreen(UU) {
+         this.isFullscreen || (this._pointerLockRequested = UU, this._renderingCanvas && function(UU) {
+           const uU = UU.requestFullscreen || UU.webkitRequestFullscreen;
+           uU && uU.call(UU)
+         }(this._renderingCanvas))
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6227-L6231` → after: `L2089-L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2089-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2089-L2093) · [Before (L6227-L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6227-L6231)

```diff
-       static AddTagsTo(UU, oU) {
-         if (!oU) return;
-         if ("string" !== typeof oU) return;
-         const yU = oU.split(" ");
-         for (const qU of yU) RU._AddTagTo(UU, qU)
+       exitFullscreen() {
+         this.isFullscreen && function() {
+           const UU = document;
+           document.exitFullscreen ? document.exitFullscreen() : UU.webkitCancelFullScreen && UU.webkitCancelFullScreen()
+         }()
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6233-L6234` → after: `L2095-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2095-L2096) · [Before (L6233-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6233-L6234)

```diff
-       static _AddTagTo(UU, oU) {
-         "" !== (oU = oU.trim()) && "true" !== oU && "false" !== oU && (oU.match(/[\s]/) || oU.match(/^([!]|([|]|[&]){2})/) || (RU.EnableFor(UU), UU._tags[oU] = !0))
+       setDitheringState(UU) {
+         UU ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6236-L6239` → after: `L2098-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2098-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2098-L2099) · [Before (L6236-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6236-L6239)

```diff
-       static RemoveTagsFrom(UU, oU) {
-         if (!RU.HasTags(UU)) return;
-         const yU = oU.split(" ");
-         for (const qU in yU) RU._RemoveTagFrom(UU, yU[qU])
+       setRasterizerState(UU) {
+         UU ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6241-L6242` → after: `L2101-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2101-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2101-L2103) · [Before (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6241-L6242)

```diff
-       static _RemoveTagFrom(UU, oU) {
-         delete UU._tags[oU]
+       setDirectViewport(UU, uU, FU, tU) {
+         const aU = this._cachedViewport;
+         return this._cachedViewport = null, this._viewport(UU, uU, FU, tU), aU
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6244-L6245` → after: `L2105-L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2105-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2105-L2106) · [Before (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6244-L6245)

```diff
-       static MatchesQuery(UU, oU) {
-         return void 0 === oU || ("" === oU ? RU.HasTags(UU) : qU.Eval(oU, (oU => RU.HasTags(UU) && UU._tags[oU])))
+       scissorClear(UU, uU, FU, tU, aU) {
+         this.enableScissor(UU, uU, FU, tU), this.clear(aU, !0, !0, !0), this.disableScissor()
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6247-L6257` → after: `L2108-L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2108-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2108-L2110) · [Before (L6247-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6247-L6257)

```diff
-     }
-   },
-   43527: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => DU
-     });
-     var qU = yU(43520),
-       RU = yU(40003);
-     class DU {
-       constructor(UU) {
-         this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new RU.e, this._scene = UU
+       getVertexShaderSource(UU) {
+         const uU = this._gl.getAttachedShaders(UU);
+         return uU ? this._gl.getShaderSource(uU[0]) : null
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6259-L6262` → after: `L2112-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2112-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2112-L2114) · [Before (L6259-L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6259-L6262)

```diff
-       _prepareBuffers() {
-         if (this._vertexBuffers[qU.n.PositionKind]) return;
-         const UU = [];
-         UU.push(1, 1), UU.push(-1, 1), UU.push(-1, -1), UU.push(1, -1), this._vertexBuffers[qU.n.PositionKind] = new qU.n(this._scene.Ep(), UU, qU.n.PositionKind, !1, !1, 2), this._buildIndexBuffer()
+       getFragmentShaderSource(UU) {
+         const uU = this._gl.getAttachedShaders(UU);
+         return uU ? this._gl.getShaderSource(uU[1]) : null
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6264-L6266` → after: `L2116-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2116-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2116-L2117) · [Before (L6264-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6264-L6266)

```diff
-       _buildIndexBuffer() {
-         const UU = [];
-         UU.push(0), UU.push(1), UU.push(2), UU.push(0), UU.push(2), UU.push(3), this._indexBuffer = this._scene.Ep().createIndexBuffer(UU)
+       set framebufferDimensionsObject(UU) {
+         this._framebufferDimensionsObject = UU, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6268-L6275` → after: `L2119-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2119-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2119-L2122) · [Before (L6268-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6268-L6275)

```diff
-       _getActivePostProcesses(UU) {
-         const oU = this._activePostProcesses;
-         oU.length = 0;
-         for (let yU = 0; yU < UU.length; yU++) {
-           const qU = UU[yU];
-           qU && oU.push(qU)
-         }
-         return oU
+       _rebuildBuffers() {
+         for (const UU of this.scenes) UU.resetCachedMaterial(), UU._rebuildGeometries();
+         for (const UU of this._virtualScenes) UU.resetCachedMaterial(), UU._rebuildGeometries();
+         super._rebuildBuffers()
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6277-L6279` → after: `L2124-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2124-L2125) · [Before (L6277-L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6277-L6279)

```diff
-       _rebuild() {
-         const UU = this._vertexBuffers[qU.n.PositionKind];
-         UU && (UU._rebuild(), this._buildIndexBuffer())
+       getFontOffset(UU) {
+         return xU(UU)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6281-L6285` → after: `L2127-L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2127-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2127-L2128) · [Before (L6281-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6281-L6285)

```diff
-       _prepareFrame() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         const yU = this._scene.activeCamera;
-         return !!yU && (oU = oU || this._getActivePostProcesses(yU._postProcesses), !(!oU || 0 === oU.length || !this._scene.postProcessesEnabled) && (oU[0].activate(yU, UU, null !== oU && void 0 !== oU), !0))
+       enterPointerlock() {
+         this._renderingCanvas && eU(this._renderingCanvas)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6287-L6299` → after: `L2130-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2130-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2130-L2152) · [Before (L6287-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6287-L6299)

```diff
-       directRender(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-           DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           VU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UU.length;
-         const kU = this._scene.Ep();
-         for (let MU = 0; MU < VU; MU++) {
-           MU < UU.length - 1 ? UU[MU + 1].activate(this._scene.activeCamera || this._scene, oU?.texture) : (oU ? kU.bindFramebuffer(oU, qU, void 0, void 0, yU, RU) : DU || kU.restoreDefaultFramebuffer(), kU._debugInsertMarker?.(`post process ${UU[MU].name} output`));
-           const VU = UU[MU],
-             ZU = VU.apply();
-           ZU && (VU.onBeforeRenderObservable.notifyObservers(ZU), this._prepareBuffers(), kU.bindBuffers(this._vertexBuffers, this._indexBuffer, ZU), kU.drawElementsType(0, 0, 6), VU.onAfterRenderObservable.notifyObservers(ZU))
+       exitPointerlock() {
+         document.exitPointerLock && document.exitPointerLock()
+       }
+       gJ() {
+         this._measureFps(), super.gJ()
+       }
+       _deletePipelineContext(UU) {
+         const uU = UU;
+         uU && uU.program && uU.transformFeedback && (this.deleteTransformFeedback(uU.transformFeedback), uU.transformFeedback = null), super._deletePipelineContext(UU)
+       }
+       createShaderProgram(UU, uU, FU, tU, aU) {
+         let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+         aU = aU || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
+         const pU = super.createShaderProgram(UU, uU, FU, tU, aU, gU);
+         return this.onAfterShaderCompilationObservable.notifyObservers(this), pU
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6301` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2154) · [Before (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6301)

```diff
-         kU.setDepthBuffer(!0), kU.setDepthWrite(!0)
+         return tU.linkProgram(gU), this.zL > 1 && aU && this.bindTransformFeedback(null), UU.context = tU, UU.vertexShader = uU, UU.fragmentShader = FU, UU.isParallelCompiled || this._finalizePipelineContext(UU), gU
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6303-L6313` → after: `L2156-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2156-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2156-L2191) · [Before (L6303-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6303-L6313)

```diff
-       _finalizeFrame(UU, oU, yU, qU) {
-         let RU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const DU = this._scene.activeCamera;
-         if (!DU) return;
-         if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (qU = qU || this._getActivePostProcesses(DU._postProcesses)).length || !this._scene.postProcessesEnabled) return;
-         const VU = this._scene.Ep();
-         for (let kU = 0, MU = qU.length; kU < MU; kU++) {
-           const ZU = qU[kU];
-           if (kU < MU - 1 ? ZU._outputTexture = qU[kU + 1].activate(DU, oU?.texture) : (oU ? (VU.bindFramebuffer(oU, yU, void 0, void 0, RU), ZU._outputTexture = oU) : (VU.restoreDefaultFramebuffer(), ZU._outputTexture = null), VU._debugInsertMarker?.(`post process ${qU[kU].name} … [truncated]
-           const nU = ZU.apply();
-           nU && (ZU.onBeforeRenderObservable.notifyObservers(nU), this._prepareBuffers(), VU.bindBuffers(this._vertexBuffers, this._indexBuffer, nU), VU.drawElementsType(0, 0, 6), ZU.onAfterRenderObservable.notifyObservers(nU))
+       _releaseTexture(UU) {
+         super._releaseTexture(UU)
+       }
+       _releaseRenderTargetWrapper(UU) {
+         super._releaseRenderTargetWrapper(UU);
+         for (const uU of this.scenes) {
+           for (const FU of uU.postProcesses) FU._outputTexture === UU && (FU._outputTexture = null);
+           for (const FU of uU.cameras)
+             for (const uU of FU._postProcesses) uU && uU._outputTexture === UU && (uU._outputTexture = null)
+         }
+       }
+       _rescaleTexture(UU, uU, FU, tU, aU) {
+         this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDG … [truncated]
+         const gU = this.createRenderTargetTexture({
+           width: uU.width,
+           height: uU.height
+ ... (20 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6315` → after: `L2193-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2193-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2193-L2268) · [Before (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6315)

```diff
-         VU.setDepthBuffer(!0), VU.setDepthWrite(!0), VU.setAlphaMode(0)
+       }
+       wrapWebGLTexture(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+           aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const pU = new oU.e(UU, this._gl),
+           nU = new tU.b(this, 15, !0);
+         return nU._hardwareTexture = pU, nU.baseWidth = aU, nU.baseHeight = gU, nU.width = aU, nU.height = gU, nU.isReady = !0, nU.useMipMaps = uU, this.updateTextureSamplingMode(FU, nU), nU
+       }
+       updateWrappedWebGLTexture(UU, uU) {
+         if (15 !== UU.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
+         for (const tU of this._renderTargetWrapperCache)
+           if (tU.textures?.includes(UU)) {
+             if (tU.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
+             if (tU._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
+ ... (60 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6318-L6319` → after: `L2271-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2271-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2271-L2276) · [Before (L6318-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6318-L6319)

```diff
-         const UU = this._vertexBuffers[qU.n.PositionKind];
-         UU && (UU.dispose(), this._vertexBuffers[qU.n.PositionKind] = null), this._indexBuffer && (this._scene.Ep()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
+         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
+           function(UU, uU) {
+             1 === aU.e.Instances.length && WU.b.audioEngine && (WU.b.audioEngine.dispose(), WU.b.audioEngine = null);
+             const FU = UU.getHostWindow();
+             FU && "function" === typeof FU.removeEventListener && (FU.removeEventListener("blur", UU._onBlur), FU.removeEventListener("focus", UU._onFocus)), uU && (uU.removeEventListener("focus", UU._onCanvasFocus), uU.removeEventListener("blur", UU._onCanvasBlur), uU.removeEven … [truncated]
+           }(this, this._renderingCanvas), super.dispose()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6323` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2281) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6323)

```diff
-   43550: (UU, oU, yU) => {
+   43750: (UU, uU, FU) => {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6327-L6335` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2285) · [Before (L6327-L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6327-L6335)

```diff
-     var qU = yU(43497),
-       RU = yU(39975);
-     const DU = [],
-       VU = [];
-     let kU = !1;
- 
-     function MU(UU, oU) {
-       for (; UU.length < oU;) UU.push(void 0)
-     }
+     var tU = FU(43714);
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6337-L6338` → after: `L2287-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2287-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2287-L2288) · [Before (L6337-L6338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6337-L6338)

```diff
-       set opaqueSortCompareFn(UU) {
-         this._opaqueSortCompareFn = UU || ZU.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
+       get depthStencilTexture() {
+         return this._depthStencilTexture
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6340-L6341` → after: `L2290-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2290-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2290-L2291) · [Before (L6340-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6340-L6341)

```diff
-       set alphaTestSortCompareFn(UU) {
-         this._alphaTestSortCompareFn = UU || ZU.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
+       setDepthStencilTexture(UU) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = UU, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, U … [truncated]
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6343-L6344` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2293-L2294) · [Before (L6343-L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6343-L6344)

```diff
-       set transparentSortCompareFn(UU) {
-         this._transparentSortCompareFn = UU || ZU.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
+       get depthStencilTextureWithStencil() {
+         return this._depthStencilTextureWithStencil
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6346-L6401` → after: `L2296-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2296-L2297) · [Before (L6346-L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6346-L6401)

```diff
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         this.index = UU, this._opaqueSubMeshes = new qU.f(256), this._transparentSubMeshes = new qU.f(256), this._alphaTestSubMeshes = new qU.f(256), this._depthOnlySubMeshes = new qU.f(256), this._particleSystems = new qU.f(256), this._spriteManagers = new qU.f(256), this._empty … [truncated]
-       }
-       render(UU, oU, yU, qU) {
-         let RU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           DU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           VU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           kU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
-           MU = arguments.length > 8 ? arguments[8] : void 0;
-         if (UU) return void UU(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
-         const ZU = this._scene.Ep();
-         RU && 0 !== this._depthOnlySubMeshes.length && (ZU.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), ZU.setColorWrite(!0)), DU && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), VU && 0 !== this._alphaTestSubMeshes.length … [truncated]
-         const nU = ZU.getStencilBuffer();
- ... (40 more removed lines; see GitHub link above)
+       get isCube() {
+         return this._isCube
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6403-L6419` → after: `L2299-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2299-L2300) · [Before (L6403-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6403-L6419)

```diff
-       static _DrawSorted(UU, oU, yU, qU) {
-         let RU;
-         const DU = UU[0].getMesh().iW();
-         for (let VU = 0; VU < oU; VU++) {
-           if (RU = UU[VU], DU._activeMeshesFrozenButKeepClipping && !RU.isInFrustum(DU._frustumPlanes)) continue;
-           let oU = !1;
-           if (yU) {
-             const UU = RU.om();
-             if (UU && UU.needDepthPrePass && !qU) {
-               oU = !0;
-               const yU = UU.iW().Ep();
-               yU.setColorWrite(!1), yU.setAlphaMode(0), RU.render(!1), yU.setColorWrite(!0)
-             }
-           }
-           const kU = RU._renderingMesh;
-           !oU && kU._renderRunFollower(RU, yU) || RU.render(yU)
- ... (1 more removed lines; see GitHub link above)
+       get isMulti() {
+         return this._isMulti
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6421-L6461` → after: `L2302-L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2302-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2302-L2312) · [Before (L6421-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6421-L6461)

```diff
-       static _StableSort(UU, oU, yU) {
-         for (let qU = 0; qU < oU; qU += 16) {
-           const RU = Math.min(qU + 16, oU);
-           for (let oU = qU + 1; oU < RU; oU++) {
-             const RU = UU[oU];
-             let DU = qU,
-               VU = oU;
-             for (; DU < VU;) {
-               const oU = DU + VU >>> 1;
-               yU(RU, UU[oU]) < 0 ? VU = oU : DU = oU + 1
-             }
-             for (let yU = oU; yU > DU; yU--) UU[yU] = UU[yU - 1];
-             UU[DU] = RU
-           }
-         }
-         if (!(oU <= 16)) {
- ... (25 more removed lines; see GitHub link above)
+       get is2DArray() {
+         return this.layers > 0
+       }
+       get is3D() {
+         return this.depth > 0
+       }
+       get size() {
+         return this.width
+       }
+       get width() {
+         return this._size.width ?? this._size
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6463-L6464` → after: `L2314-L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2314-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2314-L2315) · [Before (L6463-L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6463-L6464)

```diff
-       static defaultTransparentSortCompare(UU, oU) {
-         return UU._alphaIndex > oU._alphaIndex ? 1 : UU._alphaIndex < oU._alphaIndex ? -1 : ZU.backToFrontSortCompare(UU, oU)
+       get height() {
+         return this._size.height ?? this._size
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6466-L6467` → after: `L2317-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2317-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2317-L2318) · [Before (L6466-L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6466-L6467)

```diff
-       static backToFrontSortCompare(UU, oU) {
-         return UU._distanceToCamera < oU._distanceToCamera ? 1 : UU._distanceToCamera > oU._distanceToCamera ? -1 : 0
+       get layers() {
+         return this._size.layers || 0
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6469-L6470` → after: `L2320-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2320-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2320-L2321) · [Before (L6469-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6469-L6470)

```diff
-       static frontToBackSortCompare(UU, oU) {
-         return UU._distanceToCamera < oU._distanceToCamera ? -1 : UU._distanceToCamera > oU._distanceToCamera ? 1 : 0
+       get depth() {
+         return this._size.depth || 0
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6472-L6475` → after: `L2323-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2323-L2324) · [Before (L6472-L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6472-L6475)

```diff
-       static PainterSortCompare(UU, oU) {
-         const yU = UU.getMesh(),
-           qU = oU.getMesh();
-         return yU.material && qU.material ? yU.material.uniqueId - qU.material.uniqueId : yU.uniqueId - qU.uniqueId
+       get texture() {
+         return this._textures?.[0] ?? null
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6477-L6478` → after: `L2326-L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2326-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2326-L2327) · [Before (L6477-L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6477-L6478)

```diff
-       prepare() {
-         this._opaqueSubMeshes.reset(), this._transparentSubMeshes.reset(), this._alphaTestSubMeshes.reset(), this._depthOnlySubMeshes.reset(), this._particleSystems.reset(), this.prepareSprites(), this._edgesRenderers.reset(), this._empty = !0
+       get textures() {
+         return this._textures
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6480-L6481` → after: `L2329-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2329-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2329-L2330) · [Before (L6480-L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6480-L6481)

```diff
-       prepareSprites() {
-         this._spriteManagers.reset()
+       get faceIndices() {
+         return this._faceIndices
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6483-L6484` → after: `L2332-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2332-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2332-L2333) · [Before (L6483-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6483-L6484)

```diff
-       dispose() {
-         this._opaqueSubMeshes.dispose(), this._transparentSubMeshes.dispose(), this._alphaTestSubMeshes.dispose(), this._depthOnlySubMeshes.dispose(), this._particleSystems.dispose(), this._spriteManagers.dispose(), this._edgesRenderers.dispose()
+       get layerIndices() {
+         return this._layerIndices
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6486-L6487` → after: `L2335-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2335-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2335-L2340) · [Before (L6486-L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6486-L6487)

```diff
-       dispatch(UU, oU, yU) {
-         void 0 === oU && (oU = UU.getMesh()), void 0 === yU && (yU = UU.om()), null !== yU && void 0 !== yU && (yU.needAlphaBlendingForMesh(oU) ? this._transparentSubMeshes.push(UU) : yU.needAlphaTestingForMesh(oU) ? (yU.needDepthPrePass && !this.disableDepthPrePass && this._dept … [truncated]
+       getBaseArrayLayer(UU) {
+         if (!this._textures) return -1;
+         const uU = this._textures[UU],
+           FU = this._layerIndices?.[UU] ?? 0,
+           tU = this._faceIndices?.[UU] ?? 0;
+         return uU.isCube ? 6 * FU + tU : uU.is3D ? 0 : FU
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6489-L6490` → after: `L2342-L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2342-L2343) · [Before (L6489-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6489-L6490)

```diff
-       dispatchSprites(UU) {
-         this._spriteManagers.push(UU), this._empty = !1
+       get samples() {
+         return this._samples
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6492-L6493` → after: `L2345-L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2345-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2345-L2350) · [Before (L6492-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6492-L6493)

```diff
-       dispatchParticles(UU) {
-         this._particleSystems.push(UU), this._empty = !1
+       setSamples(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.samples === UU && !FU) return UU;
+         const tU = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, UU, uU) : this._engine.updateRenderTargetTextureSampleCount(this, UU);
+         return this._samples = UU, tU
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6495-L6505` → after: `L2352-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2352-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2352-L2353) · [Before (L6495-L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6495-L6505)

```diff
-       _renderParticles(UU) {
-         if (0 === this._particleSystems.length) return;
-         const oU = this._scene.activeCamera;
-         this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
-         for (let yU = 0; yU < this._particleSystems.length; yU++) {
-           const qU = this._particleSystems.data[yU];
-           if (0 === (oU && oU.layerMask & qU.layerMask)) continue;
-           const RU = qU.emitter;
-           RU.position && UU && -1 === UU.indexOf(RU) || this._scene._activeParticles.addCount(qU.render(), !1)
-         }
-         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+       resolveMSAATextures() {
+         this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6507-L6515` → after: `L2355-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2355-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2355-L2356) · [Before (L6507-L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6507-L6515)

```diff
-       _renderSprites() {
-         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
-         const UU = this._scene.activeCamera;
-         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
-         for (let oU = 0; oU < this._spriteManagers.length; oU++) {
-           const yU = this._spriteManagers.data[oU];
-           0 !== (UU && UU.layerMask & yU.layerMask) && yU.render()
-         }
-         this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
+       generateMipMaps() {
+         this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuf … [truncated]
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6517-L6528` → after: `L2358-L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2358-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2358-L2359) · [Before (L6517-L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6517-L6528)

```diff
-     }
-     ZU._ZeroVector = RU.q.Zero()
-   },
-   43543: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => DU
-     });
-     var qU = yU(43550);
-     class RU {}
-     class DU {
-       get disableDepthPrePass() {
-         return this._disableDepthPrePass
+       constructor(UU, uU, FU, tU, aU) {
+         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6530-L6532` → after: `L2361-L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2361-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2361-L2362) · [Before (L6530-L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6530-L6532)

```diff
-       set disableDepthPrePass(UU) {
-         this._disableDepthPrePass = UU;
-         for (const oU of this._renderingGroups) oU.disableDepthPrePass = UU
+       setTextures(UU) {
+         Array.isArray(UU) ? this._textures = UU : this._textures = UU ? [UU] : null
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6534-L6535` → after: `L2364-L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2364-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2364-L2367) · [Before (L6534-L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6534-L6535)

```diff
-       get maintainStateBetweenFrames() {
-         return this._maintainStateBetweenFrames
+       setTexture(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this._textures || (this._textures = []), this._textures[uU] !== UU && (this._textures[uU] && FU && this._textures[uU].dispose(), this._textures[uU] = UU)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6537-L6538` → after: `L2369-L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2369-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2369-L2370) · [Before (L6537-L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6537-L6538)

```diff
-       set maintainStateBetweenFrames(UU) {
-         UU !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = UU, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
+       setLayerAndFaceIndices(UU, uU) {
+         this._layerIndices = UU, this._faceIndices = uU
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6540-L6546` → after: `L2372-L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2372-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2372-L2376) · [Before (L6540-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6540-L6546)

```diff
-       restoreDispachedFlags() {
-         for (const UU of this._scene.meshes)
-           if (UU.ZY)
-             for (const oU of UU.ZY) oU._wasDispatched = !1;
-         if (this._scene.spriteManagers)
-           for (const UU of this._scene.spriteManagers) UU._wasDispatched = !1;
-         for (const UU of this._scene.TY) UU._wasDispatched = !1
+       setLayerAndFaceIndex() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           uU = arguments.length > 1 ? arguments[1] : void 0,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== uU && uU >= 0 && (this._layerIndices[UU] = uU), void 0 !== FU && FU >= 0 && (this._faceIndices[UU] = FU)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6548-L6593` → after: `L2378-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2378-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2378-L2453) · [Before (L6548-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6548-L6593)

```diff
-       constructor(UU) {
-         this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderin … [truncated]
-         for (let oU = DU.MIN_RENDERINGGROUPS; oU < DU.MAX_RENDERINGGROUPS; oU++) this._autoClearDepthStencil[oU] = {
-           autoClear: !0,
-           depth: !0,
-           stencil: !0
-         }
-       }
-       get renderingGroups() {
-         return this._renderingGroups
-       }
-       getRenderingGroup(UU) {
-         const oU = UU || 0;
-         return this._prepareRenderingGroup(oU), this._renderingGroups[oU]
-       }
-       _clearDepthStencilBuffer() {
- ... (30 more removed lines; see GitHub link above)
+       createDepthStencilTexture() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           gU = arguments.length > 5 ? arguments[5] : void 0;
+         return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = FU, this._depthStencilTextureLabel = gU, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
+           bilinearFiltering: uU,
+           comparisonFunction: UU,
+           generateStencil: FU,
+           isCube: this._isCube,
+           samples: tU,
+           depthTextureFormat: aU,
+           label: gU
+         }, this), this._depthStencilTexture
+ ... (60 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6595-L6597` → after: `L2455-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2455-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2455-L2464) · [Before (L6595-L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6595-L6597)

```diff
-           nU.render(UU, qU, yU, oU, RU, VU, kU, MU, ZU);
-           for (let UU = 0, oU = this._scene._afterRenderingGroupDrawStage; UU < oU.length; UU++) {
-             oU[UU].action(PU)
+         } else {
+           const uU = {};
+           if (uU.generateDepthBuffer = this._generateDepthBuffer, uU.generateMipMaps = this.texture?.generateMipMaps ?? !1, uU.generateStencilBuffer = this._generateStencilBuffer, uU.samplingMode = this.texture?.samplingMode, uU.type = this.texture?.type, uU.format = this.texture … [truncated]
+           else {
+             const FU = {
+               width: this.width,
+               height: this.height,
+               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
+             };
+             UU = this._engine.createRenderTargetTexture(FU, uU)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6599` → after: `L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2466) · [Before (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6599)

```diff
-           this._scene.onAfterRenderingGroupObservable.notifyObservers(TU, hU)
+           UU.texture && (UU.texture.isReady = !0)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6602-L6607` → after: `L2470-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2470-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2470-L2473) · [Before (L6602-L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6602-L6607)

```diff
-       reset() {
-         if (!this.maintainStateBetweenFrames)
-           for (let UU = DU.MIN_RENDERINGGROUPS; UU < DU.MAX_RENDERINGGROUPS; UU++) {
-             const oU = this._renderingGroups[UU];
-             oU && oU.prepare()
-           }
+       _swapRenderTargetWrapper(UU) {
+         if (this._textures && UU._textures)
+           for (let uU = 0; uU < this._textures.length; ++uU) this._textures[uU]._swapAndDie(UU._textures[uU], !1), UU._textures[uU].isReady = !0;
+         this._depthStencilTexture && UU._depthStencilTexture && (this._depthStencilTexture._swapAndDie(UU._depthStencilTexture), UU._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6609-L6613` → after: `L2475-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2475-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2475-L2482) · [Before (L6609-L6613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6609-L6613)

```diff
-       resetSprites() {
-         if (!this.maintainStateBetweenFrames)
-           for (let UU = DU.MIN_RENDERINGGROUPS; UU < DU.MAX_RENDERINGGROUPS; UU++) {
-             const oU = this._renderingGroups[UU];
-             oU && oU.prepareSprites()
+       _rebuild() {
+         const UU = this._cloneRenderTargetWrapper();
+         if (UU) {
+           if (this._depthStencilTexture) {
+             const uU = this._depthStencilTexture.samplingMode,
+               FU = this._depthStencilTexture.format,
+               tU = 2 === uU || 3 === uU || 11 === uU;
+             UU.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, tU, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, FU, this._depthStencilTextureLabel)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6617` → after: `L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2493) · [Before (L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6617)

```diff
-         this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6619-L6623` → after: `L2495-L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2495-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2495-L2503) · [Before (L6619-L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6619-L6623)

```diff
-       freeRenderingGroups() {
-         for (let UU = DU.MIN_RENDERINGGROUPS; UU < DU.MAX_RENDERINGGROUPS; UU++) {
-           const oU = this._renderingGroups[UU];
-           oU && oU.dispose()
-         }
+     }
+   },
+   44199: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+     class tU {
+       static get ForceFullSceneLoadingForIncremental() {
+         return tU._ForceFullSceneLoadingForIncremental
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6625-L6626` → after: `L2505-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2505-L2506) · [Before (L6625-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6625-L6626)

```diff
-       _prepareRenderingGroup(UU) {
-         void 0 === this._renderingGroups[UU] && (this._renderingGroups[UU] = new qU.b(UU, this._scene, this._customOpaqueSortCompareFn[UU], this._customAlphaTestSortCompareFn[UU], this._customTransparentSortCompareFn[UU]), this._renderingGroups[UU].disableDepthPrePass = this._dis … [truncated]
+       static set ForceFullSceneLoadingForIncremental(UU) {
+         tU._ForceFullSceneLoadingForIncremental = UU
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6628-L6629` → after: `L2508-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2508-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2508-L2509) · [Before (L6628-L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6628-L6629)

```diff
-       dispatchSprites(UU) {
-         this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchSprites(UU))
+       static get ShowLoadingScreen() {
+         return tU._ShowLoadingScreen
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6631-L6632` → after: `L2511-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2511-L2512) · [Before (L6631-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6631-L6632)

```diff
-       dispatchParticles(UU) {
-         this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchParticles(UU))
+       static set ShowLoadingScreen(UU) {
+         tU._ShowLoadingScreen = UU
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6634-L6635` → after: `L2514-L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2514-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2514-L2515) · [Before (L6634-L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6634-L6635)

```diff
-       dispatch(UU, oU, yU) {
-         void 0 === oU && (oU = UU.getMesh()), this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(oU.renderingGroupId).dispatch(UU, oU, yU))
+       static get loggingLevel() {
+         return tU._LoggingLevel
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6637-L6644` → after: `L2517-L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2517-L2518) · [Before (L6637-L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6637-L6644)

```diff
-       setRenderingOrder(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         if (this._customOpaqueSortCompareFn[UU] = oU, this._customAlphaTestSortCompareFn[UU] = yU, this._customTransparentSortCompareFn[UU] = qU, this._renderingGroups[UU]) {
-           const oU = this._renderingGroups[UU];
-           oU.opaqueSortCompareFn = this._customOpaqueSortCompareFn[UU], oU.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[UU], oU.transparentSortCompareFn = this._customTransparentSortCompareFn[UU]
-         }
+       static set loggingLevel(UU) {
+         tU._LoggingLevel = UU
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6646-L6653` → after: `L2520-L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2520-L2521) · [Before (L6646-L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6646-L6653)

```diff
-       setRenderingAutoClearDepthStencil(UU, oU) {
-         let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._autoClearDepthStencil[UU] = {
-           autoClear: oU,
-           depth: yU,
-           stencil: qU
-         }
+       static get CleanBoneMatrixWeights() {
+         return tU._CleanBoneMatrixWeights
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6655-L6656` → after: `L2523-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2523-L2524) · [Before (L6655-L6656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6655-L6656)

```diff
-       getAutoClearDepthStencilSetup(UU) {
-         return this._autoClearDepthStencil[UU]
+       static set CleanBoneMatrixWeights(UU) {
+         tU._CleanBoneMatrixWeights = UU
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6659` → after: `L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2527) · [Before (L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6659)

```diff
-     DU.MAX_RENDERINGGROUPS = 4, DU.MIN_RENDERINGGROUPS = 0, DU.AUTOCLEAR = !0
+     tU._ForceFullSceneLoadingForIncremental = !1, tU._ShowLoadingScreen = !0, tU._CleanBoneMatrixWeights = !1, tU._LoggingLevel = 0
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6661` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2529) · [Before (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6661)

```diff
-   43293: (UU, oU, yU) => {
+   43843: (UU, uU, FU) => {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6663` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2531) · [Before (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6663)

```diff
-       e: () => qU
+       d: () => pU
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6665-L6667` → after: `L2533-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2533-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2533-L2558) · [Before (L6665-L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6665-L6667)

```diff
-     class qU {
-       constructor(UU) {
-         this._supportBlendParametersPerTarget = UU, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
+     var tU = FU(42047);
+     const aU = new Map;
+ 
+     function gU(UU, uU) {
+       (function(UU) {
+         return aU.delete(UU)
+       })(UU) && tU.c.Warn(`Extension with the name '${UU}' already exists`), aU.set(UU, uU)
+     }
+ 
+     function pU(UU, uU) {
+       "image/ktx" !== uU && "image/ktx2" !== uU || (UU = ".ktx"), aU.has(UU) || (UU.endsWith(".ies") && gU(".ies", (async () => await FU.e(662).then((() => FU(56842))).then((UU => new UU._IESTextureLoader)))), UU.endsWith(".dds") && gU(".dds", (async () => await FU.e(660).then((( … [truncated]
+       const tU = aU.get(UU);
+       return tU ? Promise.resolve(tU(uU)) : null
+     }
+   },
+   44227: (UU, uU, FU) => {
+ ... (10 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6669-L6670` → after: `L2560-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2560-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2560-L2561) · [Before (L6669-L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6669-L6670)

```diff
-       get isDirty() {
-         return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
+       set BFU(UU) {
+         this._subMaterials = UU, this._hookArray(UU)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6672-L6673` → after: `L2563-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2563-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2563-L2564) · [Before (L6672-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6672-L6673)

```diff
-       get alphaBlend() {
-         return this._numTargetEnabled > 0
+       getChildren() {
+         return this.BFU
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6675-L6676` → after: `L2566-L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2566-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2566-L2567) · [Before (L6675-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6675-L6676)

```diff
-       set alphaBlend(UU) {
-         this.setAlphaBlend(UU)
+       constructor(UU, uU) {
+         super(UU, uU, !0), this._waitingSubMaterialsUniqueIds = [], this.vY().addMultiMaterial(this), this.BFU = [], this._storeEffectOnSubMeshes = !0
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6678-L6680` → after: `L2569-L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2569-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2569-L2581) · [Before (L6678-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6678-L6680)

```diff
-       setAlphaBlend(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this._alphaBlend[oU] !== UU && (UU ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[oU] = UU, this._isAlphaBlendDirty = !0)
+       _hookArray(UU) {
+         var uU = this;
+         const FU = UU.push;
+         UU.push = function() {
+           for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
+           const pU = FU.apply(UU, aU);
+           return uU._markAllSubMeshesAsTexturesDirty(), pU
+         };
+         const tU = UU.splice;
+         UU.splice = (uU, FU) => {
+           const aU = tU.call(UU, uU, FU ?? UU.length);
+           return this._markAllSubMeshesAsTexturesDirty(), aU
+         }
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6682-L6683` → after: `L2583-L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2583-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2583-L2584) · [Before (L6682-L6683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6682-L6683)

```diff
-       setAlphaBlendConstants(UU, oU, yU, qU) {
-         this._blendConstants[0] === UU && this._blendConstants[1] === oU && this._blendConstants[2] === yU && this._blendConstants[3] === qU || (this._blendConstants[0] = UU, this._blendConstants[1] = oU, this._blendConstants[2] = yU, this._blendConstants[3] = qU, this._isBlendCo … [truncated]
+       getSubMaterial(UU) {
+         return UU < 0 || UU >= this.BFU.length ? this.vY().defaultMaterial : this.BFU[UU]
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6685-L6687` → after: `L2586-L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2586-L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2586-L2587) · [Before (L6685-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6685-L6687)

```diff
-       setAlphaBlendFunctionParameters(UU, oU, yU, qU) {
-         const RU = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
-         this._blendFunctionParameters[RU + 0] === UU && this._blendFunctionParameters[RU + 1] === oU && this._blendFunctionParameters[RU + 2] === yU && this._blendFunctionParameters[RU + 3] === qU || (this._blendFunctionParameters[RU + 0] = UU, this._blendFunctionParameters[RU +  … [truncated]
+       getActiveTextures() {
+         return super.getActiveTextures().concat(...this.BFU.map((UU => UU ? UU.getActiveTextures() : [])))
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6689-L6691` → after: `L2589-L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2589-L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2589-L2593) · [Before (L6689-L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6689-L6691)

```diff
-       setAlphaEquationParameters(UU, oU) {
-         const yU = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
-         this._blendEquationParameters[yU + 0] === UU && this._blendEquationParameters[yU + 1] === oU || (this._blendEquationParameters[yU + 0] = UU, this._blendEquationParameters[yU + 1] = oU, this._isBlendEquationParametersDirty = !0)
+       hasTexture(UU) {
+         if (super.hasTexture(UU)) return !0;
+         for (let uU = 0; uU < this.BFU.length; uU++)
+           if (this.BFU[uU]?.hasTexture(UU)) return !0;
+         return !1
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6693-L6694` → after: `L2595-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2595-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2595-L2596) · [Before (L6693-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6693-L6694)

```diff
-       reset() {
-         this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this. … [truncated]
+       getClassName() {
+         return "MultiMaterial"
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6696-L6718` → after: `L2598-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2598-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2598-L2606) · [Before (L6696-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6696-L6718)

```diff
-       apply(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._numTargets !== oU && (this._numTargets = oU, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== yU && (this._blendDisabledTargetsMask = yU, this._isAlphaBlendDirty = !0), !this.isDirty) return;
-         if (this._isBlendConstantsDirty && (UU.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === oU || !this._supportBlendParametersPerTarget) {
-           if (this._isAlphaBlendDirty) {
-             if (oU > 1 && 0 !== yU && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
-             this._alphaBlend[0] && 0 === (1 & yU) ? UU.enable(UU.BLEND) : UU.disable(UU.BLEND), this._isAlphaBlendDirty = !1
-           }
-           return this._isBlendFunctionParametersDirty && (UU.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEq … [truncated]
-         }
-         const qU = UU;
-         if (this._isAlphaBlendDirty) {
-           for (let RU = 0; RU < oU; RU++) {
-             const oU = RU < this._numTargetEnabled ? RU : 0;
-             this._alphaBlend[oU] && 0 === (yU & 1 << RU) ? qU.enableIndexed(UU.BLEND, RU) : qU.disableIndexed(UU.BLEND, RU)
- ... (7 more removed lines; see GitHub link above)
+       isReadyForSubMesh(UU, uU, FU) {
+         for (let tU = 0; tU < this.BFU.length; tU++) {
+           const aU = this.BFU[tU];
+           if (aU) {
+             if (aU._storeEffectOnSubMeshes) {
+               if (!aU.isReadyForSubMesh(UU, uU, FU)) return !1;
+               continue
+             }
+             if (!aU.isReady(UU)) return !1
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6722-L6727` → after: `L2609-L2616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2609-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2609-L2616) · [Before (L6722-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6722-L6727)

```diff
-         if (this._isBlendEquationParametersDirty) {
-           for (let UU = 0; UU < oU; UU++) {
-             const oU = UU < this._numTargetEnabled ? 2 * UU : 0;
-             qU.blendEquationSeparateIndexed(UU, this._blendEquationParameters[oU + 0], this._blendEquationParameters[oU + 1])
-           }
-           this._isBlendEquationParametersDirty = !1
+         return !0
+       }
+       clone(UU, uU) {
+         const FU = new pU(UU, this.vY());
+         for (let tU = 0; tU < this.BFU.length; tU++) {
+           let aU;
+           const gU = this.BFU[tU];
+           aU = uU && gU ? gU.clone(UU + "-" + gU.name) : this.BFU[tU], FU.BFU.push(aU)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6730-L6794` → after: `L2620-L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2620-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2620-L2625) · [Before (L6730-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6730-L6794)

```diff
-       setAlphaMode(UU, oU) {
-         let yU = 32774;
-         switch (UU) {
-           case 0:
-             break;
-           case 7:
-             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, oU);
-             break;
-           case 8:
-           case 14:
-             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, oU);
-             break;
-           case 2:
-             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, oU);
-             break;
-           case 6:
- ... (49 more removed lines; see GitHub link above)
+       serialize() {
+         const UU = {};
+         UU.name = this.name, UU.id = this.id, UU.uniqueId = this.uniqueId, aU.d && (UU.tags = aU.d.GetTags(this)), UU.materialsUniqueIds = [], UU.materials = [];
+         for (let uU = 0; uU < this.BFU.length; uU++) {
+           const FU = this.BFU[uU];
+           FU ? (UU.materialsUniqueIds.push(FU.uniqueId), UU.materials.push(FU.id)) : (UU.materialsUniqueIds.push(null), UU.materials.push(null))
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6796` → after: `L2627-L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2627-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2627-L2638) · [Before (L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6796)

```diff
-         this.setAlphaEquationParameters(yU, yU, oU)
+         return UU
+       }
+       dispose(UU, uU, FU) {
+         const tU = this.vY();
+         if (!tU) return;
+         if (FU)
+           for (let gU = 0; gU < this.BFU.length; gU++) {
+             const FU = this.BFU[gU];
+             FU && FU.dispose(UU, uU)
+           }
+         const aU = tU.multiMaterials.indexOf(this);
+         aU >= 0 && tU.multiMaterials.splice(aU, 1), super.dispose(UU, uU)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6800` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2655) · [Before (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6800)

```diff
-   43567: (UU, oU, yU) => {
+   43986: (UU, uU, FU) => {
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6805` → after: `L2664-L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2664-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2664-L2667) · [Before (L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6805)

```diff
-     qU._IsPickingAvailable = !1
+     pU.X = new gU.p(1, 0, 0), pU.Y = new gU.p(0, 1, 0), pU.Z = new gU.p(0, 0, 1),
+       function(UU) {
+         UU[UU.X = 0] = "X", UU[UU.Y = 1] = "Y", UU[UU.Z = 2] = "Z"
+       }(aU || (aU = {}))
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6807` → after: `L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2669) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6807)

```diff
-   43476: (UU, oU, yU) => {
+   43759: (UU, uU, FU) => {
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6809-L6810` → after: `L2671-L2672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2671-L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2671-L2672) · [Before (L6809-L6810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6809-L6810)

```diff
-       e: () => Zy,
-       i: () => ky
+       b: () => NU,
+       e: () => dU
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6812-L6816` → after: `L2674-L2678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2674-L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2674-L2678) · [Before (L6812-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6812-L6816)

```diff
-     var qU = yU(43483),
-       RU = yU(43272),
-       DU = yU(43290),
-       VU = yU(40003),
-       kU = yU(43497);
+     var tU = FU(40401);
+     const aU = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / ( … [truncated]
+       gU = [() => 1, UU => UU.y, UU => UU.z, UU => UU.x, UU => UU.x * UU.y, UU => UU.y * UU.z, UU => 3 * UU.z * UU.z - 1, UU => UU.x * UU.z, UU => UU.x * UU.x - UU.y * UU.y],
+       pU = (UU, uU) => aU[UU] * gU[UU](uU),
+       nU = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6819-L6826` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2681) · [Before (L6819-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6819-L6826)

```diff
-         this._count = 0, this._data = {}
-       }
-       Av(UU) {
-         this.clear(), UU.forEach(((UU, oU) => this.add(UU, oU)))
-       }
-       get(UU) {
-         const oU = this._data[UU];
-         if (void 0 !== oU) return oU
+         this.preScaled = !1, this.l00 = tU.p.Zero(), this.l1_1 = tU.p.Zero(), this.l10 = tU.p.Zero(), this.l11 = tU.p.Zero(), this.l2_2 = tU.p.Zero(), this.l2_1 = tU.p.Zero(), this.l20 = tU.p.Zero(), this.l21 = tU.p.Zero(), this.l22 = tU.p.Zero()
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6828-L6830` → after: `L2683-L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2683-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2683-L2687) · [Before (L6828-L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6828-L6830)

```diff
-       getOrAddWithFactory(UU, oU) {
-         let yU = this.get(UU);
-         return void 0 !== yU || (yU = oU(UU), yU && this.add(UU, yU)), yU
+       addLight(UU, uU, FU) {
+         tU.m.tL[0].set(uU.r, uU.g, uU.b);
+         const aU = tU.m.tL[0],
+           gU = tU.m.tL[1];
+         aU.scaleToRef(FU, gU), gU.scaleToRef(pU(0, UU), tU.m.tL[2]), this.l00.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(1, UU), tU.m.tL[2]), this.l1_1.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(2, UU), tU.m.tL[2]), this.l10.addInPlace(tU.m.tL[2]), gU.scaleToRef(pU(3, UU), tU.m.tL[2] … [truncated]
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6832-L6834` → after: `L2689-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2689-L2690) · [Before (L6832-L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6832-L6834)

```diff
-       getOrAdd(UU, oU) {
-         const yU = this.get(UU);
-         return void 0 !== yU ? yU : (this.add(UU, oU), oU)
+       scaleInPlace(UU) {
+         this.l00.scaleInPlace(UU), this.l1_1.scaleInPlace(UU), this.l10.scaleInPlace(UU), this.l11.scaleInPlace(UU), this.l2_2.scaleInPlace(UU), this.l2_1.scaleInPlace(UU), this.l20.scaleInPlace(UU), this.l21.scaleInPlace(UU), this.l22.scaleInPlace(UU)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6836-L6837` → after: `L2692-L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2692-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2692-L2693) · [Before (L6836-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6836-L6837)

```diff
-       contains(UU) {
-         return void 0 !== this._data[UU]
+       convertIncidentRadianceToIrradiance() {
+         this.l00.scaleInPlace(nU[0]), this.l1_1.scaleInPlace(nU[1]), this.l10.scaleInPlace(nU[2]), this.l11.scaleInPlace(nU[3]), this.l2_2.scaleInPlace(nU[4]), this.l2_1.scaleInPlace(nU[5]), this.l20.scaleInPlace(nU[6]), this.l21.scaleInPlace(nU[7]), this.l22.scaleInPlace(nU[8])
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6839-L6840` → after: `L2695-L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2695-L2696) · [Before (L6839-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6839-L6840)

```diff
-       add(UU, oU) {
-         return void 0 === this._data[UU] && (this._data[UU] = oU, ++this._count, !0)
+       convertIrradianceToLambertianRadiance() {
+         this.scaleInPlace(1 / Math.PI)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6842-L6843` → after: `L2698-L2699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2698-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2698-L2699) · [Before (L6842-L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6842-L6843)

```diff
-       set(UU, oU) {
-         return void 0 !== this._data[UU] && (this._data[UU] = oU, !0)
+       preScaleForRendering() {
+         this.preScaled = !0, this.l00.scaleInPlace(aU[0]), this.l1_1.scaleInPlace(aU[1]), this.l10.scaleInPlace(aU[2]), this.l11.scaleInPlace(aU[3]), this.l2_2.scaleInPlace(aU[4]), this.l2_1.scaleInPlace(aU[5]), this.l20.scaleInPlace(aU[6]), this.l21.scaleInPlace(aU[7]), this.l22 … [truncated]
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6845-L6847` → after: `L2701-L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2701-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2701-L2702) · [Before (L6845-L6847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6845-L6847)

```diff
-       getAndRemove(UU) {
-         const oU = this.get(UU);
-         return void 0 !== oU ? (delete this._data[UU], --this._count, oU) : null
+       updateFromArray(UU) {
+         return tU.p.FromArrayToRef(UU[0], 0, this.l00), tU.p.FromArrayToRef(UU[1], 0, this.l1_1), tU.p.FromArrayToRef(UU[2], 0, this.l10), tU.p.FromArrayToRef(UU[3], 0, this.l11), tU.p.FromArrayToRef(UU[4], 0, this.l2_2), tU.p.FromArrayToRef(UU[5], 0, this.l2_1), tU.p.FromArrayTo … [truncated]
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6849-L6850` → after: `L2704-L2705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2704-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2704-L2705) · [Before (L6849-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6849-L6850)

```diff
-       remove(UU) {
-         return !!this.contains(UU) && (delete this._data[UU], --this._count, !0)
+       updateFromFloatsArray(UU) {
+         return tU.p.FromFloatsToRef(UU[0], UU[1], UU[2], this.l00), tU.p.FromFloatsToRef(UU[3], UU[4], UU[5], this.l1_1), tU.p.FromFloatsToRef(UU[6], UU[7], UU[8], this.l10), tU.p.FromFloatsToRef(UU[9], UU[10], UU[11], this.l11), tU.p.FromFloatsToRef(UU[12], UU[13], UU[14], this. … [truncated]
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6852-L6853` → after: `L2707-L2708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2707-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2707-L2708) · [Before (L6852-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6852-L6853)

```diff
-       clear() {
-         this._data = {}, this._count = 0
+       static FromArray(UU) {
+         return (new NU).updateFromArray(UU)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6855-L6868` → after: `L2710-L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2710-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2710-L2712) · [Before (L6855-L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6855-L6868)

```diff
-       get count() {
-         return this._count
-       }
-       forEach(UU) {
-         for (const oU in this._data) {
-           UU(oU, this._data[oU])
-         }
-       }
-       first(UU) {
-         for (const oU in this._data) {
-           const yU = UU(oU, this._data[oU]);
-           if (yU) return yU
-         }
-         return null
+       static FromPolynomial(UU) {
+         const uU = new NU;
+         return uU.l00 = UU.xx.scale(.376127).add(UU.yy.scale(.376127)).add(UU.zz.scale(.376126)), uU.l1_1 = UU.y.scale(.977204), uU.l10 = UU.z.scale(.977204), uU.l11 = UU.x.scale(.977204), uU.l2_2 = UU.xy.scale(1.16538), uU.l2_1 = UU.yz.scale(1.16538), uU.l20 = UU.zz.scale(1.3456 … [truncated]
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6877-L6885` → after: `L2716-L2717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2716-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2716-L2717) · [Before (L6877-L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6877-L6885)

```diff
-       constructor(UU, oU, yU, qU, RU, DU) {
-         this.source = UU, this.pointerX = oU, this.pointerY = yU, this.meshUnderPointer = qU, this.sourceEvent = RU, this.additionalData = DU
-       }
-       static CreateNew(UU, oU, yU) {
-         const qU = UU.iW();
-         return new pU(UU, qU.pointerX, qU.pointerY, qU.meshUnderPointer || UU, oU, yU)
-       }
-       static CreateNewFromSprite(UU, oU, yU, qU) {
-         return new pU(UU, oU.pointerX, oU.pointerY, oU.meshUnderPointer, yU, qU)
+       constructor() {
+         this.x = tU.p.Zero(), this.y = tU.p.Zero(), this.z = tU.p.Zero(), this.xx = tU.p.Zero(), this.yy = tU.p.Zero(), this.zz = tU.p.Zero(), this.xy = tU.p.Zero(), this.yz = tU.p.Zero(), this.zx = tU.p.Zero()
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6887-L6888` → after: `L2719-L2720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2719-L2720) · [Before (L6887-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6887-L6888)

```diff
-       static CreateNewFromScene(UU, oU) {
-         return new pU(null, UU.pointerX, UU.pointerY, UU.meshUnderPointer, oU)
+       get preScaledHarmonics() {
+         return this._harmonics || (this._harmonics = NU.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6890-L6891` → after: `L2722-L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2722-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2722-L2725) · [Before (L6890-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6890-L6891)

```diff
-       static CreateNewFromPrimitive(UU, oU, yU, qU) {
-         return new pU(UU, oU.x, oU.y, null, yU, qU)
+       addAmbient(UU) {
+         tU.m.tL[0].lFU(UU.r, UU.g, UU.b);
+         const uU = tU.m.tL[0];
+         this.xx.addInPlace(uU), this.yy.addInPlace(uU), this.zz.addInPlace(uU)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6893-L6904` → after: `L2727-L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2727-L2728) · [Before (L6893-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6893-L6904)

```diff
-     }
-     var mU = yU(43527),
-       CU = yU(43534),
-       wU = yU(43543),
-       KU = yU(43553),
-       FU = yU(43250),
-       eU = yU(39996),
-       lU = yU(43262),
-       sU = yU(43555);
-     class rU {
-       constructor() {
-         this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
+       scaleInPlace(UU) {
+         this.x.scaleInPlace(UU), this.y.scaleInPlace(UU), this.z.scaleInPlace(UU), this.xx.scaleInPlace(UU), this.yy.scaleInPlace(UU), this.zz.scaleInPlace(UU), this.yz.scaleInPlace(UU), this.zx.scaleInPlace(UU), this.xy.scaleInPlace(UU)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6906-L6909` → after: `L2730-L2731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2730-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2730-L2731) · [Before (L6906-L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6906-L6909)

```diff
-       static get HasTriggers() {
-         for (const UU in rU.Triggers)
-           if (Object.prototype.hasOwnProperty.call(rU.Triggers, UU)) return !0;
-         return !1
+       updateFromHarmonics(UU) {
+         return this._harmonics = UU, this.x.XM(UU.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.XM(UU.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.XM(UU.l10), this.z.scaleInPlace(1.02333), this.xx.XM(UU.l00), tU.m.tL[0].XM(UU.l20).scaleInPlace(.24770 … [truncated]
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6911-L6916` → after: `L2733-L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2733-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2733-L2734) · [Before (L6911-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6911-L6916)

```diff
-       static get HasPickTriggers() {
-         for (const UU in rU.Triggers)
-           if (Object.prototype.hasOwnProperty.call(rU.Triggers, UU)) {
-             const oU = parseInt(UU);
-             if (oU >= 1 && oU <= 7) return !0
-           } return !1
+       static FromHarmonics(UU) {
+         return (new dU).updateFromHarmonics(UU)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6918-L6922` → after: `L2736-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2736-L2738) · [Before (L6918-L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6918-L6922)

```diff
-       static HasSpecificTrigger(UU) {
-         for (const oU in rU.Triggers)
-           if (Object.prototype.hasOwnProperty.call(rU.Triggers, oU)) {
-             if (parseInt(oU) === UU) return !0
-           } return !1
+       static FromArray(UU) {
+         const uU = new dU;
+         return tU.p.FromArrayToRef(UU[0], 0, uU.x), tU.p.FromArrayToRef(UU[1], 0, uU.y), tU.p.FromArrayToRef(UU[2], 0, uU.z), tU.p.FromArrayToRef(UU[3], 0, uU.xx), tU.p.FromArrayToRef(UU[4], 0, uU.yy), tU.p.FromArrayToRef(UU[5], 0, uU.zz), tU.p.FromArrayToRef(UU[6], 0, uU.yz), tU … [truncated]
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6925-L6948` → after: `L2741-L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2741-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2741-L2755) · [Before (L6925-L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6925-L6948)

```diff
-     rU.Triggers = {};
-     var aU, OU, JU, GU, YU, QU, AU, HU = yU(43562);
-     ! function(UU) {
-       UU[UU.Generic = 0] = "Generic", UU[UU.Keyboard = 1] = "Keyboard", UU[UU.Mouse = 2] = "Mouse", UU[UU.Touch = 3] = "Touch", UU[UU.DualShock = 4] = "DualShock", UU[UU.Xbox = 5] = "Xbox", UU[UU.Switch = 6] = "Switch", UU[UU.DualSense = 7] = "DualSense"
-     }(aU || (aU = {})),
-     function(UU) {
-       UU[UU.Horizontal = 0] = "Horizontal", UU[UU.Vertical = 1] = "Vertical", UU[UU.LeftClick = 2] = "LeftClick", UU[UU.MiddleClick = 3] = "MiddleClick", UU[UU.RightClick = 4] = "RightClick", UU[UU.BrowserBack = 5] = "BrowserBack", UU[UU.BrowserForward = 6] = "BrowserForward", UU … [truncated]
-     }(OU || (OU = {})),
-     function(UU) {
-       UU[UU.Horizontal = 0] = "Horizontal", UU[UU.Vertical = 1] = "Vertical", UU[UU.LeftClick = 2] = "LeftClick", UU[UU.MiddleClick = 3] = "MiddleClick", UU[UU.RightClick = 4] = "RightClick", UU[UU.BrowserBack = 5] = "BrowserBack", UU[UU.BrowserForward = 6] = "BrowserForward", UU … [truncated]
-     }(JU || (JU = {})),
-     function(UU) {
-       UU[UU.Cross = 0] = "Cross", UU[UU.Circle = 1] = "Circle", UU[UU.Square = 2] = "Square", UU[UU.Triangle = 3] = "Triangle", UU[UU.L1 = 4] = "L1", UU[UU.R1 = 5] = "R1", UU[UU.L2 = 6] = "L2", UU[UU.R2 = 7] = "R2", UU[UU.Share = 8] = "Share", UU[UU.Options = 9] = "Options", UU[U … [truncated]
-     }(GU || (GU = {})),
-     function(UU) {
-       UU[UU.Cross = 0] = "Cross", UU[UU.Circle = 1] = "Circle", UU[UU.Square = 2] = "Square", UU[UU.Triangle = 3] = "Triangle", UU[UU.L1 = 4] = "L1", UU[UU.R1 = 5] = "R1", UU[UU.L2 = 6] = "L2", UU[UU.R2 = 7] = "R2", UU[UU.Create = 8] = "Create", UU[UU.Options = 9] = "Options", UU … [truncated]
- ... (8 more removed lines; see GitHub link above)
+   },
+   44211: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => SU,
+       g: () => jU
+     });
+     var tU = FU(43768),
+       aU = FU(40427),
+       gU = FU(40401),
+       pU = FU(43903),
+       nU = FU(44188),
+       NU = FU(44219),
+       dU = FU(43899),
+       AU = FU(44078),
+       oU = FU(43897);
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6950-L7004` → after: `L2757-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2757-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2757-L2805) · [Before (L6950-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6950-L7004)

```diff
-       static CreateDeviceEvent(UU, oU, yU, qU, RU, DU, VU) {
-         switch (UU) {
-           case aU.Keyboard:
-             return this._CreateKeyboardEvent(yU, qU, RU, DU);
-           case aU.Mouse:
-             if (yU === OU.MouseWheelX || yU === OU.MouseWheelY || yU === OU.MouseWheelZ) return this._CreateWheelEvent(UU, oU, yU, qU, RU, DU);
-           case aU.Touch:
-             return this._CreatePointerEvent(UU, oU, yU, qU, RU, DU, VU);
-           default:
-             throw `Unable to generate event for device ${aU[UU]}`
-         }
-       }
-       static _CreatePointerEvent(UU, oU, yU, qU, RU, DU, VU) {
-         const kU = this._CreateMouseEvent(UU, oU, yU, qU, RU, DU);
-         UU === aU.Mouse ? (kU.deviceType = aU.Mouse, kU.pointerId = 1, kU.pointerType = "mouse") : (kU.deviceType = aU.Touch, kU.pointerId = VU ?? oU, kU.pointerType = "touch");
-         let MU = 0;
- ... (39 more removed lines; see GitHub link above)
+       constructor() {
+         this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new gU.p(0, 0, 0), this._diffPositionForCollisions = new gU.p(0, 0, 0), this._collisionResponse = !0
+       }
+     }
+     var KU, xU, LU, eU = FU(43658),
+       bU = FU(43832),
+       qU = FU(44086),
+       CU = FU(40516),
+       vU = FU(40409),
+       iU = FU(43986),
+       sU = FU(42047),
+       GU = FU(43775),
+       PU = FU(43673),
+       hU = FU(40440);
+ 
+     function EU(UU, uU) {
+ ... (33 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7008-L7028` → after: `L2810-L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2810-L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2810-L2816) · [Before (L7008-L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7008-L7028)

```diff
-       constructor(UU, oU, yU) {
-         this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(UU, oU, ((UU, oU, qU, RU) => {
-           const DU = xU.CreateDeviceEvent(UU, oU, qU, RU, this);
-           yU(UU, oU, DU)
-         })) : this._createDummyNativeInput()
-       }
-       pollInput(UU, oU, yU) {
-         return this._nativeInput.pollInput(UU, oU, yU)
-       }
-       isDeviceAvailable(UU) {
-         return UU === aU.Mouse || UU === aU.Touch
-       }
-       dispose() {
-         this._nativeInput.dispose()
-       }
-       _createDummyNativeInput() {
- ... (5 more removed lines; see GitHub link above)
+       constructor() {
+         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = gU.p.Zero(), this.subDiv = {
+           max: 1,
+           X: 1,
+           Y: 1,
+           Z: 1
+         }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7033-L7050` → after: `L2820-L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2820-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2820-L2821) · [Before (L7033-L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7033-L7050)

```diff
-       constructor(UU, oU, yU, RU) {
-         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = qU.m.IsSafari(), this._usingMacOs = (0, FU.e)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = UU => {}, this._keyboardUpEvent = UU => {}, this._k … [truncated]
-           this._enableEvents()
-         })
-       }
-       pollInput(UU, oU, yU) {
-         const RU = this._inputs[UU][oU];
-         if (!RU) throw `Unable to find device ${aU[UU]}`;
-         UU >= aU.DualShock && UU <= aU.DualSense && this._updateDevice(UU, oU, yU);
-         const DU = RU[yU];
-         if (void 0 === DU) throw `Unable to find input ${yU} for device ${aU[UU]} in slot ${oU}`;
-         return yU === OU.Move && qU.m.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), DU
-       }
-       isDeviceAvailable(UU) {
-         return void 0 !== this._inputs[UU]
-       }
- ... (2 more removed lines; see GitHub link above)
+       constructor() {
+         this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new zU, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, th … [truncated]
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7052-L7061` → after: `L2823-L3125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2823-L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L2823-L3125) · [Before (L7052-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7052-L7061)

```diff
-       _enableEvents() {
-         const UU = this?._engine.getInputElement();
-         if (UU && (!this._eventsAttached || this._elementToAttachTo !== UU)) {
-           if (this._disableEvents(), this._inputs)
-             for (const UU of this._inputs)
-               if (UU)
-                 for (const oU in UU) {
-                   const yU = UU[+oU];
-                   if (yU)
-                     for (let UU = 0; UU < yU.length; UU++) yU[UU] = 0
+     }
+     let SU = (() => {
+         var UU;
+         let uU, WU = NU.e,
+           KU = [];
+         return UU = class extends WU {
+           static get BILLBOARDMODE_NONE() {
+             return NU.e.BILLBOARDMODE_NONE
+           }
+           static get BILLBOARDMODE_X() {
+             return NU.e.BILLBOARDMODE_X
+           }
+           static get BILLBOARDMODE_Y() {
+             return NU.e.BILLBOARDMODE_Y
+           }
+           static get BILLBOARDMODE_Z() {
+ ... (287 more added lines; see GitHub link above)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7105-L7114` → after: `L3128-L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3128-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3128-L3337) · [Before (L7105-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7105-L7114)

```diff
-         }, this._keyboardUpEvent = UU => {
-           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(aU.Keyboard, 0, 255));
-           const oU = this._inputs[aU.Keyboard][0];
-           if (oU) {
-             oU[UU.keyCode] = 0;
-             const yU = UU;
-             if (yU.inputIndex = UU.keyCode, this._usingMacOs && "Meta" === UU.key && this._metaKeys.length > 0) {
-               for (const UU of this._metaKeys) {
-                 const yU = xU.CreateDeviceEvent(aU.Keyboard, 0, UU, 0, this, this._elementToAttachTo);
-                 oU[UU] = 0, this._onInputChanged(aU.Keyboard, 0, yU)
+           _markSubMeshesAsLightDirty() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             this._markSubMeshesAsDirty((uU => uU.markAsLightDirty(UU)))
+           }
+           _markSubMeshesAsAttributesDirty() {
+             this._markSubMeshesAsDirty((UU => UU.markAsAttributesDirty()))
+           }
+           _markSubMeshesAsMiscDirty() {
+             this._markSubMeshesAsDirty((UU => UU.markAsMiscDirty()))
+           }
+           SaU(UU) {
+             return this._currentRenderId = Number.MAX_VALUE, super.SaU(UU), this._isDirty = !0, this
+           }
+           resetDrawCache(UU) {
+             let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             if (this.LJ)
+ ... (194 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7118` → after: `L3340-L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3340-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3340-L3379) · [Before (L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7118)

```diff
-             this._onInputChanged(aU.Keyboard, 0, yU)
+             if (!1 !== uU.updatePositionsArray && tU === pU.n.PositionKind) {
+               const UU = this._internalAbstractMeshDataInfo._positions || [],
+                 uU = UU.length;
+               if (UU.length = FU.length / 3, uU < UU.length)
+                 for (let FU = uU; FU < UU.length; FU++) UU[FU] = new gU.p;
+               for (let tU = 0, aU = 0; tU < UU.length; tU++, aU += 3) UU[tU].lFU(FU[aU], FU[aU + 1], FU[aU + 2]);
+               this._internalAbstractMeshDataInfo._positions = UU
+             }
+             return FU
+           }
+           getNormalsData() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+               uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             return this._getData({
+               applySkeleton: UU,
+               applyMorph: uU,
+ ... (24 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7120-L7205` → after: `L3381-L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3381-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3381-L3470) · [Before (L7120-L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7120-L7205)

```diff
-         }, this._keyboardBlurEvent = () => {
-           if (this._keyboardActive) {
-             const UU = this._inputs[aU.Keyboard][0];
-             for (let oU = 0; oU < UU.length; oU++)
-               if (0 !== UU[oU]) {
-                 UU[oU] = 0;
-                 const yU = xU.CreateDeviceEvent(aU.Keyboard, 0, oU, 0, this, this._elementToAttachTo);
-                 this._onInputChanged(aU.Keyboard, 0, yU)
-               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
-           }
-         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
-       }
-       _handlePointerActions() {
-         this._maxTouchPoints = (0, FU.e)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
-         for (let qU = 0; qU < this._maxTouchPoints; qU++) this._activeTouchIds[qU] = -1;
-         this._pointerMoveEvent = UU => {
- ... (70 more removed lines; see GitHub link above)
+           _afterComputeWorldMatrix() {
+             this.gL || (this._boundingInfoIsDirty = !0)
+           }
+           isInFrustum(UU) {
+             return this.nD().isInFrustum(UU, this.cullingStrategy)
+           }
+           isCompletelyInFrustum(UU) {
+             return this.nD().isCompletelyInFrustum(UU)
+           }
+           JdU(UU) {
+             let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+               FU = arguments.length > 2 ? arguments[2] : void 0;
+             const tU = this.nD(),
+               aU = UU.nD();
+             if (tU.intersects(aU, uU)) return !0;
+             if (FU)
+ ... (74 more added lines; see GitHub link above)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7218-L7229` → after: `L3473-L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3473-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3473-L3518) · [Before (L7218-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7218-L7229)

```diff
-           });
-           this._elementToAttachTo.addEventListener("test", oU, yU), this._elementToAttachTo.removeEventListener("test", oU, yU)
-         } catch (yU) {}
-         this._pointerBlurEvent = () => {
-           if (this.isDeviceAvailable(aU.Mouse)) {
-             const UU = this._inputs[aU.Mouse][0];
-             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
-             for (let oU = OU.LeftClick; oU <= OU.BrowserForward; oU++)
-               if (1 === UU[oU]) {
-                 UU[oU] = 0;
-                 const yU = xU.CreateDeviceEvent(aU.Mouse, 0, oU, 0, this, this._elementToAttachTo);
-                 this._onInputChanged(aU.Mouse, 0, yU)
+             if (!LU) return nU.hit = !0, nU.pickedMesh = this, nU.distance = gU.p.Distance(UU.origin, oU.KdU.center), nU.subMeshId = -1, nU;
+             for (let gU = 0; gU < xU; gU++) {
+               const tU = KU.data[gU];
+               if (xU > 1 && !pU && !tU.canIntersects(UU)) continue;
+               const aU = tU.intersects(UU, this._positions, this.WpU(), uU, FU);
+               if (aU && (uU || !WU || aU.distance < WU.distance) && (WU = aU, WU.subMeshId = tU._id, WU._internalSubMeshId = gU, uU)) break
+             }
+             if (WU) {
+               const uU = aU ?? this.getWorldMatrix(),
+                 FU = gU.m.tL[0],
+                 tU = gU.m.tL[1];
+               gU.p.TransformCoordinatesToRef(UU.origin, uU, FU), UU.direction.scaleToRef(WU.distance, tU);
+               const pU = gU.p.TransformNormal(tU, uU).addInPlace(FU);
+               return nU.hit = !0, nU.distance = gU.p.Distance(FU, pU), nU.pickedPoint = pU, nU.pickedMesh = this, nU.bu = WU.bu || 0, nU.bv = WU.bv || 0, nU.subMeshFaceId = WU.faceId, nU.faceId = WU.faceId + KU.data[WU._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
+             }
+             return nU
+ ... (30 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7231-L7239` → after: `L3520-L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3520-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3520-L3578) · [Before (L7231-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7231-L7239)

```diff
-           }
-           if (this.isDeviceAvailable(aU.Touch)) {
-             const UU = this._inputs[aU.Touch];
-             for (let oU = 0; oU < this._activeTouchIds.length; oU++) {
-               const yU = this._activeTouchIds[oU];
-               if (this._elementToAttachTo.hasPointerCapture?.(yU) && this._elementToAttachTo.releasePointerCapture(yU), -1 !== yU && 1 === UU[oU]?.[OU.LeftClick]) {
-                 UU[oU][OU.LeftClick] = 0;
-                 const qU = xU.CreateDeviceEvent(aU.Touch, oU, OU.LeftClick, 0, this, this._elementToAttachTo, yU);
-                 this._onInputChanged(aU.Touch, oU, qU), this._activeTouchIds[oU] = -1, this._onDeviceDisconnected(aU.Touch, oU)
+             }
+             this.releaseSubMeshes(tU._isDisposing);
+             const gU = tU.uL();
+             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, gU.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), gU.wipeCaches(), tU.VY(this), this._parentContainer) {
+               const UU = this._parentContainer.meshes.indexOf(this);
+               UU > -1 && this._parentContainer.meshes.splice(UU, 1), this._parentContainer = null
+             }
+             if (FU && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !UU)
+               for (uU = 0; uU < tU.bJ.length; uU++) tU.bJ[uU].emitter === this && (tU.bJ[uU].dispose(), uU--);
+             this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuil … [truncated]
+           }
+           _initFacetData() {
+             const UU = this._internalAbstractMeshDataInfo._facetData;
+             UU.facetNormals || (UU.facetNormals = []), UU.facetPositions || (UU.facetPositions = []), UU.facetPartitioning || (UU.facetPartitioning = new Array), UU.facetNb = this.WpU().length / 3 | 0, UU.partitioningSubdivisions = UU.partitioningSubdivisions ? UU.partitioningSub … [truncated]
+             for (let uU = 0; uU < UU.facetNb; uU++) UU.facetNormals[uU] = gU.p.Zero(), UU.facetPositions[uU] = gU.p.Zero();
+             return UU.facetDataEnabled = !0, this
+ ... (43 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7243-L7250` → after: `L3670-L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3670-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3670-L3674) · [Before (L7243-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7243-L7250)

```diff
-         }, this._pointerWheelEvent = UU => {
-           const oU = aU.Mouse;
-           this._inputs[oU] || (this._inputs[oU] = []), this._inputs[oU][0] || (this._pointerActive = !0, this._registerDevice(oU, 0, zU));
-           const yU = this._inputs[oU][0];
-           if (yU) {
-             yU[OU.MouseWheelX] = UU.deltaX || 0, yU[OU.MouseWheelY] = UU.deltaY || UU.wheelDelta || 0, yU[OU.MouseWheelZ] = UU.deltaZ || 0;
-             const qU = UU;
-             void 0 === UU.pointerId && (UU.pointerId = this._mouseId), 0 !== yU[OU.MouseWheelX] && (qU.inputIndex = OU.MouseWheelX, this._onInputChanged(oU, 0, qU)), 0 !== yU[OU.MouseWheelY] && (qU.inputIndex = OU.MouseWheelY, this._onInputChanged(oU, 0, qU)), 0 !== yU[OU.MouseWh … [truncated]
+           alignWithNormal(UU, uU) {
+             uU || (uU = iU.c.Y);
+             const FU = gU.m.tL[0],
+               tU = gU.m.tL[1];
+             return gU.p.CrossToRef(uU, UU, tU), gU.p.CrossToRef(UU, tU, FU), this.rotationQuaternion ? gU.h.RotationQuaternionFromAxisToRef(FU, UU, tU, this.rotationQuaternion) : gU.p.RotationFromAxisToRef(FU, UU, tU, this.rotation), this
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7252-L7259` → after: `L3676-L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3676-L3677) · [Before (L7252-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7252-L7259)

```diff
-         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = UU => {
-           UU.buttons > 1 && this._pointerCancelEvent(UU)
-         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
-           passive: !1
-         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
-           if (this.isDeviceAvailable(aU.Mouse)) {
-             const UU = this._inputs[aU.Mouse][0];
-             UU[OU.MouseWheelX] = 0, UU[OU.MouseWheelY] = 0, UU[OU.MouseWheelZ] = 0
+           _checkOcclusionQuery() {
+             return !1
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7261-L7270` → after: `L3679-L3683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3679-L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3679-L3683) · [Before (L7261-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7261-L7270)

```diff
-         }))
-       }
-       _handleGamepadActions() {
-         this._gamepadConnectedEvent = UU => {
-           this._addGamePad(UU.gamepad)
-         }, this._gamepadDisconnectedEvent = UU => {
-           if (this._gamepads) {
-             const oU = this._getGamepadDeviceType(UU.gamepad.id),
-               yU = UU.gamepad.index;
-             this._unregisterDevice(oU, yU), delete this._gamepads[yU]
+           disableEdgesRendering() {
+             throw (0, eU.i)("EdgesRenderer")
+           }
+           enableEdgesRendering(UU, uU, FU) {
+             throw (0, eU.i)("EdgesRenderer")
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7272` → after: `L3685-L3736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3685-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3685-L3736) · [Before (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7272)

```diff
-         }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
+           getConnectedParticleSystems() {
+             return this._scene.bJ.filter((UU => UU.emitter === this))
+           }
+         }, (() => {
+           const FU = "function" === typeof Symbol && Symbol.metadata ? Object.create(WU[Symbol.metadata] ?? null) : void 0;
+           uU = [GU.i.filter((function() {
+             return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && ! … [truncated]
+           }))], (0, tU.j)(UU, null, uU, {
+             kind: "method",
+             name: "_ApplySkeleton",
+             static: !0,
+             private: !1,
+             access: {
+               has: UU => "_ApplySkeleton" in UU,
+               get: UU => UU._ApplySkeleton
+             },
+ ... (36 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7274-L7279` → after: `L3738-L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3738-L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3738-L3739) · [Before (L7274-L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7274-L7279)

```diff
-       _updateDevice(UU, oU, yU) {
-         const qU = navigator.getGamepads()[oU];
-         if (qU && UU === this._gamepads[oU]) {
-           const RU = this._inputs[UU][oU];
-           yU >= qU.buttons.length ? RU[yU] = qU.axes[yU - qU.buttons.length].valueOf() : RU[yU] = qU.buttons[yU].value
-         }
+       set boundingBias(UU) {
+         this._boundingBias ? this._boundingBias.XM(UU) : this._boundingBias = UU.clone(), this._updateBoundingInfo(!0, null)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7281-L7282` → after: `L3741-L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3741-L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3741-L3743) · [Before (L7281-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7281-L7282)

```diff
-       _getGamepadDeviceType(UU) {
-         return -1 !== UU.indexOf("054c") ? -1 !== UU.indexOf("0ce6") ? aU.DualSense : aU.DualShock : -1 !== UU.indexOf("Xbox One") || -1 !== UU.search("Xbox 360") || -1 !== UU.search("xinput") || -1 !== UU.indexOf("045e") && -1 === UU.indexOf("Surface Dock") ? aU.Xbox : -1 !== UU … [truncated]
+       static CreateGeometryForMesh(UU) {
+         const uU = new bU(bU.RandomId(), UU.vY());
+         return uU.applyToMesh(UU), uU
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7284-L7286` → after: `L3745-L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3745-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3745-L3746) · [Before (L7284-L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7284-L7286)

```diff
-       _getPointerType(UU) {
-         let oU = aU.Mouse;
-         return ("touch" === UU.pointerType || "pen" === UU.pointerType || UU.touches) && (oU = aU.Touch), oU
+       get meshes() {
+         return this._meshes
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7288-L7292` → after: `L3748-L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3748-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3748-L3755) · [Before (L7288-L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7288-L7292)

```diff
-     }
-     class tU {
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.deviceType = oU, this.deviceSlot = yU, this.onInputChangedObservable = new VU.e, this._deviceInputSystem = UU
+       constructor(UU, uU, FU) {
+         let aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+         this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
+           minimum: new tU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+           maximum: new tU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
+         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = uU || xU.e.LastCreatedScene, this._scene && (this.id = UU, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7294-L7295` → after: `L3757-L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3757-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3757-L3758) · [Before (L7294-L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7294-L7295)

```diff
-       getInput(UU) {
-         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, UU)
+       get extend() {
+         return this._extend
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7297-L7330` → after: `L3760-L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3760-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3760-L3761) · [Before (L7297-L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7297-L7330)

```diff
-     }
-     class gU {
-       constructor(UU) {
-         this._registeredManagers = new Array, this._refCount = 0, this.registerManager = UU => {
-           for (let oU = 0; oU < this._devices.length; oU++) {
-             const yU = this._devices[oU];
-             for (const qU in yU) {
-               const yU = +qU;
-               UU._addDevice(new tU(this._deviceInputSystem, oU, yU))
-             }
-           }
-           this._registeredManagers.push(UU)
-         }, this.unregisterManager = UU => {
-           const oU = this._registeredManagers.indexOf(UU);
-           oU > -1 && this._registeredManagers.splice(oU, 1)
-         };
- ... (18 more removed lines; see GitHub link above)
+       vY() {
+         return this._scene
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7332-L7333` → after: `L3763-L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3763-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3763-L3764) · [Before (L7332-L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7332-L7333)

```diff
-       dispose() {
-         this._deviceInputSystem.dispose()
+       uL() {
+         return this._engine
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7335-L7342` → after: `L3766-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3766-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3766-L3767) · [Before (L7335-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7335-L7342)

```diff
-     }
-     class LU {
-       getDeviceSource(UU, oU) {
-         if (void 0 === oU) {
-           if (void 0 === this._firstDevice[UU]) return null;
-           oU = this._firstDevice[UU]
-         }
-         return this._devices[UU] && void 0 !== this._devices[UU][oU] ? this._devices[UU][oU] : null
+       isReady() {
+         return 1 === this.delayLoadState || 0 === this.delayLoadState
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7344-L7345` → after: `L3769-L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3769-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3769-L3772) · [Before (L7344-L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7344-L7345)

```diff
-       getDeviceSources(UU) {
-         return this._devices[UU] ? this._devices[UU].filter((UU => !!UU)) : []
+       get doNotSerialize() {
+         for (let UU = 0; UU < this._meshes.length; UU++)
+           if (!this._meshes[UU].doNotSerialize) return !1;
+         return !0
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7347-L7354` → after: `L3774-L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3774-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3774-L3779) · [Before (L7347-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7347-L7354)

```diff
-       constructor(UU) {
-         const oU = Object.keys(aU).length / 2;
-         this._devices = new Array(oU), this._firstDevice = new Array(oU), this._engine = UU, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new gU(UU)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new VU.e((UU => {
-           for (const oU of this._devices)
-             if (oU)
-               for (const yU of oU) yU && this.onDeviceConnectedObservable.notifyObserver(UU, yU)
-         })), this.onDeviceDisconnectedObservable = new VU.e, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = UU.fW.add((() => {
-           this.dispose()
+       _rebuild() {
+         this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
+         const UU = new Set;
+         for (const uU in this._vertexBuffers) UU.add(this._vertexBuffers[uU].getWrapperBuffer());
+         UU.forEach((UU => {
+           UU._rebuild()
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7357-L7365` → after: `L3782-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3782-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3782-L3783) · [Before (L7357-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7357-L7365)

```diff
-       dispose() {
-         this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager. … [truncated]
-       }
-       _addDevice(UU) {
-         this._devices[UU.deviceType] || (this._devices[UU.deviceType] = []), this._devices[UU.deviceType][UU.deviceSlot] || (this._devices[UU.deviceType][UU.deviceSlot] = UU, this._updateFirstDevices(UU.deviceType)), this.onDeviceConnectedObservable.notifyObservers(UU)
-       }
-       _removeDevice(UU, oU) {
-         const yU = this._devices[UU]?.[oU];
-         this.onDeviceDisconnectedObservable.notifyObservers(yU), this._devices[UU]?.[oU] && delete this._devices[UU][oU], this._updateFirstDevices(UU)
+       setAllVerticesData(UU, uU) {
+         UU.applyToGeometry(this, uU), this._notifyUpdate()
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7367-L7389` → after: `L3785-L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3785-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3785-L3813) · [Before (L7367-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7367-L7389)

```diff
-       _onInputChanged(UU, oU, yU) {
-         this._devices[UU]?.[oU]?.onInputChangedObservable.notifyObservers(yU)
-       }
-       _updateFirstDevices(UU) {
-         switch (UU) {
-           case aU.Keyboard:
-           case aU.Mouse:
-             this._firstDevice[UU] = 0;
-             break;
-           case aU.Touch:
-           case aU.DualSense:
-           case aU.DualShock:
-           case aU.Xbox:
-           case aU.Switch:
-           case aU.Generic: {
-             delete this._firstDevice[UU];
- ... (7 more removed lines; see GitHub link above)
+       setVerticesData(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           tU = arguments.length > 3 ? arguments[3] : void 0;
+         FU && Array.isArray(uU) && (uU = new Float32Array(uU));
+         const aU = new pU.n(this._engine, uU, UU, {
+           updatable: FU,
+           postponeInternalCreation: 0 === this._meshes.length,
+           stride: tU,
+           label: "Geometry_" + this.id + "_" + UU
+         });
+         this.setVerticesBuffer(aU)
+       }
+       removeVerticesData(UU) {
+         this._vertexBuffers[UU] && (this._vertexBuffers[UU].dispose(), delete this._vertexBuffers[UU]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
+       }
+       setVerticesBuffer(UU) {
+ ... (13 more added lines; see GitHub link above)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7393-L7418` → after: `L3818-L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3818-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3818-L3821) · [Before (L7393-L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7393-L7418)

```diff
-     }
-     var IU = yU(43567);
-     class BU {
-       constructor() {
-         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
-       }
-       get singleClick() {
-         return this._singleClick
-       }
-       get aZ() {
-         return this._doubleClick
-       }
-       get hasSwiped() {
-         return this._hasSwiped
-       }
-       get ignore() {
- ... (10 more removed lines; see GitHub link above)
+       updateVerticesDataDirectly(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const aU = this.getVertexBuffer(UU);
+         aU && (aU.updateDirectly(uU, FU, tU), this._notifyUpdate(UU))
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7420-L7421` → after: `L3823-L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3823-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3823-L3826) · [Before (L7420-L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7420-L7421)

```diff
-       set ignore(UU) {
-         this._ignore = UU
+       updateVerticesData(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const tU = this.getVertexBuffer(UU);
+         tU && (tU.update(uU), UU === pU.n.PositionKind && this._updateBoundingInfo(FU, uU), this._notifyUpdate(UU))
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7423-L7426` → after: `L3828-L3836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3828-L3836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3828-L3836) · [Before (L7423-L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7423-L7426)

```diff
-     }
-     class jU {
-       constructor(UU) {
-         this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1 … [truncated]
+       _updateBoundingInfo(UU, uU) {
+         if (UU && this._updateExtend(uU), this._resetPointsArrayCache(), UU) {
+           const UU = this._meshes;
+           for (const uU of UU) {
+             uU.hasBoundingInfo ? uU.nD().reConstruct(this._extend.minimum, this._extend.maximum) : uU.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
+             const UU = uU.LJ;
+             for (const uU of UU) uU.refreshBoundingInfo()
+           }
+         }
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7428-L7429` → after: `L3838-L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3838-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3838-L3846) · [Before (L7428-L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7428-L7429)

```diff
-       get meshUnderPointer() {
-         return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
+       _bind(UU, uU, FU, tU) {
+         if (!UU) return;
+         void 0 === uU && (uU = this._indexBuffer);
+         const aU = this.getVertexBuffers();
+         if (!aU) return;
+         if (uU != this._indexBuffer || !this._vertexArrayObjects && !tU) return void this._engine.bindBuffers(aU, uU, UU, FU);
+         const gU = tU || this._vertexArrayObjects,
+           pU = this._engine;
+         gU[UU.key] || (gU[UU.key] = pU.recordVertexArrayObject(aU, uU, UU, FU)), pU.bindVertexArrayObject(gU[UU.key], uU)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7431-L7432` → after: `L3848-L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3848-L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3848-L3849) · [Before (L7431-L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7431-L7432)

```diff
-       getMeshUnderPointerByPointerId(UU) {
-         return this._meshUnderPointerId[UU] || null
+       getTotalVertices() {
+         return this.isReady() ? this._totalVertices : 0
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7434-L7435` → after: `L3851-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3851-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3851-L3853) · [Before (L7434-L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7434-L7435)

```diff
-       get unTranslatedPointer() {
-         return new nU.p(this._unTranslatedPointerX, this._unTranslatedPointerY)
+       getVerticesData(UU, uU, FU) {
+         const tU = this.getVertexBuffer(UU);
+         return tU ? tU.getFloatData(this._totalVertices, FU || uU && 1 !== this._meshes.length) : null
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7437-L7438` → after: `L3855-L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3855-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3855-L3860) · [Before (L7437-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7437-L7438)

```diff
-       get pointerX() {
-         return this._pointerX
+       copyVerticesData(UU, uU) {
+         const FU = this.getVertexBuffer(UU);
+         if (!FU) return;
+         uU[UU] || (uU[UU] = new Float32Array(this._totalVertices * FU.getSize()));
+         const tU = FU.getData();
+         tU && (0, eU.g)(tU, FU.getSize(), FU.type, FU.byteOffset, FU.byteStride, FU.normalized, this._totalVertices, uU[UU])
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7440-L7441` → after: `L3862-L3864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3862-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3862-L3864) · [Before (L7440-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7440-L7441)

```diff
-       set pointerX(UU) {
-         this._pointerX = UU
+       isVertexBufferUpdatable(UU) {
+         const uU = this._vertexBuffers[UU];
+         return !!uU && uU.isUpdatable()
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7443-L7444` → after: `L3866-L3867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3866-L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3866-L3867) · [Before (L7443-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7443-L7444)

```diff
-       get pointerY() {
-         return this._pointerY
+       getVertexBuffer(UU) {
+         return this.isReady() ? this._vertexBuffers[UU] : null
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7446-L7447` → after: `L3869-L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3869-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3869-L3870) · [Before (L7446-L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7446-L7447)

```diff
-       set pointerY(UU) {
-         this._pointerY = UU
+       getVertexBuffers() {
+         return this.isReady() ? this._vertexBuffers : null
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7449-L7451` → after: `L3872-L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3872-L3873) · [Before (L7449-L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7449-L7451)

```diff
-       _updatePointerPosition(UU) {
-         const oU = this._scene.Ep().getInputElementClientRect();
-         oU && (this._pointerX = UU.clientX - oU.left, this._pointerY = UU.clientY - oU.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
+       isVerticesDataPresent(UU) {
+         return this._vertexBuffers ? void 0 !== this._vertexBuffers[UU] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(UU)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7453-L7463` → after: `L3875-L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3875-L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3875-L3876) · [Before (L7453-L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7453-L7463)

```diff
-       _processPointerMove(UU, oU) {
-         const yU = this._scene,
-           qU = yU.Ep(),
-           RU = qU.getInputElement();
-         RU && (RU.tabIndex = qU.canvasTabIndex, yU.doNotHandleCursors || (RU.style.cursor = yU.defaultCursor)), this._setCursorAndPointerOverMesh(UU, oU, yU);
-         for (const kU of yU._pointerMoveStage) {
-           UU = UU || this._pickMove(oU);
-           const yU = !!UU?.pickedMesh;
-           UU = kU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, yU, RU)
-         }
-         const DU = oU.inputIndex >= OU.MouseWheelX && oU.inputIndex <= OU.MouseWheelZ ? sU.b.POINTERWHEEL : sU.b.POINTERMOVE;
+       getVerticesDataKinds() {
+         const UU = [];
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7465` → after: `L3878-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3878-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3878-L3882) · [Before (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7465)

```diff
-         yU.onPointerMove && (UU = UU || this._pickMove(oU), yU.onPointerMove(oU, UU, DU)), UU ? (VU = new sU.g(DU, oU, UU), this._setRayOnPointerInfo(UU, oU)) : (VU = new sU.g(DU, oU, null, this), this._movePointerInfo = VU), yU.onPointerObservable.hasObservers() && yU.onPointerO … [truncated]
+         if (!this._vertexBuffers && this._delayInfo)
+           for (uU in this._delayInfo) UU.push(uU);
+         else
+           for (uU in this._vertexBuffers) UU.push(uU);
+         return UU
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7467-L7469` → after: `L3884-L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3884-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3884-L3897) · [Before (L7467-L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7467-L7469)

```diff
-       _setRayOnPointerInfo(UU, oU) {
-         const yU = this._scene;
-         UU && IU.c._IsPickingAvailable && (UU.ray || (UU.ray = yU.createPickingRay(oU.offsetX, oU.offsetY, nU.e.Identity(), yU.activeCamera)))
+       updateIndices(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this._indexBuffer)
+           if (this._indexBufferIsUpdatable) {
+             const tU = UU.length !== this._indices.length;
+             if (FU || (this._indices = UU.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, UU, uU), tU)
+               for (const UU of this._meshes) UU._createGlobalSubMesh(!0)
+           } else this.setIndices(UU, null, !0)
+       }
+       setIndexBuffer(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = UU, this._totalVertices = uU, this._totalIndices = FU, UU.is32Bits = null === tU ? uU > 65535 : tU;
+         for (const aU of this._meshes) aU._createGlobalSubMesh(!0), aU.synchronizeInstances();
+         this._notifyUpdate()
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7471-L7472` → after: `L3899-L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3899-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3899-L3905) · [Before (L7471-L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7471-L7472)

```diff
-       _addCameraPointerObserver(UU, oU) {
-         return this._cameraObserverCount++, this._scene.onPointerObservable.add(UU, oU)
+       setIndices(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = UU, this._indexBufferIsUpdatable = FU, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, FU, "Geometry_" + this.id + "_Index … [truncated]
+         for (const aU of this._meshes) aU._createGlobalSubMesh(!tU), aU.synchronizeInstances();
+         this._notifyUpdate()
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7474-L7475` → after: `L3907-L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3907-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3907-L3908) · [Before (L7474-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7474-L7475)

```diff
-       _removeCameraPointerObserver(UU) {
-         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(UU)
+       getTotalIndices() {
+         return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7477-L7478` → after: `L3910-L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3910-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3910-L3913) · [Before (L7477-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7477-L7478)

```diff
-       _checkForPicking() {
-         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
+       WpU(UU, uU) {
+         if (!this.isReady()) return null;
+         const FU = this._indices;
+         return uU || UU && 1 !== this._meshes.length ? FU.slice() : FU
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7480-L7483` → after: `L3915-L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3915-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3915-L3916) · [Before (L7480-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7480-L7483)

```diff
-       _checkPrePointerObservable(UU, oU, yU) {
-         const qU = this._scene,
-           RU = new sU.c(yU, oU, this._unTranslatedPointerX, this._unTranslatedPointerY);
-         return UU && (RU.originalPickingInfo = UU, RU.ray = UU.ray, "xr-near" === oU.pointerType && UU.originMesh && (RU.nearInteractionPickingInfo = UU)), qU.onPrePointerObservable.notifyObservers(RU, yU), !!RU.skipOnPointerObservable
+       getIndexBuffer() {
+         return this.isReady() ? this._indexBuffer : null
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7485-L7547` → after: `L3918-L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3918-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3918-L3924) · [Before (L7485-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7485-L7547)

```diff
-       _pickMove(UU) {
-         const oU = this._scene,
-           yU = oU.OP(this._unTranslatedPointerX, this._unTranslatedPointerY, oU.pointerMovePredicate, oU.pointerMoveFastCheck, oU.cameraToUseForPointers, oU.pointerMoveTrianglePredicate);
-         return this._setCursorAndPointerOverMesh(yU, UU, oU), yU
-       }
-       _updateMeshUnderPointer() {
-         const UU = this._scene;
-         if (!UU.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || UU.skipPointerMovePicking || !UU.cameraToUseForPointers && !UU.activeCamera) return;
-         this._ensurePointerMovePredicate();
-         const oU = this._pointerX,
-           yU = this._pointerY,
-           qU = this._unTranslatedPointerX,
-           RU = this._unTranslatedPointerY;
-         for (const DU of this._latestPointerMoveEvents.values()) this._pointerX = DU.pointerX, this._pointerY = DU.pointerY, this._unTranslatedPointerX = DU.unTranslatedPointerX, this._unTranslatedPointerY = DU.unTranslatedPointerY, this._pickMove(DU.event);
-         this._pointerX = oU, this._pointerY = yU, this._unTranslatedPointerX = qU, this._unTranslatedPointerY = RU
-       }
- ... (47 more removed lines; see GitHub link above)
+       _releaseVertexArrayObject() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         UU && this._vertexArrayObjects && this._vertexArrayObjects[UU.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[UU.key]), delete this._vertexArrayObjects[UU.key])
+       }
+       releaseForMesh(UU, uU) {
+         const FU = this._meshes,
+           tU = FU.indexOf(UU); - 1 !== tU && (FU.splice(tU, 1), this._vertexArrayObjects && UU._invalidateInstanceVertexArrayObject(), UU._geometry = null, 0 === FU.length && uU && this.dispose())
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7549-L7550` → after: `L3926-L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3926-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3926-L3931) · [Before (L7549-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7549-L7550)

```diff
-       _isPointerSwiping() {
-         return this._isSwiping
+       applyToMesh(UU) {
+         if (UU._geometry === this) return;
+         const uU = UU._geometry;
+         uU && uU.releaseForMesh(UU), this._vertexArrayObjects && UU._invalidateInstanceVertexArrayObject();
+         const FU = this._meshes;
+         UU._geometry = this, UU._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), FU.push(UU), this.isReady() ? this._applyToMesh(UU) : this._boundingInfo && UU.setBoundingInfo(this._boundingInfo)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7552-L7586` → after: `L3933-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3933-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3933-L3941) · [Before (L7552-L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7552-L7586)

```diff
-       simulatePointerUp(UU, oU, yU) {
-         const qU = new PointerEvent("pointerup", oU);
-         qU.inputIndex = OU.Move;
-         const RU = new BU;
-         yU ? RU.aZ = !0 : RU.singleClick = !0, this._checkPrePointerObservable(UU, qU, sU.b.POINTERUP) || this._processPointerUp(UU, qU, RU)
-       }
-       _processPointerUp(UU, oU, yU) {
-         const qU = this._scene;
-         if (UU?.pickedMesh) {
-           if (this._pickedUpMesh = UU.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (qU.onPointerPick && qU.onPointerPick(oU, UU), yU.singleClick && !yU.ignore && qU.onPointerObservable.observers.length > this._cameraObserverCount)) {
-             const yU = sU.b.POINTERPICK,
-               RU = new sU.g(yU, oU, UU);
-             this._setRayOnPointerInfo(UU, oU), qU.onPointerObservable.notifyObservers(RU, yU)
-           }
-           const RU = UU.pickedMesh._getActionManagerForTrigger();
-           if (RU && !yU.ignore) {
- ... (19 more removed lines; see GitHub link above)
+       _updateExtend() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
+           minimum: this._boundingInfo.minimum.clone(),
+           maximum: this._boundingInfo.maximum.clone()
+         };
+         else {
+           if (!UU && (UU = this.getVerticesData(pU.n.PositionKind), !UU)) return;
+           this._extend = (0, KU.f)(UU, 0, this._totalVertices, this.boundingBias, 3)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7589-L7591` → after: `L3944-L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3944-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3944-L3948) · [Before (L7589-L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7589-L7591)

```diff
-       isPointerCaptured() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._pointerCaptures[UU]
+       _applyToMesh(UU) {
+         for (const uU in this._vertexBuffers) {
+           const FU = this._vertexBuffers[uU];
+           FU._buffer.getBuffer() || FU.create(), uU === pU.n.PositionKind && (this._extend || this._updateExtend(), UU.buildBoundingInfo(this._extend.minimum, this._extend.maximum), UU._createGlobalSubMesh(UU.isUnIndexed), UU._updateBoundingInfo())
+         }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), UU._syncGeometryWithMorphTargetManager(), UU.synchronizeInstances()
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7593-L7603` → after: `L3950-L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3950-L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3950-L3968) · [Before (L7593-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7593-L7603)

```diff
-       attachControl() {
-         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         const RU = this._scene,
-           DU = RU.Ep();
-         qU || (qU = DU.getInputElement()), this._alreadyAttached && this.detachControl(), qU && (this._alreadyAttachedTo = qU), this._deviceSourceManager = new LU(DU), this._initActionManager = UU => {
-           if (!this._meshPickProceed) {
-             const oU = RU.skipPointerUpPicking || 0 === RU._registeredActions && !this._checkForPicking() && !RU.onPointerUp ? null : RU.OP(this._unTranslatedPointerX, this._unTranslatedPointerY, RU.pointerUpPredicate, RU.pointerUpFastCheck, RU.cameraToUseForPointers, RU.pointerU … [truncated]
-             this._currentPickResult = oU, oU && (UU = oU.hit && oU.pickedMesh ? oU.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
+       _notifyUpdate(UU) {
+         this.onGeometryUpdated && this.onGeometryUpdated(this, UU), this._vertexArrayObjects && this._disposeVertexArrayObjects();
+         for (const uU of this._meshes) uU._markSubMeshesAsAttributesDirty()
+       }
+       load(UU, uU) {
+         2 !== this.delayLoadState && (this.isReady() ? uU && uU() : (this.delayLoadState = 2, this._queueLoad(UU, uU)))
+       }
+       _queueLoad(UU, uU) {
+         this.delayLoadingFile && (UU.addPendingData(this), (async () => {
+           try {
+             const FU = await UU._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
+             if (!this._delayLoadingFunction) return void UU.removePendingData(this);
+             this._delayLoadingFunction(JSON.parse(FU), this), this.delayLoadState = 1, this._delayInfo = [], UU.removePendingData(this);
+             const tU = this._meshes,
+               aU = tU.length;
+             for (let UU = 0; UU < aU; UU++) this._applyToMesh(tU[UU]);
+ ... (3 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7605-L7635` → after: `L3970-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3970-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3970-L3977) · [Before (L7605-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7605-L7635)

```diff
-           return UU
-         }, this._delayedSimpleClick = (UU, oU, yU) => {
-           if ((Date.now() - this._previousStartingPointerTime > jU.DoubleClickDelay && !this._doubleClickOccured || UU !== this._previousButtonPressed) && (this._doubleClickOccured = !1, oU.singleClick = !0, oU.ignore = !1, this._delayedClicks[UU])) {
-             const oU = this._delayedClicks[UU].evt,
-               yU = sU.b.POINTERTAP,
-               qU = new sU.g(yU, oU, this._currentPickResult);
-             RU.onPointerObservable.hasObservers() && RU.onPointerObservable.hasSpecificMask(yU) && RU.onPointerObservable.notifyObservers(qU, yU), this._delayedClicks[UU] = null
-           }
-         }, this._initClickEvent = (UU, oU, yU, qU) => {
-           const RU = new BU;
-           this._currentPickResult = null;
-           let DU = null,
-             VU = UU.hasSpecificMask(sU.b.POINTERPICK) || oU.hasSpecificMask(sU.b.POINTERPICK) || UU.hasSpecificMask(sU.b.POINTERTAP) || oU.hasSpecificMask(sU.b.POINTERTAP) || UU.hasSpecificMask(sU.b.POINTERDOUBLETAP) || oU.hasSpecificMask(sU.b.POINTERDOUBLETAP);
-           !VU && rU && (DU = this._initActionManager(DU, RU), DU && (VU = DU.hasPickTriggers));
-           let kU = !1;
-           if (VU = VU && !this._isMultiTouchGesture, VU) {
- ... (15 more removed lines; see GitHub link above)
+         })())
+       }
+       toLeftHanded() {
+         const UU = this.WpU(!1);
+         if (null != UU && UU.length > 0) {
+           for (let uU = 0; uU < UU.length; uU += 3) {
+             const FU = UU[uU + 0];
+             UU[uU + 0] = UU[uU + 2], UU[uU + 2] = FU
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7637-L7706` → after: `L3979-L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3979-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3979-L3990) · [Before (L7637-L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7637-L7706)

```diff
-           kU || qU(RU, this._currentPickResult)
-         }, this._onPointerMove = UU => {
-           if (this._updatePointerPosition(UU), this._latestPointerMoveEvents.set(UU.pointerId, {
-               event: UU,
-               pointerX: this._pointerX,
-               pointerY: this._pointerY,
-               unTranslatedPointerX: this._unTranslatedPointerX,
-               unTranslatedPointerY: this._unTranslatedPointerY
-             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > jU.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > jU.DragMovementThreshold), DU.isPointerLo … [truncated]
-           if (!RU.cameraToUseForPointers && !RU.activeCamera) return;
-           if (RU.skipPointerMovePicking) return void this._processPointerMove(new PU.d, UU);
-           this._ensurePointerMovePredicate();
-           const oU = RU._registeredActions > 0 || RU.constantlyUpdateMeshUnderPointer ? this._pickMove(UU) : null;
-           this._processPointerMove(oU, UU)
-         }, this._onPointerDown = UU => {
-           const oU = this._activePointerIds.indexOf(-1);
- ... (54 more removed lines; see GitHub link above)
+           this.setIndices(UU)
+         }
+         const uU = this.getVerticesData(pU.n.PositionKind, !1);
+         if (null != uU && uU.length > 0) {
+           for (let UU = 0; UU < uU.length; UU += 3) uU[UU + 2] = -uU[UU + 2];
+           this.setVerticesData(pU.n.PositionKind, uU, !1)
+         }
+         const FU = this.getVerticesData(pU.n.NormalKind, !1);
+         if (null != FU && FU.length > 0) {
+           for (let UU = 0; UU < FU.length; UU += 3) FU[UU + 2] = -FU[UU + 2];
+           this.setVerticesData(pU.n.NormalKind, FU, !1)
+         }
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7708-L7709` → after: `L3992-L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3992-L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3992-L3993) · [Before (L7708-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7708-L7709)

```diff
-       detachControl() {
-         this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAtta … [truncated]
+       _resetPointsArrayCache() {
+         this._positions = null
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7711-L7726` → after: `L3995-L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3995-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L3995-L4001) · [Before (L7711-L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7711-L7726)

```diff
-       setPointerOverMesh(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 ? arguments[2] : void 0,
-           qU = arguments.length > 3 ? arguments[3] : void 0;
-         if (this._meshUnderPointerId[oU] === UU && (!UU || !UU._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
-         const RU = this._meshUnderPointerId[oU];
-         let DU;
-         RU && (DU = RU._getActionManagerForTrigger(10), DU && DU.processTrigger(10, new pU(RU, this._pointerX, this._pointerY, UU, qU, {
-           pointerId: oU
-         }))), UU ? (this._meshUnderPointerId[oU] = UU, this._pointerOverMesh = UU, DU = UU._getActionManagerForTrigger(9), DU && DU.processTrigger(9, new pU(UU, this._pointerX, this._pointerY, UU, qU, {
-           pointerId: oU,
-           pickResult: yU
-         }))) : (delete this._meshUnderPointerId[oU], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
-           mesh: UU,
-           pointerId: oU
-         })
+       _generatePointsArray() {
+         if (this._positions) return !0;
+         const UU = this.getVerticesData(pU.n.PositionKind);
+         if (!UU || 0 === UU.length) return !1;
+         for (let uU = 3 * this._positionsCache.length, FU = this._positionsCache.length; uU < UU.length; uU += 3, ++FU) this._positionsCache[FU] = tU.p.FromArray(UU, uU);
+         for (let uU = 0, FU = 0; uU < UU.length; uU += 3, ++FU) this._positionsCache[FU].set(UU[0 + uU], UU[1 + uU], UU[2 + uU]);
+         return this._positionsCache.length = UU.length / 3, this._positions = this._positionsCache, !0
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7728-L7729` → after: `L4003-L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4003-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4003-L4004) · [Before (L7728-L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7728-L7729)

```diff
-       getPointerOverMesh() {
-         return this.meshUnderPointer
+       uZ() {
+         return this._isDisposed
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7731-L7733` → after: `L4006-L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4006-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4006-L4013) · [Before (L7731-L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7731-L7733)

```diff
-       _invalidateMesh(UU) {
-         this._pointerOverMesh === UU && (this._pointerOverMesh = null), this._pickedDownMesh === UU && (this._pickedDownMesh = null), this._pickedUpMesh === UU && (this._pickedUpMesh = null);
-         for (const oU in this._meshUnderPointerId) this._meshUnderPointerId[oU] === UU && delete this._meshUnderPointerId[oU]
+       _disposeVertexArrayObjects() {
+         if (this._vertexArrayObjects) {
+           for (const FU in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[FU]);
+           this._vertexArrayObjects = {};
+           const UU = this._meshes,
+             uU = UU.length;
+           for (let FU = 0; FU < uU; FU++) UU[FU]._invalidateInstanceVertexArrayObject()
+         }
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7735-L7743` → after: `L4015-L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4015-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4015-L4066) · [Before (L7735-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7735-L7743)

```diff
-     }
-     jU.DragMovementThreshold = 10, jU.LongPressDelay = 500, jU.DoubleClickDelay = 300, jU.ExclusiveDoubleClickMode = !1;
-     var SU = yU(43340),
-       dU = yU(40088),
-       uU = yU(40653);
-     class XU {
-       static get UniqueId() {
-         const UU = this._UniqueIdCounter;
-         return this._UniqueIdCounter++, UU
+       dispose() {
+         const UU = this._meshes,
+           uU = UU.length;
+         let FU;
+         for (FU = 0; FU < uU; FU++) this.releaseForMesh(UU[FU]);
+         this._meshes.length = 0, this._disposeVertexArrayObjects();
+         for (const tU in this._vertexBuffers) this._vertexBuffers[tU].dispose();
+         if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayI … [truncated]
+           const UU = this._parentContainer.geometries.indexOf(this);
+           UU > -1 && this._parentContainer.geometries.splice(UU, 1), this._parentContainer = null
+         }
+         this._isDisposed = !0
+       }
+       copy(UU) {
+         const uU = new bU(UU, this._scene),
+           FU = this.WpU(void 0, !0);
+ ... (36 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7745-L7752` → after: `L4068-L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4068-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4068-L4070) · [Before (L7745-L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7745-L7752)

```diff
-     }
-     XU._UniqueIdCounter = 1;
-     var EU = yU(43432),
-       WU = yU(43571),
-       cU = yU(39985);
-     class iU {
-       constructor() {
-         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
+       serialize() {
+         const UU = {};
+         return UU.id = this.id, UU.uniqueId = this.uniqueId, UU.updatable = this._updatable, WU.d && WU.d.HasTags(this) && (UU.tags = WU.d.GetTags(this)), UU
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7754-L7765` → after: `L4072-L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4072-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4072-L4073) · [Before (L7754-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7754-L7765)

```diff
-     }
-     var fU, Uo, oo, yo, qo, Ro, Do, Vo, ko, Mo, Zo, no, To, ho, Po, po, mo, Co, wo, Ko, Fo, eo, so, ro, ao, Oo, Jo, Go, Yo, Qo, Ao, Ho, bo, xo, No, zo, vo, to, go, Lo, Io, Bo, jo, So, uo, Xo, Eo, Wo, co, io, fo, Uy, oy, yy = yU(41680),
-       qy = yU(40021);
-     const Ry = new nU.u,
-       Dy = new nU.u;
-     var Vy;
-     ! function(UU) {
-       UU[UU.BackwardCompatible = 0] = "BackwardCompatible", UU[UU.Intermediate = 1] = "Intermediate", UU[UU.Aggressive = 2] = "Aggressive"
-     }(Vy || (Vy = {}));
-     class ky {
-       static DefaultMaterialFactory(UU) {
-         throw (0, lU.k)("StandardMaterial")
+       _toNumberArray(UU) {
+         return Array.isArray(UU) ? UU : Array.prototype.slice.call(UU)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7767-L7768` → after: `L4075-L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4075-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4075-L4077) · [Before (L7767-L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7767-L7768)

```diff
-       static CollisionCoordinatorFactory() {
-         throw (0, lU.k)("DefaultCollisionCoordinator")
+       clearCachedData() {
+         this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
+         for (const UU in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, UU) && (this._vertexBuffers[UU]._buffer._data = null)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7770-L7771` → after: `L4079-L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4079-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4079-L4081) · [Before (L7770-L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7770-L7771)

```diff
-       get clearColor() {
-         return this._clearColor
+       serializeVerticeData() {
+         const UU = this.serialize();
+         return this.isVerticesDataPresent(pU.n.PositionKind) && (UU.positions = this._toNumberArray(this.getVerticesData(pU.n.PositionKind)), this.isVertexBufferUpdatable(pU.n.PositionKind) && (UU.positionsUpdatable = !0)), this.isVerticesDataPresent(pU.n.NormalKind) && (UU.norma … [truncated]
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7773-L7774` → after: `L4083-L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4083-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4083-L4085) · [Before (L7773-L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7773-L7774)

```diff
-       set clearColor(UU) {
-         UU !== this._clearColor && (this._clearColor = UU, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
+       static ExtractFromMesh(UU, uU) {
+         const FU = UU._geometry;
+         return FU ? FU.copy(uU) : null
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7776-L7777` → after: `L4087-L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4087-L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4087-L4088) · [Before (L7776-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7776-L7777)

```diff
-       get imageProcessingConfiguration() {
-         return this._imageProcessingConfiguration
+       static RandomId() {
+         return AU.i.RandomId()
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7779-L7780` → after: `L4090-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4090-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4090-L4093) · [Before (L7779-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7779-L7780)

```diff
-       get performancePriority() {
-         return this._performancePriority
+       static _GetGeometryByLoadedUniqueId(UU, uU) {
+         for (let FU = 0; FU < uU.geometries.length; FU++)
+           if (uU.geometries[FU]._loadedUniqueId === UU) return uU.geometries[FU];
+         return null
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7782-L7792` → after: `L4095-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4095-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4095-L4219) · [Before (L7782-L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7782-L7792)

```diff
-       set performancePriority(UU) {
-         if (UU !== this._performancePriority) {
-           switch (this._performancePriority = UU, UU) {
-             case 0:
-               this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
-               break;
-             case 1:
-               this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
-               break;
-             case 2:
-               this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
+       static _ImportGeometry(UU, uU) {
+         const FU = uU.vY(),
+           tU = UU.geometryUniqueId,
+           gU = UU.geometryId;
+         if (tU || gU) {
+           const UU = tU ? this._GetGeometryByLoadedUniqueId(tU, FU) : FU.getGeometryById(gU);
+           UU && UU.applyToMesh(uU)
+         } else if (UU instanceof ArrayBuffer) {
+           const FU = uU._binaryInfo;
+           if (FU.positionsAttrDesc && FU.positionsAttrDesc.count > 0) {
+             const tU = new Float32Array(UU, FU.positionsAttrDesc.offset, FU.positionsAttrDesc.count);
+             uU.setVerticesData(pU.n.PositionKind, tU, !1)
+           }
+           if (FU.normalsAttrDesc && FU.normalsAttrDesc.count > 0) {
+             const tU = new Float32Array(UU, FU.normalsAttrDesc.offset, FU.normalsAttrDesc.count);
+             uU.setVerticesData(pU.n.NormalKind, tU, !1)
+ ... (109 more added lines; see GitHub link above)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7797-L7801` → after: `L4224-L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4224-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4224-L4259) · [Before (L7797-L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7797-L7801)

```diff
-       set forceWireframe(UU) {
-         this._forceWireframe !== UU && (this._forceWireframe = UU, this.markAllMaterialsAsDirty(16))
-       }
-       get forceWireframe() {
-         return this._forceWireframe
+       static _CleanMatricesWeights(UU, uU) {
+         const FU = .001;
+         if (!NU.c.CleanBoneMatrixWeights) return;
+         let tU;
+         if (!(UU.skeletonId > -1)) return;
+         {
+           const FU = uU.vY().getLastSkeletonById(UU.skeletonId);
+           if (!FU) return;
+           tU = FU.bones.length
+         }
+         const aU = uU.getVerticesData(pU.n.MatricesIndicesKind),
+           gU = uU.getVerticesData(pU.n.MatricesIndicesExtraKind),
+           nU = UU.matricesWeights,
+           dU = UU.matricesWeightsExtra,
+           AU = UU.numBoneInfluencer,
+           oU = nU.length;
+ ... (20 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7803-L7804` → after: `L4261-L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4261-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4261-L4263) · [Before (L7803-L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7803-L7804)

```diff
-       set skipFrustumClipping(UU) {
-         this._skipFrustumClipping !== UU && (this._skipFrustumClipping = UU)
+       static Parse(UU, uU, FU) {
+         const aU = new bU(UU.id, uU, void 0, UU.updatable);
+         return aU._loadedUniqueId = UU.uniqueId, WU.d && WU.d.AddTagsTo(aU, UU.tags), UU.delayLoadingFile ? (aU.delayLoadState = 4, aU.delayLoadingFile = FU + UU.delayLoadingFile, aU._boundingInfo = new dU.e(tU.p.FromArray(UU.boundingBoxMinimum), tU.p.FromArray(UU.boundingBoxMaxi … [truncated]
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7806-L7807` → after: `L4265-L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4265-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4265-L4289) · [Before (L7806-L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7806-L7807)

```diff
-       get skipFrustumClipping() {
-         return this._skipFrustumClipping
+     }
+   },
+   44247: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => oU,
+       g: () => xU
+     });
+     var tU = FU(40401),
+       aU = FU(42047),
+       gU = FU(44211),
+       pU = FU(44183),
+       nU = FU(42042),
+       NU = FU(44219),
+       dU = FU(43903),
+       AU = FU(40440);
+     class oU extends gU.d {
+ ... (9 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7809-L7810` → after: `L4291-L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4291-L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4291-L4292) · [Before (L7809-L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7809-L7810)

```diff
-       set forcePointsCloud(UU) {
-         this._forcePointsCloud !== UU && (this._forcePointsCloud = UU, this.markAllMaterialsAsDirty(16))
+       getClassName() {
+         return "InstancedMesh"
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7812-L7813` → after: `L4294-L4295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4294-L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4294-L4295) · [Before (L7812-L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7812-L7813)

```diff
-       get forcePointsCloud() {
-         return this._forcePointsCloud
+       get lightSources() {
+         return this._sourceMesh._lightSources
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7815-L7816` → after: `L4297-L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4297-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4297-L4301) · [Before (L7815-L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7815-L7816)

```diff
-       get environmentTexture() {
-         return this._environmentTexture
+       _resyncLightSources() {}
+       _resyncLightSource() {}
+       _removeLightSource() {}
+       get receiveShadows() {
+         return this._sourceMesh.receiveShadows
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7818-L7819` → after: `L4303-L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4303-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4303-L4304) · [Before (L7818-L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7818-L7819)

```diff
-       set environmentTexture(UU) {
-         this._environmentTexture !== UU && (this._environmentTexture = UU, this.onEnvironmentTextureChangedObservable.notifyObservers(UU), this.markAllMaterialsAsDirty(1))
+       set receiveShadows(UU) {
+         this._sourceMesh?.receiveShadows !== UU && aU.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7821-L7825` → after: `L4306-L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4306-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4306-L4307) · [Before (L7821-L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7821-L7825)

```diff
-       getNodes() {
-         let UU = [];
-         UU = UU.concat(this.meshes), UU = UU.concat(this.lights), UU = UU.concat(this.cameras), UU = UU.concat(this.transformNodes);
-         for (const oU of this.skeletons) UU = UU.concat(oU.bones);
-         return UU
+       get material() {
+         return this._sourceMesh.material
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7827-L7828` → after: `L4309-L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4309-L4310) · [Before (L7827-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7827-L7828)

```diff
-       get animationPropertiesOverride() {
-         return this._animationPropertiesOverride
+       set material(UU) {
+         this._sourceMesh?.material !== UU && aU.c.Warn("Setting material on an instanced mesh has no effect")
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7830-L7831` → after: `L4312-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4312-L4313) · [Before (L7830-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7830-L7831)

```diff
-       set animationPropertiesOverride(UU) {
-         this._animationPropertiesOverride = UU
+       get visibility() {
+         return this._sourceMesh.visibility
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7833-L7834` → after: `L4315-L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4315-L4316) · [Before (L7833-L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7833-L7834)

```diff
-       set onDispose(UU) {
-         this._onDisposeObserver && this.fW.remove(this._onDisposeObserver), this._onDisposeObserver = this.fW.add(UU)
+       set visibility(UU) {
+         this._sourceMesh?.visibility !== UU && aU.c.Warn("Setting visibility on an instanced mesh has no effect")
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7836-L7837` → after: `L4318-L4319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4318-L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4318-L4319) · [Before (L7836-L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7836-L7837)

```diff
-       set beforeRender(UU) {
-         this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), UU && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(UU))
+       get skeleton() {
+         return this._sourceMesh.skeleton
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7839-L7840` → after: `L4321-L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4321-L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4321-L4322) · [Before (L7839-L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7839-L7840)

```diff
-       set afterRender(UU) {
-         this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), UU && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(UU))
+       set skeleton(UU) {
+         this._sourceMesh?.skeleton !== UU && aU.c.Warn("Setting skeleton on an instanced mesh has no effect")
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7842-L7843` → after: `L4324-L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4324-L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4324-L4325) · [Before (L7842-L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7842-L7843)

```diff
-       set beforeCameraRender(UU) {
-         this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(UU)
+       get renderingGroupId() {
+         return this._sourceMesh.renderingGroupId
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7845-L7846` → after: `L4327-L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4327-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4327-L4328) · [Before (L7845-L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7845-L7846)

```diff
-       set afterCameraRender(UU) {
-         this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(UU)
+       set renderingGroupId(UU) {
+         this._sourceMesh && UU !== this._sourceMesh.renderingGroupId && aU.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7848-L7849` → after: `L4330-L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4330-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4330-L4331) · [Before (L7848-L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7848-L7849)

```diff
-       get pointerDownPredicate() {
-         return this._pointerPickingConfiguration.pointerDownPredicate
+       get meshBlendingTag() {
+         return this._sourceMesh.meshBlendingTag
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7851-L7852` → after: `L4333-L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4333-L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4333-L4334) · [Before (L7851-L7852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7851-L7852)

```diff
-       set pointerDownPredicate(UU) {
-         this._pointerPickingConfiguration.pointerDownPredicate = UU
+       set meshBlendingTag(UU) {
+         this._sourceMesh && UU !== this._sourceMesh.meshBlendingTag && aU.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7854-L7855` → after: `L4336-L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4336-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4336-L4337) · [Before (L7854-L7855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7854-L7855)

```diff
-       get pointerUpPredicate() {
-         return this._pointerPickingConfiguration.pointerUpPredicate
+       getTotalVertices() {
+         return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7857-L7858` → after: `L4339-L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4339-L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4339-L4340) · [Before (L7857-L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7857-L7858)

```diff
-       set pointerUpPredicate(UU) {
-         this._pointerPickingConfiguration.pointerUpPredicate = UU
+       getTotalIndices() {
+         return this._sourceMesh.getTotalIndices()
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7860-L7861` → after: `L4342-L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4342-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4342-L4343) · [Before (L7860-L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7860-L7861)

```diff
-       get pointerMovePredicate() {
-         return this._pointerPickingConfiguration.pointerMovePredicate
+       get rdU() {
+         return this._sourceMesh
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7863-L7864` → after: `L4345-L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4345-L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4345-L4346) · [Before (L7863-L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7863-L7864)

```diff
-       set pointerMovePredicate(UU) {
-         this._pointerPickingConfiguration.pointerMovePredicate = UU
+       get geometry() {
+         return this._sourceMesh._geometry
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7866-L7867` → after: `L4348-L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4348-L4349) · [Before (L7866-L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7866-L7867)

```diff
-       get pointerDownFastCheck() {
-         return this._pointerPickingConfiguration.pointerDownFastCheck
+       createInstance(UU) {
+         return this._sourceMesh.createInstance(UU)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7869-L7870` → after: `L4351-L4353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4351-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4351-L4353) · [Before (L7869-L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7869-L7870)

```diff
-       set pointerDownFastCheck(UU) {
-         this._pointerPickingConfiguration.pointerDownFastCheck = UU
+       isReady() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         return this._sourceMesh.isReady(UU, !0)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7872-L7873` → after: `L4355-L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4355-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4355-L4356) · [Before (L7872-L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7872-L7873)

```diff
-       get pointerUpFastCheck() {
-         return this._pointerPickingConfiguration.pointerUpFastCheck
+       getVerticesData(UU, uU, FU) {
+         return this._sourceMesh.getVerticesData(UU, uU, FU)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7875-L7876` → after: `L4358-L4359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4358-L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4358-L4359) · [Before (L7875-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7875-L7876)

```diff
-       set pointerUpFastCheck(UU) {
-         this._pointerPickingConfiguration.pointerUpFastCheck = UU
+       copyVerticesData(UU, uU) {
+         this._sourceMesh.copyVerticesData(UU, uU)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7878-L7879` → after: `L4361-L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4361-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4361-L4362) · [Before (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7878-L7879)

```diff
-       get pointerMoveFastCheck() {
-         return this._pointerPickingConfiguration.pointerMoveFastCheck
+       getVertexBuffer(UU, uU) {
+         return this._sourceMesh.getVertexBuffer(UU, uU)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7881-L7882` → after: `L4364-L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4364-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4364-L4365) · [Before (L7881-L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7881-L7882)

```diff
-       set pointerMoveFastCheck(UU) {
-         this._pointerPickingConfiguration.pointerMoveFastCheck = UU
+       setVerticesData(UU, uU, FU, tU) {
+         return this.rdU && this.rdU.setVerticesData(UU, uU, FU, tU), this.rdU
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7884-L7885` → after: `L4367-L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4367-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4367-L4368) · [Before (L7884-L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7884-L7885)

```diff
-       get skipPointerMovePicking() {
-         return this._pointerPickingConfiguration.skipPointerMovePicking
+       updateVerticesData(UU, uU, FU, tU) {
+         return this.rdU && this.rdU.updateVerticesData(UU, uU, FU, tU), this.rdU
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7887-L7888` → after: `L4370-L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4370-L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4370-L4372) · [Before (L7887-L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7887-L7888)

```diff
-       set skipPointerMovePicking(UU) {
-         this._pointerPickingConfiguration.skipPointerMovePicking = UU
+       setIndices(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         return this.rdU && this.rdU.setIndices(UU, uU), this.rdU
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7890-L7891` → after: `L4374-L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4374-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4374-L4375) · [Before (L7890-L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7890-L7891)

```diff
-       get skipPointerDownPicking() {
-         return this._pointerPickingConfiguration.skipPointerDownPicking
+       isVerticesDataPresent(UU) {
+         return this._sourceMesh.isVerticesDataPresent(UU)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7893-L7894` → after: `L4377-L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4377-L4378) · [Before (L7893-L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7893-L7894)

```diff
-       set skipPointerDownPicking(UU) {
-         this._pointerPickingConfiguration.skipPointerDownPicking = UU
+       WpU() {
+         return this._sourceMesh.WpU()
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7896-L7897` → after: `L4380-L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4380-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4380-L4381) · [Before (L7896-L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7896-L7897)

```diff
-       get skipPointerUpPicking() {
-         return this._pointerPickingConfiguration.skipPointerUpPicking
+       get _positions() {
+         return this._sourceMesh._positions
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7899-L7900` → after: `L4383-L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4383-L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4383-L4392) · [Before (L7899-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7899-L7900)

```diff
-       set skipPointerUpPicking(UU) {
-         this._pointerPickingConfiguration.skipPointerUpPicking = UU
+       refreshBoundingInfo() {
+         let UU, uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.hasBoundingInfo && this.nD().isLocked) return this;
+         UU = "object" === typeof uU ? uU : {
+           applySkeleton: uU,
+           applyMorph: FU
+         };
+         const tU = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
+         return this._refreshBoundingInfo(this._sourceMesh._getData(UU, null, dU.n.PositionKind), tU), this
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7902-L7903` → after: `L4394-L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4394-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4394-L4395) · [Before (L7902-L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7902-L7903)

```diff
-       get unTranslatedPointer() {
-         return this._inputManager.unTranslatedPointer
+       _preActivate() {
+         return this._currentLOD && this._currentLOD._preActivate(), this
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7905-L7906` → after: `L4397-L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4397-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4397-L4404) · [Before (L7905-L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7905-L7906)

```diff
-       static get DragMovementThreshold() {
-         return jU.DragMovementThreshold
+       _activate(UU, uU) {
+         if (super._activate(UU, uU), this._sourceMesh.LJ || aU.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
+           if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
+           if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, UU), uU) {
+             if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
+           } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
+         }
+         return !1
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7908-L7909` → after: `L4406-L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4406-L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4406-L4407) · [Before (L7908-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7908-L7909)

```diff
-       static set DragMovementThreshold(UU) {
-         jU.DragMovementThreshold = UU
+       _postActivate() {
+         this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceM … [truncated]
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7911-L7912` → after: `L4409-L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4409-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4409-L4415) · [Before (L7911-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7911-L7912)

```diff
-       static get LongPressDelay() {
-         return jU.LongPressDelay
+       getWorldMatrix() {
+         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== NU.e.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
+           this._billboardWorldMatrix || (this._billboardWorldMatrix = new tU.e);
+           const UU = this._currentLOD._masterMesh;
+           return this._currentLOD._masterMesh = this, tU.m.tL[7].XM(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.XM(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.XM(tU.m.tL[7]), this._currentLOD._masterMesh = … [truncated]
+         }
+         return super.getWorldMatrix()
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7914-L7915` → after: `L4417-L4418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4417-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4417-L4418) · [Before (L7914-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7914-L7915)

```diff
-       static set LongPressDelay(UU) {
-         jU.LongPressDelay = UU
+       get JY() {
+         return !0
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7917-L7918` → after: `L4420-L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4420-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4420-L4427) · [Before (L7917-L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7917-L7918)

```diff
-       static get DoubleClickDelay() {
-         return jU.DoubleClickDelay
+       getLOD(UU) {
+         if (!UU) return this;
+         const uU = this.rdU.getLODLevels();
+         if (uU && 0 !== uU.length) {
+           const uU = this.nD();
+           this._currentLOD = this.rdU.getLOD(UU, uU.KdU)
+         } else this._currentLOD = this.rdU;
+         return this._currentLOD
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7920-L7921` → after: `L4429-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4429-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4429-L4430) · [Before (L7920-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7920-L7921)

```diff
-       static set DoubleClickDelay(UU) {
-         jU.DoubleClickDelay = UU
+       _preActivateForIntermediateRendering(UU) {
+         return this.rdU._preActivateForIntermediateRendering(UU)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7923-L7924` → after: `L4432-L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4432-L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4432-L4435) · [Before (L7923-L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7923-L7924)

```diff
-       static get ExclusiveDoubleClickMode() {
-         return jU.ExclusiveDoubleClickMode
+       _syncSubMeshes() {
+         if (this.releaseSubMeshes(), this._sourceMesh.LJ)
+           for (let UU = 0; UU < this._sourceMesh.LJ.length; UU++) this._sourceMesh.LJ[UU].clone(this, this._sourceMesh);
+         return this
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7926-L7927` → after: `L4437-L4438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4437-L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4437-L4438) · [Before (L7926-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7926-L7927)

```diff
-       static set ExclusiveDoubleClickMode(UU) {
-         jU.ExclusiveDoubleClickMode = UU
+       _generatePointsArray() {
+         return this._sourceMesh._generatePointsArray()
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7929-L7930` → after: `L4440-L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4440-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4440-L4441) · [Before (L7929-L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7929-L7930)

```diff
-       get _eyePosition() {
-         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? nU.q.ZeroReadOnly
+       _updateBoundingInfo() {
+         return this.hasBoundingInfo ? this.nD().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7932-L7940` → after: `L4443-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4443-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4443-L4452) · [Before (L7932-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7932-L7940)

```diff
-       bindEyePosition(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
-           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const qU = this._eyePosition,
-           RU = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
-           DU = this.floatingOriginOffset,
-           VU = Ry.set(qU.x, qU.y, qU.z, RU ? -1 : 1),
-           kU = VU.subtractFromFloatsToRef(DU.x, DU.y, DU.z, 0, Dy);
-         return UU && (yU ? UU.setFloat3(oU, kU.x, kU.y, kU.z) : UU.setVector4(oU, kU)), VU
+       clone(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         const tU = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(UU);
+         if (nU.e.DeepCopy(this, tU, ["name", "LJ", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "rdU", "JY", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "QdU", "collider", "edgesRenderer", "forward", "up", "right", "a … [truncated]
+           for (let aU = 0; aU < this.vY().meshes.length; aU++) {
+             const UU = this.vY().meshes[aU];
+             UU.parent === this && UU.clone(UU.name, tU)
+           }
+         return tU.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(tU), tU
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7942-L7946` → after: `L4454-L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4454-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4454-L4456) · [Before (L7942-L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7942-L7946)

```diff
-       finalizeSceneUbo() {
-         const UU = this.getSceneUniformBuffer(),
-           oU = this.bindEyePosition(null),
-           yU = this.floatingOriginOffset;
-         return UU.updateFloat4("vEyePosition", oU.x - yU.x, oU.y - yU.y, oU.z - yU.z, oU.w), UU.update(), UU
+       dispose(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._sourceMesh.yFU(this), super.dispose(UU, uU)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7948-L7949` → after: `L4458-L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4458-L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4458-L4459) · [Before (L7948-L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7948-L7949)

```diff
-       set useRightHandedSystem(UU) {
-         this._useRightHandedSystem !== UU && (this._useRightHandedSystem = UU, this.markAllMaterialsAsDirty(16))
+       _serializeAsParent(UU) {
+         super._serializeAsParent(UU), UU.parentId = this._sourceMesh.uniqueId, UU.parentInstanceIndex = this._indexInSourceMeshInstanceArray
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7951-L7952` → after: `L4461-L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4461-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4461-L4468) · [Before (L7951-L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7951-L7952)

```diff
-       get useRightHandedSystem() {
-         return this._useRightHandedSystem
+       instantiateHierarchy() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           uU = arguments.length > 1 ? arguments[1] : void 0,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         const tU = this.clone("Clone of " + (this.name || this.id), UU || this.parent, !0, uU && uU.newSourcedMesh);
+         tU && FU && FU(this, tU);
+         for (const aU of this.getChildTransformNodes(!0)) aU.instantiateHierarchy(tU, uU, FU);
+         return tU
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7954-L7955` → after: `L4470-L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4470-L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4470-L4477) · [Before (L7954-L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7954-L7955)

```diff
-       setStepId(UU) {
-         this._currentStepId = UU
+     }
+     let WU = !1;
+ 
+     function KU(UU, uU, FU, tU, aU) {
+       for (let gU = 0; gU < uU.length; gU++) {
+         const pU = UU[uU[gU]] ?? 0,
+           nU = aU + FU[gU];
+         pU.toArray ? pU.toArray(tU, nU) : pU.copyToArray ? pU.copyToArray(tU, nU) : tU[nU] = pU
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7957-L7958` → after: `L4479-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4479-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4479-L4594) · [Before (L7957-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7957-L7958)

```diff
-       getStepId() {
-         return this._currentStepId
+     }
+ 
+     function xU() {
+       WU || (WU = !0, pU.e._instancedMeshFactory = (UU, uU) => {
+         const FU = new oU(UU, uU);
+         if (uU.pD) {
+           FU.pD = {};
+           for (const UU in uU.pD) FU.pD[UU] = uU.pD[UU]
+         }
+         return FU
+       }, pU.e.prototype.VV = function(UU, uU) {
+         if (!this.pD) {
+           this.pD = {};
+           for (const UU of this.instances) UU.pD = {}
+         }
+         this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+ ... (100 more added lines; see GitHub link above)
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7960-L7961` → after: `L4596-L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4596-L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4596-L4600) · [Before (L7960-L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7960-L7961)

```diff
-       getInternalStep() {
-         return this._currentInternalStep
+     }
+     class fU {}
+     class lU {
+       constructor() {
+         this.batchCache = new TU(this), this.batchCacheReplacementModeInFrozenMode = new TU(this), this.instancesBufferSize = 2048
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7963-L7964` → after: `L4602-L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4602-L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4602-L4605) · [Before (L7963-L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7963-L7964)

```diff
-       set fogEnabled(UU) {
-         this._fogEnabled !== UU && (this._fogEnabled = UU, this.markAllMaterialsAsDirty(16))
+     }
+     class OU {
+       constructor() {
+         this.renderPasses = {}
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7966-L7967` → after: `L4607-L4610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4607-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4607-L4610) · [Before (L7966-L7967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7966-L7967)

```diff
-       get fogEnabled() {
-         return this._fogEnabled
+     }
+     class TU {
+       constructor(UU) {
+         this.parent = UU, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7969-L7970` → after: `L4612-L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4612-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4612-L4615) · [Before (L7969-L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7969-L7970)

```diff
-       set fogMode(UU) {
-         this._fogMode !== UU && (this._fogMode = UU, this.markAllMaterialsAsDirty(16))
+     }
+     class HU {
+       constructor() {
+         this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7972-L7973` → after: `L4617-L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4617-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4617-L4620) · [Before (L7972-L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7972-L7973)

```diff
-       get fogMode() {
-         return this._fogMode
+     }
+     class mU {
+       constructor() {
+         this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7975-L7976` → after: `L4622-L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4622-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4622-L4632) · [Before (L7975-L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7975-L7976)

```diff
-       get prePass() {
-         return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
+     }
+     const wU = {
+       source: null,
+       parent: null,
+       doNotCloneChildren: !1,
+       clonePhysicsImpostor: !0,
+       cloneThinInstances: !1
+     };
+     class YU extends JU.d {
+       static _GetDefaultSideOrientation(UU) {
+         return UU || YU.FRONTSIDE
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7978-L7979` → after: `L4634-L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4634-L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4634-L4635) · [Before (L7978-L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7978-L7979)

```diff
-       set shadowsEnabled(UU) {
-         this._shadowsEnabled !== UU && (this._shadowsEnabled = UU, this.markAllMaterialsAsDirty(2))
+       get useLODScreenCoverage() {
+         return this._internalMeshDataInfo._useLODScreenCoverage
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7981-L7982` → after: `L4637-L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4637-L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4637-L4638) · [Before (L7981-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7981-L7982)

```diff
-       get shadowsEnabled() {
-         return this._shadowsEnabled
+       set useLODScreenCoverage(UU) {
+         this._internalMeshDataInfo._useLODScreenCoverage = UU, this._sortLODLevels()
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7984-L7985` → after: `L4640-L4641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4640-L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4640-L4641) · [Before (L7984-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7984-L7985)

```diff
-       set lightsEnabled(UU) {
-         this._lightsEnabled !== UU && (this._lightsEnabled = UU, this.markAllMaterialsAsDirty(2))
+       get computeBonesUsingShaders() {
+         return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7987-L7988` → after: `L4643-L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4643-L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4643-L4644) · [Before (L7987-L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7987-L7988)

```diff
-       get lightsEnabled() {
-         return this._lightsEnabled
+       set computeBonesUsingShaders(UU) {
+         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== UU && (UU && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(yU.n.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7990-L7991` → after: `L4646-L4647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4646-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4646-L4647) · [Before (L7990-L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7990-L7991)

```diff
-       get activeCameras() {
-         return this._activeCameras
+       get onBeforeRenderObservable() {
+         return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new bU.c), this._internalMeshDataInfo._onBeforeRenderObservable
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7993-L7996` → after: `L4649-L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4649-L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4649-L4650) · [Before (L7993-L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7993-L7996)

```diff
-       set activeCameras(UU) {
-         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), UU && (this._unObserveActiveCameras = (0, cU.k)(UU, (() => {
-           this.onActiveCamerasChanged.notifyObservers(this)
-         }))), this._activeCameras = UU
+       get onBeforeBindObservable() {
+         return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new bU.c), this._internalMeshDataInfo._onBeforeBindObservable
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7998-L7999` → after: `L4652-L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4652-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4652-L4653) · [Before (L7998-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L7998-L7999)

```diff
-       get activeCamera() {
-         return this._activeCamera
+       get onAfterRenderObservable() {
+         return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new bU.c), this._internalMeshDataInfo._onAfterRenderObservable
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8001-L8002` → after: `L4655-L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4655-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4655-L4656) · [Before (L8001-L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8001-L8002)

```diff
-       set activeCamera(UU) {
-         UU !== this._activeCamera && (this._activeCamera = UU, this.onActiveCameraChanged.notifyObservers(this))
+       get onBetweenPassObservable() {
+         return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new bU.c), this._internalMeshDataInfo._onBetweenPassObservable
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8004-L8005` → after: `L4658-L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4658-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4658-L4659) · [Before (L8004-L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8004-L8005)

```diff
-       get _hasDefaultMaterial() {
-         return ky.DefaultMaterialFactory !== ky._OriginalDefaultMaterialFactory
+       get onBeforeDrawObservable() {
+         return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new bU.c), this._internalMeshDataInfo._onBeforeDrawObservable
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8007-L8008` → after: `L4661-L4662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4661-L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4661-L4662) · [Before (L8007-L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8007-L8008)

```diff
-       get defaultMaterial() {
-         return this._defaultMaterial || (this._defaultMaterial = ky.DefaultMaterialFactory(this)), this._defaultMaterial
+       set onBeforeDraw(UU) {
+         this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(UU)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8010-L8011` → after: `L4664-L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4664-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4664-L4665) · [Before (L8010-L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8010-L8011)

```diff
-       set defaultMaterial(UU) {
-         this._defaultMaterial = UU
+       get QdU() {
+         return this.instances.length > 0
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8013-L8014` → after: `L4667-L4668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4667-L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4667-L4668) · [Before (L8013-L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8013-L8014)

```diff
-       set texturesEnabled(UU) {
-         this._texturesEnabled !== UU && (this._texturesEnabled = UU, this.markAllMaterialsAsDirty(1))
+       get hasThinInstances() {
+         return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8016-L8017` → after: `L4670-L4671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4670-L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4670-L4671) · [Before (L8016-L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8016-L8017)

```diff
-       get texturesEnabled() {
-         return this._texturesEnabled
+       get forcedInstanceCount() {
+         return this._internalMeshDataInfo._forcedInstanceCount
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8019-L8020` → after: `L4673-L4674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4673-L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4673-L4674) · [Before (L8019-L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8019-L8020)

```diff
-       get frameGraph() {
-         return this._frameGraph
+       set forcedInstanceCount(UU) {
+         this._internalMeshDataInfo._forcedInstanceCount = UU
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8022-L8024` → after: `L4676-L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4676-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4676-L4677) · [Before (L8022-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8022-L8024)

```diff
-       set frameGraph(UU) {
-         if (this._frameGraph) return this._frameGraph = UU, void(UU || (this.customRenderFunction = this._currentCustomRenderFunction));
-         this._frameGraph = UU, UU && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
+       get sideOrientation() {
+         return this._internalMeshDataInfo._sideOrientation
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8026-L8027` → after: `L4679-L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4679-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4679-L4680) · [Before (L8026-L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8026-L8027)

```diff
-       set skeletonsEnabled(UU) {
-         this._skeletonsEnabled !== UU && (this._skeletonsEnabled = UU, this.markAllMaterialsAsDirty(8))
+       set sideOrientation(UU) {
+         this._internalMeshDataInfo._sideOrientation = UU, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === UU || !this._scene.useRightHandedSystem && 0 === UU
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8029-L8030` → after: `L4682-L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4682-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4682-L4683) · [Before (L8029-L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8029-L8030)

```diff
-       get skeletonsEnabled() {
-         return this._skeletonsEnabled
+       get _effectiveSideOrientation() {
+         return this._internalMeshDataInfo._effectiveSideOrientation
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8032-L8033` → after: `L4685-L4686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4685-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4685-L4686) · [Before (L8032-L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8032-L8033)

```diff
-       get collisionCoordinator() {
-         return this._collisionCoordinator || (this._collisionCoordinator = ky.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
+       get overrideMaterialSideOrientation() {
+         return this.sideOrientation
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8035-L8036` → after: `L4688-L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4688-L4689) · [Before (L8035-L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8035-L8036)

```diff
-       get renderingManager() {
-         return this._renderingManager
+       set overrideMaterialSideOrientation(UU) {
+         this.sideOrientation = UU, this.material && (this.material.sideOrientation = null)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8038-L8039` → after: `L4691-L4692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4691-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4691-L4692) · [Before (L8038-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8038-L8039)

```diff
-       get frustumPlanes() {
-         return this._frustumPlanes
+       get overrideRenderingFillMode() {
+         return this._internalMeshDataInfo._overrideRenderingFillMode
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8041-L8045` → after: `L4694-L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4694-L4695) · [Before (L8041-L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8041-L8045)

```diff
-       _registerTransientComponents() {
-         if (this._transientComponents.length > 0) {
-           for (const UU of this._transientComponents) UU.register();
-           this._transientComponents.length = 0
-         }
+       set overrideRenderingFillMode(UU) {
+         this._internalMeshDataInfo._overrideRenderingFillMode = UU
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8047-L8050` → after: `L4697-L4698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4697-L4698) · [Before (L8047-L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8047-L8050)

```diff
-       KVU(UU) {
-         this._components.push(UU), this._transientComponents.push(UU);
-         const oU = UU;
-         oU.addFromContainer && oU.serialize && this._serializableComponents.push(oU)
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8052-L8055` → after: `L4700-L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4700-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4700-L4701) · [Before (L8052-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8052-L8055)

```diff
-       _getComponent(UU) {
-         for (const oU of this._components)
-           if (oU.name === UU) return oU;
-         return null
+       set material(UU) {
+         UU && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (UU.sideOrientation = null), this._setMaterial(UU)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8057-L8058` → after: `L4703-L4704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4703-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4703-L4704) · [Before (L8057-L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8057-L8058)

```diff
-       get uniqueId() {
-         return this._uniqueId
+       get source() {
+         return this._internalMeshDataInfo._source
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8060-L8077` → after: `L4706-L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4706-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4706-L4707) · [Before (L8060-L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8060-L8077)

```diff
-       constructor(UU, oU) {
-         this._inputManager = new jU(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new dU.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new VU.e, … [truncated]
-           data: [],
-           length: 0
-         }, this._defaultSubMeshCandidates = {
-           data: [],
-           length: 0
-         }, this.onReadyTimeoutObservable = new VU.e, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
-         const yU = {
-           useGeometryUniqueIdsMap: !0,
-           useMaterialMeshMap: !0,
-           useClonedMeshMap: !0,
-           virtual: !1,
-           defaultCameraLayerMask: 268435455,
-           defaultRenderableLayerMask: 268435455,
-           ...oU
- ... (2 more removed lines; see GitHub link above)
+       get cloneMeshMap() {
+         return this._internalMeshDataInfo.meshMap
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8079-L8080` → after: `L4709-L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4709-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4709-L4710) · [Before (L8079-L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8079-L8080)

```diff
-       getClassName() {
-         return "Scene"
+       get isUnIndexed() {
+         return this._unIndexed
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8082-L8083` → after: `L4712-L4713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4712-L4713) · [Before (L8082-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8082-L8083)

```diff
-       _getDefaultMeshCandidates() {
-         return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
+       set isUnIndexed(UU) {
+         this._unIndexed !== UU && (this._unIndexed = UU, this._markSubMeshesAsAttributesDirty())
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8085-L8086` → after: `L4715-L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4715-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4715-L4717) · [Before (L8085-L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8085-L8086)

```diff
-       _getDefaultSubMeshCandidates(UU) {
-         return this._defaultSubMeshCandidates.data = UU.ZY, this._defaultSubMeshCandidates.length = UU.ZY.length, this._defaultSubMeshCandidates
+       get worldMatrixInstancedBuffer() {
+         const UU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
+         return UU ? UU.instancesData : void 0
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8088-L8089` → after: `L4719-L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4719-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4719-L4721) · [Before (L8088-L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8088-L8089)

```diff
-       setDefaultCandidateProviders() {
-         this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = UU => this._getDefaultSubMeshCandidates(UU), this.getIntersectingSubMeshCandidates = (UU, oU) => this._getDefaultSubMeshCandidates(UU), this.getCollidingSubMeshCandida … [truncated]
+       get previousWorldMatrixInstancedBuffer() {
+         const UU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
+         return UU ? UU.instancesPreviousData : void 0
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8091-L8092` → after: `L4723-L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4723-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4723-L4724) · [Before (L8091-L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8091-L8092)

```diff
-       get meshUnderPointer() {
-         return this._inputManager.meshUnderPointer
+       get manualUpdateOfWorldMatrixInstancedBuffer() {
+         return this._instanceDataStorage.manualUpdate
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8094-L8095` → after: `L4726-L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4726-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4726-L4727) · [Before (L8094-L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8094-L8095)

```diff
-       get pointerX() {
-         return this._inputManager.pointerX
+       set manualUpdateOfWorldMatrixInstancedBuffer(UU) {
+         this._instanceDataStorage.manualUpdate = UU
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8097-L8098` → after: `L4729-L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4729-L4730) · [Before (L8097-L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8097-L8098)

```diff
-       set pointerX(UU) {
-         this._inputManager.pointerX = UU
+       get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
+         return this._instanceDataStorage.previousManualUpdate
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8100-L8101` → after: `L4732-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4732-L4733) · [Before (L8100-L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8100-L8101)

```diff
-       get pointerY() {
-         return this._inputManager.pointerY
+       set manualUpdateOfPreviousWorldMatrixInstancedBuffer(UU) {
+         this._instanceDataStorage.previousManualUpdate = UU
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8103-L8104` → after: `L4735-L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4735-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4735-L4736) · [Before (L8103-L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8103-L8104)

```diff
-       set pointerY(UU) {
-         this._inputManager.pointerY = UU
+       get forceWorldMatrixInstancedBufferUpdate() {
+         return this._instanceDataStorage.forceMatrixUpdates
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8106-L8107` → after: `L4738-L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4738-L4739) · [Before (L8106-L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8106-L8107)

```diff
-       getCachedMaterial() {
-         return this._cachedMaterial
+       set forceWorldMatrixInstancedBufferUpdate(UU) {
+         this._instanceDataStorage.forceMatrixUpdates = UU
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8109-L8110` → after: `L4741-L4772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4741-L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4741-L4772) · [Before (L8109-L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8109-L8110)

```diff
-       getCachedEffect() {
-         return this._cachedEffect
+       _copySource(UU, uU) {
+         let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const aU = this.vY();
+         if (UU._geometry && UU._geometry.applyToMesh(this), vU.e.DeepCopy(UU, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "QdU", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
+           const uU = UU._ranges;
+           for (const UU in uU) Object.prototype.hasOwnProperty.call(uU, UU) && uU[UU] && this.createAnimationRange(UU, uU[UU].from, uU[UU].to)
+         }
+         if (UU.metadata && UU.metadata.clone ? this.metadata = UU.metadata.clone() : this.metadata = UU.metadata, this._internalMetadata = UU._internalMetadata, this.meshBlendingTag = UU.meshBlendingTag, iU.d && iU.d.HasTags(UU) && iU.d.AddTagsTo(this, iU.d.GetTags(UU, !0)), this … [truncated]
+           const aU = UU.getDescendants(!0);
+           for (let UU = 0; UU < aU.length; UU++) {
+             const gU = aU[UU];
+             gU._isMesh ? (wU.parent = this, wU.doNotCloneChildren = uU, wU.clonePhysicsImpostor = FU, wU.cloneThinInstances = tU, gU.clone(this.name + "." + gU.name, wU)) : gU.clone && gU.clone(this.name + "." + gU.name, this)
+           }
+         }
+         if (UU.morphTargetManager && (this.morphTargetManager = UU.morphTargetManager), (0, MU.b)(aU.getPhysicsEngine)) {
+ ... (16 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8112-L8113` → after: `L4774-L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4774-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4774-L4792) · [Before (L8112-L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8112-L8113)

```diff
-       getCachedVisibility() {
-         return this._cachedVisibility
+       constructor(UU) {
+         let uU, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           gU = arguments.length > 4 ? arguments[4] : void 0,
+           pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         super(UU, FU), this._internalMeshDataInfo = new mU, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new HU, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
+           UU && FU && (this._uniformBuffer ? this.transferToEffect(uU) : FU.bindOnlyWorldMatrix(uU))
+         };
+         let nU = !1;
+         if (tU && void 0 === tU._addToSceneRootNodes) {
+           const UU = tU;
+           uU = UU.parent ?? null, aU = UU.source ?? null, gU = UU.doNotCloneChildren ?? !1, pU = UU.clonePhysicsImpostor ?? !0, nU = UU.cloneThinInstances ?? !1
+         } else uU = tU;
+         aU && this._copySource(aU, gU, pU, nU), null !== uU && (this.parent = uU), this._instanceDataStorage.hardwareInstancedRendering = this.uL().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = UU => {
+           UU.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8115-L8117` → after: `L4794-L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4794-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4794-L4804) · [Before (L8115-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8115-L8117)

```diff
-       isCachedMaterialInvalid(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         return this._cachedEffect !== oU || this._cachedMaterial !== UU || this._cachedVisibility !== yU
+       instantiateHierarchy() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           uU = arguments.length > 1 ? arguments[1] : void 0,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         const tU = 0 === this.getTotalVertices() || uU && uU.doNotInstantiate && (!0 === uU.doNotInstantiate || uU.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), UU || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
+         tU.parent = UU || this.parent, tU.position = this.position.clone(), tU.Qo = this.Qo.clone(), this.rotationQuaternion ? tU.rotationQuaternion = this.rotationQuaternion.clone() : tU.rotation = this.rotation.clone(), FU && FU(this, tU);
+         for (const aU of this.getChildTransformNodes(!0)) "InstancedMesh" === aU.getClassName() && "Mesh" === tU.getClassName() && aU.rdU === this ? aU.instantiateHierarchy(tU, {
+           doNotInstantiate: uU && uU.doNotInstantiate || !1,
+           newSourcedMesh: tU
+         }, FU) : aU.instantiateHierarchy(tU, uU, FU);
+         return tU
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8119-L8120` → after: `L4806-L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4806-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4806-L4807) · [Before (L8119-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8119-L8120)

```diff
-       Ep() {
-         return this._engine
+       getClassName() {
+         return "Mesh"
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8122-L8123` → after: `L4809-L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4809-L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4809-L4810) · [Before (L8122-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8122-L8123)

```diff
-       getTotalVertices() {
-         return this._totalVertices.current
+       get _isMesh() {
+         return !0
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8125-L8126` → after: `L4812-L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4812-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4812-L4822) · [Before (L8125-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8125-L8126)

```diff
-       get totalVerticesPerfCounter() {
-         return this._totalVertices
+       toString(UU) {
+         let uU = super.toString(UU);
+         if (uU += ", n vertices: " + this.getTotalVertices(), uU += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
+           for (let FU = 0; FU < this.animations.length; FU++) uU += ", animation[0]: " + this.animations[FU].toString(UU);
+         if (UU)
+           if (this._geometry) {
+             const UU = this.WpU(),
+               FU = this.getVerticesData(yU.n.PositionKind);
+             FU && UU && (uU += ", flat shading: " + (FU.length / 3 === UU.length ? "YES" : "NO"))
+           } else uU += ", flat shading: UNKNOWN";
+         return uU
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8128-L8129` → after: `L4824-L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4824-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4824-L4826) · [Before (L8128-L8129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8128-L8129)

```diff
-       getActiveIndices() {
-         return this._activeIndices.current
+       _unBindEffect() {
+         super._unBindEffect();
+         for (const UU of this.instances) UU._unBindEffect()
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8131-L8132` → after: `L4828-L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4828-L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4828-L4829) · [Before (L8131-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8131-L8132)

```diff
-       get totalActiveIndicesPerfCounter() {
-         return this._activeIndices
+       get hasLODLevels() {
+         return this._internalMeshDataInfo._LODLevels.length > 0
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8134-L8135` → after: `L4831-L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4831-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4831-L4832) · [Before (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8134-L8135)

```diff
-       getActiveParticles() {
-         return this._activeParticles.current
+       getLODLevels() {
+         return this._internalMeshDataInfo._LODLevels
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8137-L8138` → after: `L4834-L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4834-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4834-L4836) · [Before (L8137-L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8137-L8138)

```diff
-       get activeParticlesPerfCounter() {
-         return this._activeParticles
+       _sortLODLevels() {
+         const UU = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
+         this._internalMeshDataInfo._LODLevels.sort(((uU, FU) => uU.distanceOrScreenCoverage < FU.distanceOrScreenCoverage ? UU : uU.distanceOrScreenCoverage > FU.distanceOrScreenCoverage ? -UU : 0))
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8140-L8141` → after: `L4838-L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4838-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4838-L4841) · [Before (L8140-L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8140-L8141)

```diff
-       getActiveBones() {
-         return this._activeBones.current
+       addLODLevel(UU, uU) {
+         if (uU && uU._masterMesh) return kU.c.Warn("You cannot use a mesh as LOD level twice"), this;
+         const FU = new RU(UU, uU);
+         return this._internalMeshDataInfo._LODLevels.push(FU), uU && (uU._masterMesh = this), this._sortLODLevels(), this
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8143-L8144` → after: `L4843-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4843-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4843-L4849) · [Before (L8143-L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8143-L8144)

```diff
-       get activeBonesPerfCounter() {
-         return this._activeBones
+       getLODLevelAtDistance(UU) {
+         const uU = this._internalMeshDataInfo;
+         for (let FU = 0; FU < uU._LODLevels.length; FU++) {
+           const tU = uU._LODLevels[FU];
+           if (tU.distanceOrScreenCoverage === UU) return tU.mesh
+         }
+         return null
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8146-L8147` → after: `L4851-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4851-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4851-L4880) · [Before (L8146-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8146-L8147)

```diff
-       getActiveMeshes() {
-         return this._activeMeshes
+       removeLODLevel(UU) {
+         const uU = this._internalMeshDataInfo;
+         for (let FU = 0; FU < uU._LODLevels.length; FU++) uU._LODLevels[FU].mesh === UU && (uU._LODLevels.splice(FU, 1), UU && (UU._masterMesh = null));
+         return this._sortLODLevels(), this
+       }
+       getLOD(UU, uU) {
+         const FU = this._internalMeshDataInfo;
+         if (!FU._LODLevels || 0 === FU._LODLevels.length) return this;
+         const tU = uU || this.nD().KdU,
+           aU = UU.mode === GU.d.ORTHOGRAPHIC_CAMERA ? UU.minZ : tU.centerWorld.subtract(UU.globalPosition).length();
+         let gU = aU,
+           pU = 1;
+         if (FU._useLODScreenCoverage) {
+           const uU = UU.screenArea;
+           let FU = tU.radiusWorld * UU.minZ / aU;
+           FU = FU * FU * Math.PI, gU = FU / uU, pU = -1
+ ... (14 more added lines; see GitHub link above)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8149-L8150` → after: `L4882-L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4882-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4882-L4883) · [Before (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8149-L8150)

```diff
-       getAnimationRatio() {
-         return void 0 !== this._animationRatio ? this._animationRatio : 1
+       get geometry() {
+         return this._geometry
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8152-L8153` → after: `L4885-L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4885-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4885-L4886) · [Before (L8152-L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8152-L8153)

```diff
-       getRenderId() {
-         return this._renderId
+       getTotalVertices() {
+         return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8155-L8156` → after: `L4888-L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4888-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4888-L4891) · [Before (L8155-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8155-L8156)

```diff
-       getFrameId() {
-         return this._frameId
+       getVerticesData(UU, uU, FU, tU) {
+         if (!this._geometry) return null;
+         let aU = tU ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[UU]?.getFloatData(this.instances.length + 1, FU || uU && 1 !== this._geometry.meshes.length);
+         return aU || (aU = this._geometry.getVerticesData(UU, uU, FU)), aU
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8158-L8159` → after: `L4893-L4894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4893-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4893-L4894) · [Before (L8158-L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8158-L8159)

```diff
-       incrementRenderId() {
-         this._renderId++
+       copyVerticesData(UU, uU) {
+         this._geometry && this._geometry.copyVerticesData(UU, uU)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8161-L8162` → after: `L4896-L4897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4896-L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4896-L4897) · [Before (L8161-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8161-L8162)

```diff
-       _createUbo() {
-         this.setSceneUniformBuffer(this.createSceneUniformBuffer())
+       getVertexBuffer(UU, uU) {
+         return this._geometry ? (uU ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[UU]) ?? this._geometry.getVertexBuffer(UU) : null
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8164-L8165` → after: `L4899-L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4899-L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4899-L4900) · [Before (L8164-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8164-L8165)

```diff
-       simulatePointerMove(UU, oU) {
-         return this._inputManager.simulatePointerMove(UU, oU), this
+       isVerticesDataPresent(UU, uU) {
+         return this._geometry ? !uU && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[UU] || this._geometry.isVerticesDataPresent(UU) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(UU)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8167-L8168` → after: `L4902-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4902-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4902-L4908) · [Before (L8167-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8167-L8168)

```diff
-       simulatePointerDown(UU, oU) {
-         return this._inputManager.simulatePointerDown(UU, oU), this
+       isVertexBufferUpdatable(UU, uU) {
+         if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(UU);
+         if (!uU) {
+           const uU = this._userInstancedBuffersStorage?.vertexBuffers[UU];
+           if (uU) return uU.isUpdatable()
+         }
+         return this._geometry.isVertexBufferUpdatable(UU)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8170-L8171` → after: `L4910-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4910-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4910-L4920) · [Before (L8170-L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8170-L8171)

```diff
-       simulatePointerUp(UU, oU, yU) {
-         return this._inputManager.simulatePointerUp(UU, oU, yU), this
+       getVerticesDataKinds(UU) {
+         if (!this._geometry) {
+           const UU = [];
+           if (this._delayInfo)
+             for (const uU of this._delayInfo) UU.push(uU);
+           return UU
+         }
+         const uU = this._geometry.getVerticesDataKinds();
+         if (!UU && this._userInstancedBuffersStorage)
+           for (const FU in this._userInstancedBuffersStorage.vertexBuffers) - 1 === uU.indexOf(FU) && uU.push(FU);
+         return uU
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8173-L8175` → after: `L4922-L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4922-L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4922-L4923) · [Before (L8173-L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8173-L8175)

```diff
-       isPointerCaptured() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._inputManager.isPointerCaptured(UU)
+       getTotalIndices() {
+         return this._geometry ? this._geometry.getTotalIndices() : 0
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8177-L8181` → after: `L4925-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4925-L4926) · [Before (L8177-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8177-L8181)

```diff
-       attachControl() {
-         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this._inputManager.attachControl(UU, oU, yU)
+       WpU(UU, uU) {
+         return this._geometry ? this._geometry.WpU(UU, uU) : []
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8183-L8184` → after: `L4928-L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4928-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4928-L4929) · [Before (L8183-L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8183-L8184)

```diff
-       detachControl() {
-         this._inputManager.detachControl()
+       get isBlocked() {
+         return null !== this._masterMesh && void 0 !== this._masterMesh
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8187-L8203` → after: `L4932-L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4932-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4932-L4954) · [Before (L8187-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8187-L8203)

```diff
-         let UU, oU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         if (this._isDisposed) return !1;
-         const yU = this.Ep(),
-           qU = yU.currentRenderPassId;
-         yU.currentRenderPassId = this.activeCamera?.renderPassId ?? qU;
-         let RU = !0;
-         for (this._pendingData.length > 0 && (RU = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && RU && (RU = this.depthPeelingRenderer.isReady()), oU && (this._processedMaterials.reset(), this._materialsRenderTargets.res … [truncated]
-           const qU = this.meshes[UU];
-           if (!qU.ZY || 0 === qU.ZY.length) continue;
-           if (!qU.isReady(!0)) {
-             RU = !1;
-             continue
-           }
-           const DU = qU.hasThinInstances || "InstancedMesh" === qU.getClassName() || "InstancedLinesMesh" === qU.getClassName() || yU.getCaps().instancedArrays && qU.instances.length > 0;
-           for (let UU = 0, oU = this._isReadyForMeshStage; UU < oU.length; UU++) {
-             oU[UU].action(qU, DU) || (RU = !1)
- ... (1 more removed lines; see GitHub link above)
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (2 === this.delayLoadState) return !1;
+         if (!super.isReady(UU)) return !1;
+         if (!this.LJ || 0 === this.LJ.length) return !0;
+         if (!UU) return !0;
+         const FU = this.uL(),
+           tU = this.vY(),
+           aU = uU || FU.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
+         this.computeWorldMatrix();
+         const gU = this.material || tU.defaultMaterial;
+         if (gU)
+           if (gU._storeEffectOnSubMeshes)
+             for (const nU of this.LJ) {
+               const UU = nU.pL();
+               if (UU)
+ ... (7 more added lines; see GitHub link above)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8205-L8218` → after: `L4956-L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4956-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4956-L4967) · [Before (L8205-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8205-L8218)

```diff
-           const VU = qU.material || this.defaultMaterial;
-           if (VU)
-             if (VU._storeEffectOnSubMeshes)
-               for (const UU of qU.ZY) {
-                 const oU = UU.om();
-                 oU && oU.hasRenderTargetTextures && null != oU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(oU) && (this._processedMaterials.push(oU), this._materialsRenderTargets.concatWithNoDuplicate(oU.getRenderTargetTextures()))
-               } else VU.hasRenderTargetTextures && null != VU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(VU) && (this._processedMaterials.push(VU), this._materialsRenderTargets.concatWithNoDuplicate(VU.getRenderTargetTextures()))
-         }
-         if (oU) {
-           for (UU = 0; UU < this._materialsRenderTargets.length; ++UU) {
-             this._materialsRenderTargets.data[UU].isReadyForRendering() || (RU = !1)
-           }
-           for (UU = 0; UU < this.customRenderTargets.length; ++UU) {
-             this.customRenderTargets[UU].isReadyForRendering() || (RU = !1)
+           const uU = UU.values();
+           for (let tU = uU.next(); !0 !== tU.done; tU = uU.next()) {
+             const UU = tU.value;
+             if (UU && (!UU.getShadowMap()?.renderList || UU.getShadowMap()?.renderList && -1 !== UU.getShadowMap()?.renderList?.indexOf(this))) {
+               const uU = UU.getShadowMap().renderPassIds ?? [FU.currentRenderPassId];
+               for (let tU = 0; tU < uU.length; ++tU) {
+                 FU.currentRenderPassId = uU[tU];
+                 for (const uU of this.LJ)
+                   if (!UU.isReady(uU, aU, uU.pL()?.needAlphaBlendingForMesh(this) ?? !1)) return FU.currentRenderPassId = pU, !1
+               }
+               FU.currentRenderPassId = pU
+             }
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8221-L8244` → after: `L4970-L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4970-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4970-L4972) · [Before (L8221-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8221-L8244)

```diff
-         for (UU = 0; UU < this.geometries.length; UU++) {
-           2 === this.geometries[UU].delayLoadState && (RU = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const DU of this.activeCameras) DU.isReady(!0) || (RU = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (RU = !1));
-         for (const DU of this.TY) DU.isReady() || (RU = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const DU of this.proceduralTextures) DU.isReady() || (RU = !1);
-         if (this.layers)
-           for (const DU of this.layers) DU.isReady() || (RU = !1);
-         if (this.effectLayers)
-           for (const DU of this.effectLayers) DU.isLayerReady() || (RU = !1);
-         for (const DU of this._isReadyChecks) DU.isReady() || (RU = !1);
-         return yU.areAllEffectsReady() || (RU = !1), yU.currentRenderPassId = qU, RU
-       }
- ... (8 more removed lines; see GitHub link above)
+         for (const nU of this._internalMeshDataInfo._LODLevels)
+           if (nU.mesh && !nU.mesh.isReady(aU)) return !1;
+         return !0
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8246-L8247` → after: `L4974-L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4974-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4974-L4975) · [Before (L8246-L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8246-L8247)

```diff
-       registerAfterRender(UU) {
-         this.onAfterRenderObservable.add(UU)
+       get areNormalsFrozen() {
+         return this._internalMeshDataInfo._areNormalsFrozen
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8249-L8250` → after: `L4977-L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4977-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4977-L4978) · [Before (L8249-L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8249-L8250)

```diff
-       unregisterAfterRender(UU) {
-         this.onAfterRenderObservable.removeCallback(UU)
+       nL() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !0, this
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8252-L8258` → after: `L4980-L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4980-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4980-L4981) · [Before (L8252-L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8252-L8258)

```diff
-       _executeOnceBeforeRender(UU) {
-         const oU = () => {
-           UU(), setTimeout((() => {
-             this.unregisterBeforeRender(oU)
-           }))
-         };
-         this.registerBeforeRender(oU)
+       unfreezeNormals() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !1, this
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8260-L8263` → after: `L4983-L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4983-L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4983-L4984) · [Before (L8260-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8260-L8263)

```diff
-       executeOnceBeforeRender(UU, oU) {
-         void 0 !== oU ? setTimeout((() => {
-           this._executeOnceBeforeRender(UU)
-         }), oU) : this._executeOnceBeforeRender(UU)
+       set overridenInstanceCount(UU) {
+         this._instanceDataStorage.overridenInstanceCount = UU
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8265-L8266` → after: `L4986-L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4986-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4986-L4990) · [Before (L8265-L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8265-L8266)

```diff
-       addPendingData(UU) {
-         this._pendingData.push(UU)
+       _getInstanceDataStorage() {
+         if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
+         const UU = this._instanceDataStorage.engine.currentRenderPassId;
+         let uU = this._instanceDataStorage.renderPasses[UU];
+         return uU || (uU = new lU, this._instanceDataStorage.renderPasses[UU] = uU), uU
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8268-L8270` → after: `L4992-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4992-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4992-L4995) · [Before (L8268-L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8268-L8270)

```diff
-       removePendingData(UU) {
-         const oU = this.isLoading,
-           yU = this._pendingData.indexOf(UU); - 1 !== yU && this._pendingData.splice(yU, 1), oU && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       _preActivate() {
+         const UU = this._internalMeshDataInfo,
+           uU = this.vY().getRenderId();
+         return UU._preActivateId === uU || (UU._preActivateId = uU, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8272-L8273` → after: `L4997-L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4997-L4999) · [Before (L8272-L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8272-L8273)

```diff
-       getWaitingItemsCount() {
-         return this._pendingData.length
+       _preActivateForIntermediateRendering(UU) {
+         const uU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         return uU.visibleInstances && (uU.visibleInstances.intermediateDefaultRenderId = UU), this
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8275-L8276` → after: `L5001-L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5001-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5001-L5007) · [Before (L8275-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8275-L8276)

```diff
-       get isLoading() {
-         return this._pendingData.length > 0
+       _registerInstanceForRenderId(UU, uU) {
+         const FU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         return FU.visibleInstances || (FU.visibleInstances = {
+           defaultRenderId: uU,
+           selfDefaultRenderId: this._renderId,
+           intermediateDefaultRenderId: -1
+         }), FU.visibleInstances[uU] || (void 0 === FU.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete FU.visibleInstances[FU.previousRenderId], FU.previousRenderId = uU, FU.visibleInstances[uU] = new Arra … [truncated]
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8278-L8279` → after: `L5009-L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5009-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5009-L5010) · [Before (L8278-L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8278-L8279)

```diff
-       addIsReadyCheck(UU) {
-         -1 === this._isReadyChecks.indexOf(UU) && this._isReadyChecks.push(UU)
+       _afterComputeWorldMatrix() {
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.gL || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8281-L8282` → after: `L5012-L5013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5012-L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5012-L5013) · [Before (L8281-L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8281-L8282)

```diff
-       removeIsReadyCheck(UU) {
-         const oU = this._isReadyChecks.indexOf(UU); - 1 !== oU && this._isReadyChecks.splice(oU, 1)
+       _postActivate() {
+         this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8284-L8286` → after: `L5015-L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5015-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5015-L5048) · [Before (L8284-L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8284-L8286)

```diff
-       executeWhenReady(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.onReadyObservable.addOnce(UU), null === this._executeWhenReadyTimeoutId && this._checkIsReady(oU)
+       refreshBoundingInfo() {
+         let UU, uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.hasBoundingInfo && this.nD().isLocked) return this;
+         UU = "object" === typeof uU ? uU : {
+           applySkeleton: uU,
+           applyMorph: FU
+         };
+         const tU = this.geometry ? this.geometry.boundingBias : null;
+         return this._refreshBoundingInfo(this._getData(UU, null, yU.n.PositionKind), tU), this
+       }
+       _createGlobalSubMesh(UU) {
+         const uU = this.getTotalVertices();
+         if (!uU || !this.WpU()) return null;
+         if (this.LJ && this.LJ.length > 0) {
+           const FU = this.WpU();
+ ... (18 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8288-L8294` → after: `L5050-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5050-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5050-L5058) · [Before (L8288-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8288-L8294)

```diff
-       async whenReadyAsync() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         return await new Promise((oU => {
-           this.executeWhenReady((() => {
-             oU()
-           }), UU)
-         }))
+       subdivide(UU) {
+         if (UU < 1) return;
+         const uU = this.getTotalIndices();
+         let FU = uU / UU | 0,
+           tU = 0;
+         for (; FU % 3 !== 0;) FU++;
+         this.releaseSubMeshes();
+         for (let aU = 0; aU < UU && !(tU >= uU); aU++) SU.e.CreateFromIndices(0, tU, tU + FU >= uU ? uU - tU : FU, this, void 0, !1), tU += FU;
+         this.refreshBoundingInfo(), this.synchronizeInstances()
```
