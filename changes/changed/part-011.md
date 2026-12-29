# Changed — Bundle Modifications Report (Part 011 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `11 / 93` (**357** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 36. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L852-L854` → after: `L584-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L584-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L584-L587) · [Before (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L852-L854)

```diff
-       e: () => aZ,
-       i: () => yZ,
-       k: () => sZ
+       d: () => Oh,
+       h: () => Rh,
+       j: () => nh,
+       l: () => Zh
```

#### 37. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L856` → after: `L589-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L589-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L589-L701) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L856)

```diff
-     const aZ = 1 / .6;
+     var xh = Bh(23);
+     const Vh = 1500,
+       kh = 1e3,
+       Oh = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+ ... (97 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L858-L863` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L703-L704) · [Before (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L858-L863)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       return {
-         at: ZZ,
-         colours: [fZ, QZ],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function Zh(hh) {
+       return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
```

#### 39. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L870-L949` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L708) · [Before (L870-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L870-L949)

```diff
-       const [
-         [fZ, QZ, aZ],
-         [sZ, GZ, pZ]
-       ] = ZZ.colours, [yZ, rZ] = "number" === typeof ZZ.alpha ? [ZZ.alpha, ZZ.alpha] : ZZ.alpha, NZ = {
-         minColor: [fZ, QZ, aZ, yZ],
-         maxColor: [sZ, GZ, pZ, rZ]
-       }, gZ = [{
-         timeFraction: 0,
-         ...NZ
-       }];
-       return ZZ.hold && gZ.push({
-         timeFraction: ZZ.hold,
-         ...NZ
-       }), gZ.push({
-         timeFraction: 1,
-         minColor: [fZ, QZ, aZ, 0],
- ... (64 more removed lines; see GitHub link above)
+       xh.i.OW("hideBottomMessage", hh.text)
```

#### 40. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L960-L962` → after: `L711-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L711-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L711-L718) · [Before (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L960-L962)

```diff
-     function pZ() {
-       return "undefined" !== typeof window && (ZZ = (0, sZ.isMobile)(), fZ = (0, aZ.d)(), ZZ && null !== fZ && GZ.has(fZ));
-       var ZZ, fZ
+     function nh(hh) {
+       var bh;
+       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
+       xh.i.OW("showBottomMessage", {
+         message: hh.text,
+         timeoutLength: Bh,
+         type: hh.type
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L965-L980` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L721) · [Before (L965-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L965-L980)

```diff
-   65990: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ,
-       h: () => yZ
-     });
-     var aZ = QZ(10264),
-       sZ = QZ(10316),
-       GZ = QZ(10320);
-     const pZ = sZ.i.map((ZZ => {
-       let {
-         dx: fZ,
-         dz: QZ
-       } = ZZ;
-       return [fZ, 0, QZ]
-     }));
- 
+   8428: (hh, bh, Bh) => {
```

#### 42. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L982-L983` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L723) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L982-L983)

```diff
-       const fZ = aZ.j[ZZ];
-       return !!fZ && ZZ !== aZ.b && !fZ.model && !fZ.iC && !1 !== fZ.solid && !fZ.pY
+       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 43. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L985-L1009` → after: `L725-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L725-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L725-L727) · [Before (L985-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L985-L1009)

```diff
-     class rZ {
-       constructor(ZZ) {
-         this.model = ZZ, this.reshapeOffsets = [...pZ, [0, -1, 0]]
-       }
-       handles(ZZ) {
-         const fZ = aZ.j[ZZ];
-         return (null === fZ || void 0 === fZ ? void 0 : fZ.model) === this.model && void 0 !== fZ.attachedTop
-       }
-       affects(ZZ) {
-         return this.handles(ZZ) || yZ(ZZ) || (0, GZ.p)(aZ.j[ZZ])
-       }
-       shape(ZZ, fZ, QZ, pZ, rZ) {
-         let NZ = this.handles(ZZ(fZ, QZ + 1, pZ)) ? sZ.f : 0;
-         return sZ.i.forEach(((rZ, gZ) => {
-           let {
-             dx: IZ,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function Vh(hh) {
+       return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
```

#### 44. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1012` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L734) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L1012)

```diff
-   8434: (ZZ, fZ, QZ) => {
+   10690: (hh, bh, Bh) => {
```

#### 45. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1014` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L736) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L1014)

```diff
-       c: () => sZ,
+       e: () => nh,
```

#### 46. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1017-L1018` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L739) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L1017-L1018)

```diff
-       k: () => rZ,
-       n: () => pZ
+       k: () => Wh
```

#### 47. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1020-L1159` → after: `L741-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L741-L743) · [Before (L1020-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L1020-L1159)

```diff
-     const aZ = ["sine", "triangle", "square", "sawtooth"],
-       sZ = 55,
-       GZ = {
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
+     const xh = {
+       reason: "matchNotKept"
+     };
```

#### 48. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1162` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L746) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L1162)

```diff
-       return "string" !== typeof ZZ ? ZZ : Object.hasOwn(GZ, ZZ) ? GZ[ZZ] : null
+       return "object" === typeof hh && null !== hh && hh.reason === xh.reason
```

#### 49. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1165-L1166` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L753-L754) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L1165-L1166)

```diff
-     function yZ(ZZ, fZ, QZ) {
-       return Math.min(QZ, Math.max(fZ, ZZ))
+     function Rh(hh) {
+       return "string" === typeof hh && Zh.test(hh)
```

#### 50. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1170-L1191` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L761-L763) · [Before (L1170-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/132.js#L1170-L1191)

```diff
-       const fZ = yZ(ZZ.durationMs, 10, 500),
-         QZ = yZ(ZZ.attackMs, 0, fZ),
-         {
-           intonation: sZ
-         } = ZZ;
-       return {
-         waveform: aZ.includes(ZZ.waveform) ? ZZ.waveform : "sine",
-         pitchHz: yZ(ZZ.pitchHz, 20, 4e3),
-         glideSemitones: yZ(ZZ.glideSemitones, -24, 24),
-         durationMs: fZ,
-         attackMs: QZ,
-         releaseMs: yZ(ZZ.releaseMs, 0, fZ - QZ),
-         lowpassHz: null === ZZ.lowpassHz ? null : yZ(ZZ.lowpassHz, 20, 2e4),
-         volume: yZ(ZZ.volume, 0, 2),
-         intonation: {
-           variationSemitones: yZ(sZ.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       return Rh(hh) || function(hh) {
+         return "string" === typeof hh && oh.test(hh)
+       }(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L5-L13` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L5-L7) · [Before (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L5-L13)

```diff
-     QZ.r(fZ), QZ.d(fZ, {
-       Howl: () => sZ.Howl,
-       Howler: () => sZ.Howler,
-       howlerOutput: () => rZ,
-       howlerResumed: () => bZ,
-       musicOutput: () => nZ,
-       readyAudioContext: () => WZ,
-       resumeHowler: () => cZ,
-       whenAudioOutput: () => qZ
+     Bh.d(bh, {
+       d: () => Nh,
+       e: () => ah
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L9-L28) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L15-L19)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
-     const yZ = sZ.Howler,
-       rZ = yZ;
+     var xh = Bh(8454),
+       Vh = Bh(429);
+     const kh = 120,
+       Oh = 260,
+       vh = 1.15,
+       Zh = 1.2,
+       Rh = 2,
+       nh = 1.08,
+       oh = .8,
+       Wh = .95,
+       Th = 8,
+       Hh = "[\"')\\]\u300d\u300f\uff09]*",
+       th = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Hh}$`),
+       fh = new RegExp(`[?\uff1f]${Hh}$`),
+       Xh = new RegExp(`[!\uff01]${Hh}$`),
+       Kh = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L30-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L30-L207) · [Before (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L21-L29)

```diff
-     function NZ() {
-       var ZZ, fZ;
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
-       const QZ = navigator.audioSession;
-       let aZ;
-       "auto" === (null === QZ || void 0 === QZ ? void 0 : QZ.type) && (QZ.type = "ambient");
-       try {
-         aZ = new AudioContext({
-           sampleRate: 44100
+     function ih(hh) {
+       let bh = 2166136261;
+       for (let Bh = 0; Bh < hh.length; Bh++) bh ^= hh.charCodeAt(Bh), bh = Math.imul(bh, 16777619);
+       return (bh >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function Yh(hh) {
+       var bh;
+       if (wh.test(hh)) return 1;
+       const Bh = hh.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         xh = Bh.replace(/[^0-9]/g, "");
+       if (xh.length > 0 && !/\p{L}/u.test(Bh)) return Math.min(xh.length, 4);
+       const Vh = null !== (bh = Bh.match(Ch)) && void 0 !== bh ? bh : [];
+       if (0 === Vh.length) {
+         var kh, Oh;
+         const hh = null !== (kh = null === (Oh = Bh.match(/\p{L}/gu)) || void 0 === Oh ? void 0 : Oh.length) && void 0 !== kh ? kh : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L209-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L209-L246) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       Zh = new Map;
+     for (const Sb of vh) Zh.set(Sb.sourceId, Object.freeze({
+       kind: Sb,
+       state: "source",
+       distance: 0
+     })), Zh.set(Sb.fallingId, Object.freeze({
+       kind: Sb,
+       state: "falling",
+       distance: 0
+     })), Sb.flowingIds.forEach(((hh, bh) => {
+       Zh.set(hh, Object.freeze({
+         kind: Sb,
+         state: "flowing",
+         distance: bh + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L34-L35` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L248-L249) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L34-L35)

```diff
-       const sZ = aZ.createGain();
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       var Vh;
+       return xh
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L37-L47` → after: `L251-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L251-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L251-L774) · [Before (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L37-L47)

```diff
-     yZ._mobileUnloaded = !0;
-     const gZ = yZ.volume.bind(sZ.Howler);
-     yZ.volume = function() {
-       return NZ(), gZ(...arguments)
-     };
-     const IZ = yZ.mute.bind(sZ.Howler);
-     yZ.mute = ZZ => (NZ(), IZ(ZZ));
-     const CZ = sZ.Howl.prototype,
-       KZ = CZ.init;
-     CZ.init = function(ZZ) {
-       return NZ(), KZ.call(this, ZZ)
+ 
+     function Th() {
+       let hh = 0;
+       for (const bh of vh) hh = Math.max(hh, bh.stillId, bh.sourceId, bh.fallingId, ...bh.flowingIds);
+       return hh
+     }
+     var Hh = Bh(65985),
+       th = Bh(45776);
+     class fh {
+       constructor() {
+         this.bounds = new Int32Array(6 * th.g), this.next = new Float64Array(4 * th.g), this.sent = new Float64Array(4 * th.g), this.Iq = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       wW(hh, bh, Bh, xh, Vh) {
+         this.midX = hh + xh / 2, this.midY = bh + Vh / 2, this.midZ = Bh + xh / 2;
+         const kh = this.bounds;
+         for (let Oh = 0; Oh < kh.length; Oh += 6) kh[Oh] = kh[Oh + 1] = kh[Oh + 2] = 2147483647, kh[Oh + 3] = kh[Oh + 4] = kh[Oh + 5] = -2147483648
+ ... (508 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L49-L50` → after: `L776-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L776-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L776-L795) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L49-L50)

```diff
-     let vZ = [];
-     const uZ = yZ._setup;
+ 
+     function xb() {
+       return !0
+     }
+ 
+     function Vb(hh, bh, Bh, xh) {
+       return (hh - xh[0]) ** 2 + (bh - xh[1]) ** 2 + (Bh - xh[2]) ** 2
+     }
+ 
+     function kb(hh, bh) {
+       hh[0] = bh[0], hh[1] = bh[1], hh[2] = bh[2]
+     }
+ 
+     function Ob(hh, bh) {
+       vb(hh, bh[0] + .5, bh[1] + 1, bh[2] + .5)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L53` → after: `L798-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L798-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L798-L873) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L53)

```diff
-       yZ.ctx && yZ.masterGain ? ZZ() : vZ.push(ZZ)
+       let [bh, Bh] = hh;
+       return bh + Math.random() * (Bh - bh)
+     }
+     const Rb = 17,
+       nb = Math.ceil(4.25),
+       ob = 64,
+       Wb = 6 - .3 * Math.SQRT2,
+       Tb = {
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L57-L59` → after: `L877-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L877-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L877-L882) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L57-L59)

```diff
-       for (; yZ._html5AudioPool.length < yZ.html5PoolSize;) {
-         const ZZ = new Audio;
-         ZZ._unlocked = !0, yZ._releaseHtml5Audio(ZZ)
+       return {
+         xs: new Int32Array(ob),
+         ys: new Int32Array(ob),
+         zs: new Int32Array(ob),
+         blockIds: new Uint16Array(ob),
+         surfaceYs: new Float32Array(ob)
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L61-L63` → after: `L884-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L884-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L884-L912) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L61-L63)

```diff
-       for (const fZ of yZ._howls)
-         if (!fZ._webAudio)
-           for (const QZ of fZ._getSoundIds()) {
+     }
+     class db {
+       constructor(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = hh, this.sounds = bh, this.lava = Uh, this.fluidColumn = Wh(), this.embers = new Hh.i(Tb, Cb, Xb), this.pops = new Hh.i(Hb, ib, Kb), this.popSmoke = new Hh.i(tb, Yb, mb), this.smoke = new Hh.i(fb, Qb, wb), this.drips = new ah(this.lava, this.fluidColu … [truncated]
+       }
+       get sourceCount() {
+         return this.count
+       }
+       drawNoParticles() {
+         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
+       }
+       onAfterRender(hh, bh) {
+         this.frame++;
+         const Bh = hh.particlesEnabled();
+         if (!Bh && !this.sounds) return void this.reset(hh);
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L65-L66` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L914) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L65-L66)

```diff
-             const aZ = null === (ZZ = fZ._soundById(QZ)) || void 0 === ZZ ? void 0 : ZZ._node;
-             aZ && !aZ._unlocked && (aZ._unlocked = !0, aZ.load())
+             null === (Oh = this.sounds) || void 0 === Oh || Oh.readAhead(hh, bh)
```

#### 12. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L68-L87` → after: `L916-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L916-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L916-L943) · [Before (L68-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L68-L87)

```diff
-     }
-     yZ._setup = function() {
-       if (null === uZ || void 0 === uZ || uZ.call(this), yZ.ctx && yZ.masterGain && vZ.length > 0) {
-         const fZ = vZ;
-         vZ = [];
-         for (const QZ of fZ) try {
-           QZ()
-         } catch (ZZ) {
-           console.error("Audio output waiter failed", ZZ)
-         }
-       }
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
-       const ZZ = yZ.ctx;
-       if (yZ._audioUnlocked || !ZZ) return;
-       yZ.autoUnlock = !1;
-       const fZ = ZZ.createBuffer(1, 1, 22050);
- ... (4 more removed lines; see GitHub link above)
+         }
+         const vh = Math.min(bh, 250) / 1e3;
+         this.emit(hh, vh, Bh), Vh && this.drips.update(hh, vh, this.frame)
+       }
+       dispose(hh) {
+         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(hh)
+       }
+       reset(hh) {
+         var bh, Bh;
+         this.lights.clear(hh), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (bh = this.eye) || void 0 === bh || bh … [truncated]
+       }
+       startSweep(hh) {
+         var bh;
+         this.x0 = Math.floor(hh[0]) - 8, this.y0 = Math.floor(hh[1]) - 5, this.z0 = Math.floor(hh[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = hh[0], this.ear[1] = hh[1] + hb, this.ear[2] = hh[2], this.feetY = hh[1], this.band = 0, this.lights.wW(t … [truncated]
+       }
+       sweepBand(hh) {
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L89-L94` → after: `L945-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L945-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L945-L962) · [Before (L89-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L89-L94)

```diff
-           if (yZ._audioUnlocked) return;
-           null === (aZ = yZ._autoResume) || void 0 === aZ || aZ.call(yZ);
-           const sZ = ZZ.createBufferSource();
-           sZ.buffer = fZ, sZ.connect(ZZ.destination), sZ.start(0), ZZ.resume().catch((() => {})), sZ.onended = () => {
-             sZ.disconnect(0), yZ._audioUnlocked = !0, QZ.abort();
-             for (const ZZ of yZ._howls) ZZ._emit("unlock")
+           const Rh = bh[fh];
+           if (0 === Rh) continue;
+           this.lavaSeen = !0;
+           const nh = Oh + fh % Rb,
+             Th = Bh[fh],
+             Hh = Zh + Math.floor(fh / Rb);
+           if (this.lights.add(nh, vh, Th, Hh), this.dripping && this.drips.consider(hh, nh, Th, Hh), !hh.isBlockInLoadedChunk(nh, Th + 1, Hh) || 0 !== hh.getBlockId(nh, Th + 1, Hh)) continue;
+           null === (Wh = this.sounds) || void 0 === Wh || Wh.offer(nh, Th, Hh, Rh), this.seen++;
+           const th = this.seen <= ob ? this.seen - 1 : Math.floor(Math.random() * this.seen),
+             Xh = Th + 1 - (oh ? (15 & this.fluidColumn[Rh]) / 16 : 0);
+           th < ob && Lb(xh, th, nh, Th, Hh, Rh, Xh);
+           const Kh = nh + .5 - kh[0],
+             mh = Hh + .5 - kh[2],
+             wh = Math.max(Math.abs(Xh - kh[1]), Math.abs(Xh - this.feetY));
+           if (Kh * Kh + wh * wh + mh * mh <= Wb * Wb) {
+             this.nearSeen++;
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L97-L98` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L996-L997) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L97-L98)

```diff
-         rZ = () => {
-           zZ(), sZ()
+         onAfterRender(hh) {
+           Vh.onAfterRender(Bh, hh)
```

#### 15. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L100-L115` → after: `L999-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L999-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L999-L1009) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L100-L115)

```diff
-         NZ = fZ => {
-           if (zZ(), "inTap" === aZ) {
-             if ("running" === ZZ.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sZ()
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
-             aZ = "inTap", sZ()
-           })))
-         };
-       for (const GZ of ["touchstart", "touchend"]) document.addEventListener(GZ, rZ, {
-         capture: !0,
-         signal: QZ.signal
-       });
-       for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
-         capture: !0,
-         signal: QZ.signal
-       })
+         onClose() {
+           Vh.dispose(Bh)
+         }
+       }
+     }
+   },
+   65985: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh,
+       i: () => vh,
+       k: () => Vh
```

#### 16. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L117-L118` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1011) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L117-L118)

```diff
-     let hZ = 0;
-     const oZ = null === (aZ = yZ._autoSuspend) || void 0 === aZ ? void 0 : aZ.bind(sZ.Howler);
+     const xh = 1 / .6;
```

#### 17. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L120-L129` → after: `L1013-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1013-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1013-L1059) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L120-L129)

```diff
-     function nZ() {
-       WZ();
-       const {
-         ctx: ZZ,
-         masterGain: fZ
-       } = yZ;
-       return ZZ && fZ ? {
-         ctx: ZZ,
-         destination: fZ,
-         holdAwake: ZZ => {
+     function Vh(hh, bh, Bh) {
+       return {
+         at: hh,
+         colours: [bh, Bh],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
+     }
+     const kh = {
+       kind: "smokePuff"
+     };
+ 
+     function Oh(hh) {
+       const [
+         [bh, Bh, xh],
+         [Vh, kh, Oh]
+       ] = hh.colours, [vh, Zh] = "number" === typeof hh.alpha ? [hh.alpha, hh.alpha] : hh.alpha, Rh = {
+ ... (31 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L131-L147` → after: `L1061-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1061-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1061-L1104) · [Before (L131-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L131-L147)

```diff
-           (hZ += ZZ ? 1 : -1, ZZ) ? null === (fZ = yZ._autoResume) || void 0 === fZ || fZ.call(yZ): null === (QZ = yZ._autoSuspend) || void 0 === QZ || QZ.call(yZ)
-         },
-         sleep: () => {
-           var fZ;
-           if (hZ > 0 || "suspending" === yZ.state || "running" !== ZZ.state) return;
-           JZ(), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ);
-           const QZ = yZ._suspendTimer;
-           if (null === QZ || void 0 === QZ) return;
-           clearTimeout(QZ), yZ._suspendTimer = null, yZ.state = "suspending";
-           const aZ = () => {
-             var ZZ, fZ;
-             (yZ.state = "suspended", yZ._resumeAfterSuspend) && (delete yZ._resumeAfterSuspend, null === (ZZ = yZ._autoResume) || void 0 === ZZ || ZZ.call(yZ), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ))
-           };
-           ZZ.suspend().then(aZ, aZ)
-         },
-         wake: cZ
- ... (1 more removed lines; see GitHub link above)
+           return {
+             texture: null !== (Bh = hh.texture) && void 0 !== Bh ? Bh : hh.soft ? kh : "square_particle",
+             capacity: bh,
+             minLifeTime: hh.life[0] / xh,
+             maxLifeTime: hh.life[1] / xh,
+             minEmitPower: hh.power[0] * xh,
+             maxEmitPower: hh.power[1] * xh,
+             minSize: hh.size[0],
+             maxSize: hh.size[1],
+             emitRate: 0,
+             gravity: [0, hh.lift * xh * xh, 0],
+             dir1: [-hh.spread, 1, -hh.spread],
+             dir2: [hh.spread, 1, hh.spread],
+             colorGradients: hh.ramp ? (Vh = hh.ramp, Vh.map((hh => {
+               let {
+                 at: bh,
+ ... (28 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L151` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1116-L1117) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L151)

```diff
-       yZ._suspendTimer && (clearTimeout(yZ._suspendTimer), yZ._suspendTimer = null)
+       return "undefined" !== typeof window && (hh = (0, Vh.isMobile)(), bh = (0, xh.e)(), hh && null !== bh && kh.has(bh));
+       var hh, bh
```

#### 20. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L154-L158` → after: `L1136-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1136-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1136-L1163) · [Before (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L154-L158)

```diff
-     function cZ() {
-       const ZZ = yZ.ctx;
-       if (ZZ && "running" !== ZZ.state) {
-         if ("suspending" === yZ.state) return yZ._resumeAfterSuspend = !0, void ZZ.resume().catch((() => {}));
-         JZ(), ZZ.resume().then(AZ, (() => {}))
+     function vh(hh) {
+       const bh = xh.l[hh];
+       return !!bh && hh !== xh.d && !bh.model && !bh.DW && !1 !== bh.solid && !bh.QG
+     }
+     class Zh {
+       constructor(hh) {
+         this.model = hh, this.reshapeOffsets = [...Oh, [0, -1, 0]]
+       }
+       handles(hh) {
+         const bh = xh.l[hh];
+         return (null === bh || void 0 === bh ? void 0 : bh.model) === this.model && void 0 !== bh.attachedTop
+       }
+       affects(hh) {
+         return this.handles(hh) || vh(hh) || (0, kh.s)(xh.l[hh])
+       }
+       shape(hh, bh, Bh, Oh, Zh) {
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L162-L163` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1316-L1317) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L162-L163)

```diff
-     function bZ() {
-       "suspending" !== yZ.state ? AZ() : yZ._resumeAfterSuspend = !0
+     function Oh(hh) {
+       return "string" !== typeof hh ? hh : Object.hasOwn(kh, hh) ? kh[hh] : null
```

#### 22. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L166-L170` → after: `L1320-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1320-L1321) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L166-L170)

```diff
-     function AZ() {
-       var ZZ;
-       yZ.state = "running";
-       for (const fZ of yZ._howls) fZ._emit("resume");
-       null === (ZZ = yZ._autoSuspend) || void 0 === ZZ || ZZ.call(yZ)
+     function vh(hh, bh, Bh) {
+       return Math.min(Bh, Math.max(bh, hh))
```

#### 23. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L173-L175` → after: `L1324-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1324-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1324-L1346) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/133.js#L173-L175)

```diff
-     function WZ() {
-       var ZZ;
-       (yZ.volume(), yZ.ctx && yZ.autoUnlock) && (null === (ZZ = yZ._unlockAudio) || void 0 === ZZ || ZZ.call(yZ))
+     function Zh(hh) {
+       const bh = vh(hh.durationMs, 10, 500),
+         Bh = vh(hh.attackMs, 0, bh),
+         {
+           intonation: Vh
+         } = hh;
+       return {
+         waveform: xh.includes(hh.waveform) ? hh.waveform : "sine",
+         pitchHz: vh(hh.pitchHz, 20, 4e3),
+         glideSemitones: vh(hh.glideSemitones, -24, 24),
+         durationMs: bh,
+         attackMs: Bh,
+         releaseMs: vh(hh.releaseMs, 0, bh - Bh),
+         lowpassHz: null === hh.lowpassHz ? null : vh(hh.lowpassHz, 20, 2e4),
+         volume: vh(hh.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [133, 134, 262];
+ export const ids = [134];
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/134.js#L4)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8465: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/134.js#L15-L17)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/134.js#L23)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/134.js#L35)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/134.js#L79)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/134.js#L104)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/134.js#L177)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [133, 135];
+ export const ids = [134, 135, 264];
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L106` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L4-L17) · [Before (L4-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/135.js#L4-L106)

```diff
-   39533: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       countDecodesAs: () => CZ,
-       decodedAudio: () => KZ
-     });
-     var aZ = QZ(6382),
-       sZ = QZ(1866),
-       GZ = QZ(8451);
-     const pZ = GZ.Howler,
-       yZ = new Map;
-     let rZ = 0;
-     const NZ = {
-         song: 0,
-         sound: 0
-       },
-       gZ = new WeakMap,
- ... (87 more removed lines; see GitHub link above)
+   14125: (hh, bh, Bh) => {
+     async function xh(hh) {
+       const bh = await fetch(hh, {
+         priority: "low"
+       });
+       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
+       const Bh = bh.body.getReader();
+       for (; !(await Bh.read()).done;);
+     }
+     Bh.d(bh, {
+       c: () => xh
+     })
+   },
+   8465: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L117-L119` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L28-L30) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/135.js#L117-L119)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L125` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L36) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/135.js#L125)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L137` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L48) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/135.js#L137)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L181` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L92) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/135.js#L181)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L206` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L117) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/135.js#L206)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L279` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L190) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/135.js#L279)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [133, 135, 136];
+ export const ids = [134, 136, 137];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L4)

```diff
-   39533: (ZZ, fZ, QZ) => {
+   39497: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L9-L11)

```diff
-     var aZ = QZ(6382),
-       sZ = QZ(1866),
-       GZ = QZ(8451);
+     var xh = Bh(6461),
+       Vh = Bh(1876),
+       kh = Bh(8465);
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L50)

```diff
-               rZ += GZ - (null !== (aZ = null === (sZ = yZ.get(fZ)) || void 0 === sZ ? void 0 : sZ.bytes) && void 0 !== aZ ? aZ : 0), yZ.set(fZ, {
+               Zh += kh - (null !== (xh = null === (Vh = vh.get(bh)) || void 0 === Vh ? void 0 : Vh.bytes) && void 0 !== xh ? xh : 0), vh.set(bh, {
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L52)

```diff
-                 songBuffer: uZ(ZZ) ? QZ : null
+                 songBuffer: th(hh) ? Bh : null
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L67-L68` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L67-L68) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L67-L68)

```diff
-       return "song" === gZ.get(ZZ) && (0, sZ.l)("userAgentData" in navigator, navigator.userAgent)
-     }(0, aZ.f)(KZ);
+       return "song" === nh.get(hh) && (0, Vh.k)("userAgentData" in navigator, navigator.userAgent)
+     }(0, xh.h)(Th);
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L106)

```diff
-   39567: (ZZ, fZ, QZ) => {
+   14125: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L111)

```diff
-       if (!fZ.ok) throw new Error(`Fetching ${ZZ} failed: HTTP ${fZ.status}`);
+       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L116)

```diff
-       b: () => aZ
+       c: () => xh
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L119)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8465: (hh, bh, Bh) => {
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L130-L132` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L130-L132) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L130-L132)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L138)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L150)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L194)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L219)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L292)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L296)

```diff
-   39545: (ZZ, fZ, QZ) => {
+   14156: (hh, bh, Bh) => {
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L303)

```diff
-         GZ: pZ = () => !1
+         Zh: Oh = () => !1
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L317)

```diff
-       b: () => aZ
+       e: () => xh
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L320)

```diff
-   39560: (ZZ, fZ, QZ) => {
+   14167: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L324-L325) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L324-L325)

```diff
-       g: () => GZ,
-       j: () => sZ
+       h: () => kh,
+       k: () => Vh
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L378-L380` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L378-L380) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L378-L380)

```diff
-   39538: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => aZ
+   39501: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L384-L385` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L384-L386) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L384-L385)

```diff
-   39554: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
+   14162: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Wh,
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L387-L392` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L388-L392) · [Before (L387-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L387-L392)

```diff
-       f: () => KZ,
-       g: () => vZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(1265),
-       GZ = QZ(39560),
+       f: () => Hh
+     });
+     var xh = Bh(19),
+       Vh = Bh(1230),
+       kh = Bh(14167),
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L394)

```diff
-       yZ = QZ(944);
+       vh = Bh(913);
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L398)

```diff
-           (0, sZ.b)(fZ(), (() => {
+           (0, Vh.e)(bh(), (() => {
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L402)

```diff
-         GZ = pZ.l.subscribe("appManagerUpdated|gameState", (fZ => {
+         kh = Oh.i.subscribe("appManagerUpdated|gameState", (bh => {
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L412)

```diff
-             return (0, sZ.f)(QZ) || "inGame" === QZ && !ZZ.settled
+             return (0, Vh.h)(Bh) || "inGame" === Bh && !hh.settled
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L427)

```diff
-           pZ.l.unsubscribe(GZ)
+           Oh.i.unsubscribe(kh)
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L431-L433` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L431-L433) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L431-L433)

```diff
-     const NZ = () => aZ.e.get("gameState"),
-       gZ = rZ(GZ.g, NZ, yZ.i),
-       IZ = rZ(GZ.j, NZ, yZ.i),
+     const Rh = () => xh.d.get("gameState"),
+       nh = Zh(kh.h, Rh, vh.h),
+       oh = Zh(kh.k, Rh, vh.h),
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L438-L445` → after: `L438-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L438-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L438-L454) · [Before (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L438-L445)

```diff
-   39564: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ
-     });
-     var aZ = QZ(13968),
-       sZ = QZ(39567),
-       GZ = QZ(8451),
-       pZ = QZ(39545);
+   14142: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh,
+       e: () => Zh
+     });
+     var xh = Bh(14148),
+       Vh = Bh(14125),
+       kh = Bh(8465),
+       Oh = Bh(14156);
+ 
+     function vh(hh, bh) {
+       return hh.find((hh => {
+         var Bh;
+         const xh = null === (Bh = /\.([^.]+)$/.exec(hh.split("?", 1)[0])) || void 0 === Bh ? void 0 : Bh[1];
+         return void 0 !== xh && bh(xh.toLowerCase())
+       }))
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L450-L455` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L459) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L450-L455)

```diff
-           const QZ = (sZ = (0, aZ.q)(fZ).src, GZ = ZZ.canPlay, sZ.find((ZZ => {
-             var fZ;
-             const QZ = null === (fZ = /\.([^.]+)$/.exec(ZZ.split("?", 1)[0])) || void 0 === fZ ? void 0 : fZ[1];
-             return void 0 !== QZ && GZ(QZ.toLowerCase())
-           })));
-           var sZ, GZ;
+           const Bh = vh((0, xh.r)(bh).src, hh.canPlay);
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L462-L463` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L466-L467) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L462-L463)

```diff
-         fZ.has(rZ) || (fZ.add(rZ), NZ.push(...sZ((0, aZ.j)(rZ).filter((ZZ => ZZ !== GZ)))));
-         const [gZ, IZ] = null !== (yZ = [...aZ.e].find((ZZ => {
+         bh.has(Zh) || (bh.add(Zh), Rh.push(...Vh((0, xh.l)(Zh).filter((hh => hh !== kh)))));
+         const [nh, oh] = null !== (vh = [...xh.b].find((hh => {
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L466` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L470) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L466)

```diff
-         }))) && void 0 !== yZ ? yZ : [void 0, []];
+         }))) && void 0 !== vh ? vh : [void 0, []];
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L469` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L473) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L469)

```diff
-           for (const ZZ of IZ) fZ.has(ZZ) || (fZ.add(ZZ), NZ.push(...sZ((0, aZ.j)(ZZ))))
+           for (const hh of oh) bh.has(hh) || (bh.add(hh), Rh.push(...Vh((0, xh.l)(hh))))
```

#### 36. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L471` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L475) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L471)

```diff
-         NZ.length > 0 && (0, pZ.b)(NZ, ZZ)
+         Rh.length > 0 && (0, Oh.e)(Rh, hh)
```

#### 37. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L474-L475` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L478-L479) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L474-L475)

```diff
-       ...QZ(39554).c,
-       fetchFile: sZ.b,
+       ...Bh(14162).b,
+       fetchFile: Vh.c,
```

#### 38. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L479-L480` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L483-L485) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L479-L480)

```diff
-   39569: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
+   39509: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => mh,
```

#### 39. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L482-L483` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L487) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L482-L483)

```diff
-       g: () => zZ,
-       k: () => qZ
+       h: () => fh
```

#### 40. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L486` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L490) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L486)

```diff
-       sZ = QZ(8451);
+       Vh = Bh(8465);
```

#### 41. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L516` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L520) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L516)

```diff
-       ZZ !== vZ && (0, aZ.l)("audio") && (0, aZ.i)("audio", "lava: muffle " + (ZZ ? "on" : "off")), vZ = ZZ, hZ()
+       hh !== Hh && (0, xh.m)("audio") && (0, xh.h)("audio", "lava: muffle " + (hh ? "on" : "off")), Hh = hh, Kh()
```

#### 42. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L526-L527` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L530-L531) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L526-L527)

```diff
-       if (!fZ || !QZ) return IZ = null, void((0, aZ.l)("audio") && (0, aZ.i)("audio", `muffle: no audio output yet, not muffled (${null!==ZZ&&void 0!==ZZ?ZZ:"out"})`));
-       IZ = ZZ, null !== CZ && (clearTimeout(CZ), CZ = null), NZ && NZ.context === fZ && gZ || (NZ = fZ.createBiquadFilter(), NZ.type = "lowpass", NZ.Q.value = GZ[null !== ZZ && void 0 !== ZZ ? ZZ : "water"].q, gZ = !1);
+       if (!bh || !Bh) return oh = null, void((0, xh.m)("audio") && (0, xh.h)("audio", `muffle: no audio output yet, not muffled (${null!==hh&&void 0!==hh?hh:"out"})`));
+       oh = hh, null !== Wh && (clearTimeout(Wh), Wh = null), Rh && Rh.context === bh && nh || (Rh = bh.createBiquadFilter(), Rh.type = "lowpass", Rh.Q.value = kh[null !== hh && void 0 !== hh ? hh : "water"].q, nh = !1);
```

#### 43. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L537` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L541) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L537)

```diff
-         return gZ ? (qZ.setValueAtTime(qZ.value, hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(zZ.value, hZ), zZ.linearRampToValueAtTime(yZ, hZ + pZ)) : (qZ.setValueAtTime(uZ(fZ), hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(yZ, hZ), NZ.connect(fZ.destination), QZ. … [truncated]
+         return nh ? (fh.setValueAtTime(fh.value, Kh), Xh.cancelScheduledValues(Kh), Xh.setValueAtTime(Xh.value, Kh), Xh.linearRampToValueAtTime(vh, Kh + Oh)) : (fh.setValueAtTime(th(bh), Kh), Xh.cancelScheduledValues(Kh), Xh.setValueAtTime(vh, Kh), Rh.connect(bh.destination), Bh. … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L552` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L556) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L552)

```diff
-       ZZ && ZZ.context === fZ && (ZZ.connect(fZ.destination), JZ(ZZ, NZ)), NZ.disconnect(), (0, aZ.l)("audio") && (0, aZ.i)("audio", "muffle: low-pass out of the graph")
+       hh && hh.context === bh && (hh.connect(bh.destination), lh(hh, Rh)), Rh.disconnect(), (0, xh.m)("audio") && (0, xh.h)("audio", "muffle: low-pass out of the graph")
```

#### 45. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L563-L566` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L567-L570) · [Before (L563-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L563-L566)

```diff
-   39577: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       e: () => aZ
+   39514: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh,
+       i: () => xh
```

#### 46. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L634` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L638) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/136.js#L634)

```diff
-         return ZZ ? fZ : null
+         return hh ? bh : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [133, 137];
+ export const ids = [134, 137];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L4)

```diff
-   42707: (ZZ, fZ, QZ) => {
+   39497: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L6)

```diff
-       recoverAudio: () => yZ
+       countDecodesAs: () => Wh,
+       decodedAudio: () => Th
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L11` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L9-L32) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L8-L11)

```diff
-     var aZ = QZ(1173),
-       sZ = QZ(8451),
-       GZ = QZ(7631);
-     let pZ = null;
+     var xh = Bh(6461),
+       Vh = Bh(1876),
+       kh = Bh(8465);
+     const Oh = kh.Howler,
+       vh = new Map;
+     let Zh = 0;
+     const Rh = {
+         song: 0,
+         sound: 0
+       },
+       nh = new WeakMap,
+       oh = new WeakSet;
+ 
+     function Wh(hh, bh) {
+       return nh.set(hh, bh), hh
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L14-L31` → after: `L35-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L35-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L35-L103) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L14-L31)

```diff
-       var fZ;
-       const QZ = sZ.howlerOutput.ctx;
-       if (!QZ) return;
-       if (null === (fZ = pZ) || void 0 === fZ || fZ.abort(), pZ = null, "hidden" !== document.visibilityState && ("running" === QZ.state ? (0, sZ.howlerResumed)() : (0, sZ.resumeHowler)(), ZZ()), "running" === QZ.state) return;
-       const yZ = new AbortController;
-       pZ = yZ;
-       const rZ = ZZ => {
-         "running" !== QZ.state ? (0, aZ.b)(ZZ.timeStamp, sZ.resumeHowler) : yZ.abort()
-       };
-       for (const aZ of GZ.e) document.addEventListener(aZ, rZ, {
-         capture: !0,
-         signal: yZ.signal
-       });
-       QZ.addEventListener("statechange", (() => {
-         "running" === QZ.state && yZ.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (oh.has(hh)) return;
+       oh.add(hh);
+       const bh = 1 === hh.decodeAudioData.length,
+         Bh = hh.decodeAudioData.bind(hh);
+       hh.decodeAudioData = (hh, xh, Vh) => {
+         const kh = hh => {
+           const bh = Oh._howls.filter((hh => "loaded" !== hh._state));
+           try {
+             null === xh || void 0 === xh || xh(hh)
+           } finally {
+             const Bh = bh.find((hh => "loaded" === hh._state));
+             void 0 !== Bh && "string" === typeof Bh._src && function(hh, bh, Bh) {
+               var xh, Vh;
+               const kh = Bh.length * Bh.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
+                 Oh = nh.get(hh);
+               Zh += kh - (null !== (xh = null === (Vh = vh.get(bh)) || void 0 === Vh ? void 0 : Vh.bytes) && void 0 !== xh ? xh : 0), vh.set(bh, {
+ ... (53 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L34` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L106) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L34)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8465: (hh, bh, Bh) => {
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L45-L47` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L117-L119) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L45-L47)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L53` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L125) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L53)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L65` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L137) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L65)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L109` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L181) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L109)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L134` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L206) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L134)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L207` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L279) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/137.js#L207)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/138.js#L3)

```diff
- export const ids = [138];
+ export const ids = [134, 138];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L4-L21) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/138.js#L5-L9)

```diff
-   8455: (ZZ, fZ, QZ) => {
-     var aZ;
-     ! function() {
-       var sZ = function() {
-         this.init()
+   42673: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       recoverAudio: () => vh
+     });
+     var xh = Bh(1123),
+       Vh = Bh(8465),
+       kh = Bh(7675);
+     let Oh = null;
+ 
+     function vh(hh) {
+       var bh;
+       const Bh = Vh.howlerOutput.ctx;
+       if (!Bh) return;
+       if (null === (bh = Oh) || void 0 === bh || bh.abort(), Oh = null, "hidden" !== document.visibilityState && ("running" === Bh.state ? (0, Vh.howlerResumed)() : (0, Vh.resumeHowler)(), hh()), "running" === Bh.state) return;
+       const vh = new AbortController;
+       Oh = vh;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L23-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L23-L106) · [Before (L11-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/138.js#L11-L163)

```diff
-       sZ.prototype = {
-         init: function() {
-           var ZZ = this || GZ;
-           return ZZ._counter = 1e3, ZZ._html5AudioPool = [], ZZ.html5PoolSize = 10, ZZ._codecs = {}, ZZ._howls = [], ZZ._muted = !1, ZZ._volume = 1, ZZ._canPlayEvent = "canplaythrough", ZZ._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, Z … [truncated]
-         },
-         volume: function(ZZ) {
-           var fZ = this || GZ;
-           if (ZZ = parseFloat(ZZ), fZ.ctx || KZ(), "undefined" !== typeof ZZ && ZZ >= 0 && ZZ <= 1) {
-             if (fZ._volume = ZZ, fZ._muted) return fZ;
-             fZ.usingWebAudio && fZ.masterGain.gain.setValueAtTime(ZZ, GZ.ctx.currentTime);
-             for (var QZ = 0; QZ < fZ._howls.length; QZ++)
-               if (!fZ._howls[QZ]._webAudio)
-                 for (var aZ = fZ._howls[QZ]._getSoundIds(), sZ = 0; sZ < aZ.length; sZ++) {
-                   var pZ = fZ._howls[QZ]._soundById(aZ[sZ]);
-                   pZ && pZ._node && (pZ._node.volume = pZ._volume * ZZ)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const xh of kh.c) document.addEventListener(xh, Zh, {
+         capture: !0,
+         signal: vh.signal
+       });
+       Bh.addEventListener("statechange", (() => {
+         "running" === Bh.state && vh.abort()
+       }), {
+         signal: vh.signal
+       })
+     }
+   },
+   8465: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       Howl: () => Vh.Howl,
+       Howler: () => Vh.Howler,
+       howlerOutput: () => Zh,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L108-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L108-L136) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/138.js#L165-L168)

```diff
-       };
-       var GZ = new sZ,
-         pZ = function(ZZ) {
-           ZZ.src && 0 !== ZZ.src.length ? this.init(ZZ) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+       const hh = vh.ctx;
+       if (vh._audioUnlocked || !hh) return;
+       vh.autoUnlock = !1;
+       const bh = hh.createBuffer(1, 1, 22050);
+       vh._scratchBuffer = bh;
+       const Bh = new AbortController;
+       let xh = "afterPaint";
+       const Vh = () => {
+           var xh;
+           if (vh._audioUnlocked) return;
+           null === (xh = vh._autoResume) || void 0 === xh || xh.call(vh);
+           const Vh = hh.createBufferSource();
+           Vh.buffer = bh, Vh.connect(hh.destination), Vh.start(0), hh.resume().catch((() => {})), Vh.onended = () => {
+             Vh.disconnect(0), vh._audioUnlocked = !0, Bh.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L138-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L138-L172) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/138.js#L170-L266)

```diff
-       pZ.prototype = {
-         init: function(ZZ) {
-           var fZ = this;
-           return GZ.ctx || KZ(), fZ._autoplay = ZZ.autoplay || !1, fZ._format = "string" !== typeof ZZ.format ? ZZ.format : [ZZ.format], fZ._html5 = ZZ.html5 || !1, fZ._muted = ZZ.mute || !1, fZ._loop = ZZ.loop || !1, fZ._pool = ZZ.pool || 5, fZ._preload = "boolean" !== typeof ZZ … [truncated]
-             method: ZZ.xhr && ZZ.xhr.method ? ZZ.xhr.method : "GET",
-             headers: ZZ.xhr && ZZ.xhr.headers ? ZZ.xhr.headers : null,
-             withCredentials: !(!ZZ.xhr || !ZZ.xhr.withCredentials) && ZZ.xhr.withCredentials
-           }, fZ._duration = 0, fZ._state = "unloaded", fZ._sounds = [], fZ._endTimers = {}, fZ._queue = [], fZ._playLock = !1, fZ._onend = ZZ.onend ? [{
-             fn: ZZ.onend
-           }] : [], fZ._onfade = ZZ.onfade ? [{
-             fn: ZZ.onfade
-           }] : [], fZ._onload = ZZ.onload ? [{
-             fn: ZZ.onload
-           }] : [], fZ._onloaderror = ZZ.onloaderror ? [{
-             fn: ZZ.onloaderror
-           }] : [], fZ._onplayerror = ZZ.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const kh of ["touchstart", "touchend"]) document.addEventListener(kh, Zh, {
+         capture: !0,
+         signal: Bh.signal
+       });
+       for (const kh of Oh.b) document.addEventListener(kh, Rh, {
+         capture: !0,
+         signal: Bh.signal
+       })
+     });
+     let Kh = 0;
+     const mh = null === (xh = vh._autoSuspend) || void 0 === xh ? void 0 : xh.bind(Vh.Howler);
+ 
+     function wh() {
+       Qh();
+       const {
+         ctx: hh,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L174-L188) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/138.js#L268-L891)

```diff
-           if (!(NZ >= KZ)) {
-             var uZ = yZ._node;
-             if (QZ._webAudio) {
-               var qZ = function() {
-                 QZ._playLock = !1, vZ(), QZ._refreshBuffer(yZ);
-                 var ZZ = yZ._muted || QZ._muted ? 0 : yZ._volume;
-                 uZ.gain.setValueAtTime(ZZ, GZ.ctx.currentTime), yZ._playStart = GZ.ctx.currentTime, "undefined" === typeof uZ.bufferSource.start ? yZ._loop ? uZ.bufferSource.noteGrainOn(0, NZ, 86400) : uZ.bufferSource.noteGrainOn(0, NZ, gZ) : yZ._loop ? uZ.bufferSource.start(0, N … [truncated]
-                   QZ._emit("play", yZ._id), QZ._loadQueue()
-                 }), 0)
-               };
-               "running" === GZ.state && "interrupted" !== GZ.ctx.state ? qZ() : (QZ._playLock = !0, QZ.once("resume", qZ), QZ._clearTimer(yZ._id))
-             } else {
-               var zZ = function() {
-                 uZ.currentTime = NZ, uZ.muted = yZ._muted || QZ._muted || GZ._muted || uZ.muted, uZ.volume = yZ._volume * GZ.volume(), uZ.playbackRate = yZ._rate;
-                 try {
-                   var aZ = uZ.play();
- ... (608 more removed lines; see GitHub link above)
+           hh.suspend().then(xh, xh)
+         },
+         wake: Ch
+       } : null
+     }
+ 
+     function lh() {
+       vh._suspendTimer && (clearTimeout(vh._suspendTimer), vh._suspendTimer = null)
+     }
+ 
+     function Ch() {
+       const hh = vh.ctx;
+       if (hh && "running" !== hh.state) {
+         if ("suspending" === vh.state) return vh._resumeAfterSuspend = !0, void hh.resume().catch((() => {}));
+         lh(), hh.resume().then(Yh, (() => {}))
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L190-L209) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/138.js#L893)

```diff
-     }()
+     }
+ 
+     function ih() {
+       "suspending" !== vh.state ? Yh() : vh._resumeAfterSuspend = !0
+     }
+ 
+     function Yh() {
+       var hh;
+       vh.state = "running";
+       for (const bh of vh._howls) bh._emit("resume");
+       null === (hh = vh._autoSuspend) || void 0 === hh || hh.call(vh)
+     }
+ 
+     function Qh() {
+       var hh;
+       (vh.volume(), vh.ctx && vh.autoUnlock) && (null === (hh = vh._unlockAudio) || void 0 === hh || hh.call(vh))
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L182` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L5-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L5-L163) · [Before (L4-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/139.js#L4-L182)

```diff
-   8475: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => CZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
- 
-     function CZ(ZZ) {
-       let {
- ... (163 more removed lines; see GitHub link above)
+   8467: (hh, bh, Bh) => {
+     var xh;
+     ! function() {
+       var Vh = function() {
+         this.init()
+       };
+       Vh.prototype = {
+         init: function() {
+           var hh = this || kh;
+           return hh._counter = 1e3, hh._html5AudioPool = [], hh.html5PoolSize = 10, hh._codecs = {}, hh._howls = [], hh._muted = !1, hh._volume = 1, hh._canPlayEvent = "canplaythrough", hh._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, h … [truncated]
+         },
+         volume: function(hh) {
+           var bh = this || kh;
+           if (hh = parseFloat(hh), bh.ctx || Th(), "undefined" !== typeof hh && hh >= 0 && hh <= 1) {
+             if (bh._volume = hh, bh._muted) return bh;
+             bh.usingWebAudio && bh.masterGain.gain.setValueAtTime(hh, kh.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L184-L248` → after: `L165-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L165-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L165-L782) · [Before (L184-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/139.js#L184-L248)

```diff
-       }), [QZ, ...fZ]);
-       return [yZ, (0, aZ.useCallback)((ZZ => {
-         rZ((fZ => "loaded" === fZ.status ? {
-           status: "loaded",
-           data: ZZ(fZ.data)
-         } : fZ))
-       }), [])]
-     }
- 
-     function GZ(ZZ, fZ, QZ, aZ) {
-       return sZ(ZZ, fZ, QZ, aZ)[0]
-     }
- 
-     function pZ() {
-       for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-       return fZ.some((ZZ => "error" === ZZ.status)) ? "error" : fZ.some((ZZ => "loading" === ZZ.status)) ? "loading" : "ready"
- ... (49 more removed lines; see GitHub link above)
+       };
+       var kh = new Vh,
+         Oh = function(hh) {
+           hh.src && 0 !== hh.src.length ? this.init(hh) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       Oh.prototype = {
+         init: function(hh) {
+           var bh = this;
+           return kh.ctx || Th(), bh._autoplay = hh.autoplay || !1, bh._format = "string" !== typeof hh.format ? hh.format : [hh.format], bh._html5 = hh.html5 || !1, bh._muted = hh.mute || !1, bh._loop = hh.loop || !1, bh._pool = hh.pool || 5, bh._preload = "boolean" !== typeof hh … [truncated]
+             method: hh.xhr && hh.xhr.method ? hh.xhr.method : "GET",
+             headers: hh.xhr && hh.xhr.headers ? hh.xhr.headers : null,
+             withCredentials: !(!hh.xhr || !hh.xhr.withCredentials) && hh.xhr.withCredentials
+           }, bh._duration = 0, bh._state = "unloaded", bh._sounds = [], bh._endTimers = {}, bh._queue = [], bh._playLock = !1, bh._onend = hh.onend ? [{
+             fn: hh.onend
+           }] : [], bh._onfade = hh.onfade ? [{
+             fn: hh.onfade
+ ... (602 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L250-L253` → after: `L784-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L784-L789) · [Before (L250-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/139.js#L250-L253)

```diff
-         for (let rZ = sZ.exec(ZZ); rZ; rZ = sZ.exec(ZZ)) {
-           const QZ = CZ(ZZ, fZ, rZ.index) - rZ.index;
-           if (rZ[0] = rZ[0].slice(QZ), rZ.index += QZ, GZ.push(rZ), !fZ.global) break;
-           sZ.lastIndex = pZ(rZ)
+         for (var kh = xh._getSoundIds(Bh), Oh = 0; Oh < kh.length; Oh++) {
+           var vh = xh._soundById(kh[Oh]);
+           if (vh) {
+             if ("number" !== typeof hh) return vh._stereo;
+             vh._stereo = hh, vh._pos = [hh, 0, 0], vh._node && (vh._pannerAttr.panningModel = "equalpower", vh._panner && vh._panner.pan || bh(vh, Vh), "spatial" === Vh ? "undefined" !== typeof vh._panner.positionX ? (vh._panner.positionX.setValueAtTime(hh, Howler.ctx.currentTime … [truncated]
+           }
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L256-L263` → after: `L792-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L792-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L792-L811) · [Before (L256-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/139.js#L256-L263)

```diff
-       }(ZZ, fZ, QZ.notAfter) : function(ZZ, fZ, QZ) {
-         const aZ = new RegExp(fZ.source, `${fZ.flags.replace(/[gy]/g,"")}g`),
-           sZ = [];
-         for (let GZ = aZ.exec(ZZ); GZ; GZ = aZ.exec(ZZ))
-           if (!QZ || QZ(GZ)) {
-             if (sZ.push(GZ), !fZ.global) break;
-             "" === GZ[0] && (aZ.lastIndex = CZ(ZZ, fZ, aZ.lastIndex))
-           } else aZ.lastIndex = CZ(ZZ, fZ, GZ.index);
+       }, Howl.prototype.pos = function(hh, Bh, xh, Vh) {
+         var kh = this;
+         if (!kh._webAudio) return kh;
+         if ("loaded" !== kh._state) return kh._queue.push({
+           event: "pos",
+           action: function() {
+             kh.pos(hh, Bh, xh, Vh)
+           }
+         }), kh;
+         if (Bh = "number" !== typeof Bh ? 0 : Bh, xh = "number" !== typeof xh ? -.5 : xh, "undefined" === typeof Vh) {
+           if ("number" !== typeof hh) return kh._pos;
+           kh._pos = [hh, Bh, xh]
+         }
+         for (var Oh = kh._getSoundIds(Vh), vh = 0; vh < Oh.length; vh++) {
+           var Zh = kh._soundById(Oh[vh]);
+           if (Zh) {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L265-L473` → after: `L813-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L813-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L813-L891) · [Before (L265-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/139.js#L265-L473)

```diff
-       }(ZZ, fZ, QZ)
-     }
- 
-     function gZ(ZZ, fZ, QZ, aZ) {
-       let sZ = "",
-         GZ = 0;
-       for (const pZ of NZ(ZZ, fZ, QZ)) sZ += ZZ.slice(GZ, pZ.index) + aZ(pZ), GZ = pZ.index + pZ[0].length;
-       return sZ + ZZ.slice(GZ)
-     }
- 
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = [];
-       let sZ = 0;
-       for (const GZ of NZ(ZZ, fZ, QZ)) aZ.push(ZZ.slice(sZ, GZ.index)), sZ = GZ.index + GZ[0].length;
-       return [...aZ, ZZ.slice(sZ)]
-     }
- ... (193 more removed lines; see GitHub link above)
+       }, Howl.prototype.orientation = function(hh, Bh, xh, Vh) {
+         var kh = this;
+         if (!kh._webAudio) return kh;
+         if ("loaded" !== kh._state) return kh._queue.push({
+           event: "orientation",
+           action: function() {
+             kh.orientation(hh, Bh, xh, Vh)
+           }
+         }), kh;
+         if (Bh = "number" !== typeof Bh ? kh._orientation[1] : Bh, xh = "number" !== typeof xh ? kh._orientation[2] : xh, "undefined" === typeof Vh) {
+           if ("number" !== typeof hh) return kh._orientation;
+           kh._orientation = [hh, Bh, xh]
+         }
+         for (var Oh = kh._getSoundIds(Vh), vh = 0; vh < Oh.length; vh++) {
+           var Zh = kh._soundById(Oh[vh]);
+           if (Zh) {
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L475-L479` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L893-L894) · [Before (L475-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/139.js#L475-L479)

```diff
-       return aZ
-     }
-   },
-   10169: () => {},
-   8472: () => {}
+     }()
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   55201: ZZ => {
+   8484: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Wh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L7` → after: `L19-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L19-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L19-L47) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L6-L7)

```diff
-       var fZ = new Error("Cannot find module '" + ZZ + "'");
-       throw fZ.code = "MODULE_NOT_FOUND", fZ
+       let {
+         game: bh,
+         defer: Bh = !1
+       } = hh;
+       const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
+         Hh = void 0 !== Th.blurhash;
+       return (0, oh.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
+           loaderType: "Secondary"
+         }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
+           className: Vh()("SchematicImage", nh.e, {
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L11` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L50) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L11)

```diff
-   55259: (ZZ, fZ, QZ) => {
+   10183: (hh, bh, Bh) => {
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L14-L24` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L53-L56) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L14-L24)

```diff
-       d: () => sZ
-     });
-     const aZ = "Sends one question to the AI",
-       sZ = {
-         title: aZ,
-         "data-asks-ai": !0
-       }
-   },
-   55166: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
+       g: () => oh,
+       h: () => Hh,
+       j: () => Th,
+       l: () => Wh
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L26-L2318` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L58-L67) · [Before (L26-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L26-L2318)

```diff
-     const aZ = String.raw`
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
- ... (2277 more removed lines; see GitHub link above)
+     Bh(10190);
+     var xh = Bh(52),
+       Vh = Bh(1981),
+       kh = Bh(1467),
+       Oh = Bh(1835),
+       vh = Bh(1974),
+       Zh = Bh(1388),
+       Rh = Bh(10199),
+       nh = Bh(1364);
+     const oh = (0, xh.createContext)(!1);
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L2320-L3097` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L69-L71) · [Before (L2320-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L2320-L3097)

```diff
- 	}
- 	/** Game API */
- 	declare const api: GameApi;
- type EntityId = string
- type Pos = [number, number, number]
- type LifeformId = EntityId
- type PlayerId = LifeformId
- type PlayerDbId = string
- type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
- interface PlayerAttemptDamageOtherPlayerOpts {
- 	eId: PlayerId
- 	hitEId: PlayerId
- 	attemptedDmgAmt: number
- 	withItem: string
- 	bodyPartHit?: LifeformBodyPart
- 	attackDir?: number[]
- ... (762 more removed lines; see GitHub link above)
+     function Wh() {
+       return (0, xh.useContext)(oh)
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3099-L3100` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L73-L78) · [Before (L3099-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L3099-L3100)

```diff
- 	altYVelocityInaccuracy?: number
- 	altInaccuracyFromJump?: number
+     function Th() {
+       const {
+         userContext: hh
+       } = (0, Zh.e)(), [bh] = (0, Vh.e)();
+       return bh.get(Rh.q) === Rh.n && hh.playerHasRank("developer")
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3102` → after: `L80-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L80-L94) · [Before (L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L3102)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function Hh(hh) {
+       let {
+         to: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)();
+       return (0, nh.jsxs)(vh.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: bh,
+         children: [(0, nh.jsx)(Oh.b, {
+           name: "eye"
+         }), Bh("creatorMonetise:viewAsCreator")]
+       })
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3104` → after: `L96-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L96-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L96-L139) · [Before (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L3104)

```diff
- 	keepScopeOnShot?: boolean
+     function th(hh) {
+       let {
+         name: bh,
+         exitTo: Bh,
+         tabTo: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, kh.D)(), [Zh, Rh] = Vh("creatorMonetise:viewingAs", {
+         name: "\x01"
+       }).split("\x01");
+       return (0, nh.jsxs)("div", {
+         className: "CreatorViewBar",
+         children: [(0, nh.jsxs)("span", {
+           className: "CreatorViewBarText",
+           children: [(0, nh.jsx)(Oh.b, {
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3106` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L141-L145) · [Before (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L3106)

```diff
- 	aimZoomFactor?: number
+     function vh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Bh = (0, Vh.l)((0, xh.e)(hh), "monetise");
+       return bh ? `${Bh}&${kh}=${Oh}` : Bh
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3108-L3117` → after: `L147-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L147-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L147-L162) · [Before (L3108-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L3108-L3117)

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
+     function Zh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Bh = `${Vh.p.monetise}/${encodeURIComponent(hh)}`;
+       return bh ? `${Bh}?${kh}=${Oh}` : Bh
+     }
+     const Rh = "/docs/how-to-monetise-your-game"
+   },
+   10166: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Zh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(734),
+       Oh = Bh(1467),
+       vh = Bh(1364);
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3119-L3241` → after: `L164-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L164-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L164-L189) · [Before (L3119-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L3119-L3241)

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
+     function Zh(hh) {
+       let {
+         ccu: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Oh.D)();
+       return (0, vh.jsxs)("div", {
+         className: Vh()("StudioLiveCcu", {
+           StudioLiveCcuUnknown: null === bh
+         }),
+         children: [(0, vh.jsx)("span", {
+           className: "StudioLiveCcuDot"
+         }), Bh("studio:liveCcu", {
+           players: null === bh ? "-" : (0, kh.B)(bh)
+         })]
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3243-L3245` → after: `L191-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L191-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L191-L223) · [Before (L3243-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L3243-L3245)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function Vh(hh, bh, Bh, Vh) {
+       let {
+         keepOnReload: kh,
+         keepOnFailedReload: Oh = !1
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [vh, Zh] = (0, xh.useState)({
+         status: "loading"
+       });
+       (0, xh.useEffect)((() => {
+         if (!Bh) return;
+         let bh = !1;
+         return Zh((hh => "loaded" === hh.status && !0 === (null === kh || void 0 === kh ? void 0 : kh(hh.data)) ? hh : {
+           status: "loading"
+         })), hh().then((hh => {
+           bh || Zh({
+             status: "loaded",
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3247-L4189` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L225-L227) · [Before (L3247-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L3247-L4189)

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
- ... (927 more removed lines; see GitHub link above)
+     function kh(hh, bh, Bh, xh) {
+       return Vh(hh, bh, Bh, xh)[0]
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4191-L4452` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L229-L232) · [Before (L4191-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4191-L4452)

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
+     function Oh() {
+       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+       return bh.some((hh => "error" === hh.status)) ? "error" : bh.some((hh => "loading" === hh.status)) ? "loading" : "ready"
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4454` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L234) · [Before (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4454)

```diff
-   8460: (ZZ, fZ, QZ) => {
+   8471: (hh, bh, Bh) => {
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4462-L4463` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L242) · [Before (L4462-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4462-L4463)

```diff
-       h: () => NZ,
-       j: () => yZ,
+       i: () => Rh,
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4469` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L248-L249) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4469)

```diff
-       t: () => IZ
+       v: () => nh,
+       z: () => oh
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4483` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L263) · [Before (L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4483)

```diff
-       return ZZ.index > 0 && new RegExp(`[${fZ}]`).test(ZZ.input[ZZ.index - 1])
+       return hh.index > 0 && new RegExp(`[${bh}]`).test(hh.input[hh.index - 1])
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4491` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L271) · [Before (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4491)

```diff
-           sZ = new RegExp(`[^${QZ}](?:${fZ.source})`, `${aZ}g`),
+           Vh = new RegExp(`[^${Bh}](?:${bh.source})`, `${xh}g`),
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4497` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L277) · [Before (L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4497)

```diff
-           yZ = new RegExp(`(?:${fZ.source})`, `${aZ}y`).exec(ZZ);
+           vh = new RegExp(`(?:${bh.source})`, `${xh}y`).exec(hh);
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4509` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L289) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4509)

```diff
-         const aZ = new RegExp(fZ.source, `${fZ.flags.replace(/[gy]/g,"")}g`),
+         const xh = new RegExp(bh.source, `${bh.flags.replace(/[gy]/g,"")}g`),
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4536` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L316) · [Before (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4536)

```diff
-       return QZ + (fZ.unicode && (null !== (aZ = ZZ.codePointAt(QZ)) && void 0 !== aZ ? aZ : 0) > 65535 ? 2 : 1)
+       return Bh + (bh.unicode && (null !== (xh = hh.codePointAt(Bh)) && void 0 !== xh ? xh : 0) > 65535 ? 2 : 1)
```

#### 24. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4539` → after: `L319-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L319-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L319-L437) · [Before (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4539)

```diff
-   55247: ZZ => {
+   10122: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh,
+       i: () => vh,
+       l: () => kh,
+       o: () => Vh
+     });
+     var xh = Bh(10064);
+ 
+     function Vh(hh) {
+       return hh.split(" / ").pop()
+     }
+ 
+     function kh(hh, bh) {
+       return /^-?\d+$/.test(bh) ? `${hh} ${bh}` : bh
+     }
+ ... (103 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4541-L4542` → after: `L439-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L439-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L439-L507) · [Before (L4541-L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4541-L4542)

```diff
-       var fZ = new Error("Cannot find module '" + ZZ + "'");
-       throw fZ.code = "MODULE_NOT_FOUND", fZ
+       return hh.length > 3 && hh.endsWith("s") && !hh.endsWith("ss") ? hh.slice(0, -1) : hh
+     }
+   },
+   10064: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh,
+       f: () => kh,
+       g: () => Oh,
+       i: () => Vh,
+       m: () => vh,
+       p: () => nh,
+       r: () => Zh
+     });
+     const xh = "All Game Categories",
+       Vh = 120,
+       kh = 200,
+ ... (53 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4546-L4553` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L510-L511) · [Before (L4546-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/140.js#L4546-L4553)

```diff
-   55192: () => {},
-   55230: () => {},
-   55216: () => {},
-   55251: () => {},
-   55222: () => {},
-   55220: () => {},
-   55209: () => {},
-   55239: () => {}
+   10190: () => {},
+   8482: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L4-L17)

```diff
-   8475: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => CZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
- 
+   55325: hh => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L19-L44` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L6-L7) · [Before (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L19-L44)

```diff
-       let {
-         game: fZ
-       } = ZZ;
-       const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
-         KZ = void 0 !== CZ.blurhash;
-       return (0, IZ.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
-           loaderType: "Secondary"
-         }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
-           className: sZ()("SchematicImage", gZ.i, {
-             SchematicImageFadeIn: CZ.fadeIn && !KZ
-           }),
-           style: (0, gZ.e)(CZ),
- ... (10 more removed lines; see GitHub link above)
+       var bh = new Error("Cannot find module '" + hh + "'");
+       throw bh.code = "MODULE_NOT_FOUND", bh
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L47-L49` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L11-L14) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L47-L49)

```diff
-   8465: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => WZ
+   55390: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       d: () => Vh
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L51-L72` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L16-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L16-L35) · [Before (L51-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L51-L72)

```diff
-     QZ(8472);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(481),
-       yZ = QZ(1331),
-       rZ = QZ(746),
-       NZ = QZ(1509),
-       gZ = QZ(1422),
-       IZ = QZ(1957),
-       CZ = QZ(8475),
-       KZ = QZ(1909),
-       vZ = QZ(8482),
-       uZ = QZ(1923),
-       qZ = QZ(1970),
-       zZ = QZ(3124),
- ... (6 more removed lines; see GitHub link above)
+     const xh = "Sends one question to the AI",
+       Vh = {
+         title: xh,
+         "data-asks-ai": !0
+       }
+   },
+   55300: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh
+     });
+     const xh = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L74-L120` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L37-L41) · [Before (L74-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L74-L120)

```diff
-     function AZ() {
-       const {
-         t: ZZ
-       } = (0, NZ.J)(), fZ = (0, qZ.useNavigatePreserveSearch)(), QZ = (0, nZ.n)(), sZ = (0, aZ.useMemo)((() => [...oZ.c].sort(((fZ, aZ) => {
-         var sZ, GZ;
-         const pZ = (null !== (sZ = (0, nZ.d)(aZ, QZ)) && void 0 !== sZ ? sZ : 0) - (null !== (GZ = (0, nZ.d)(fZ, QZ)) && void 0 !== GZ ? GZ : 0);
-         return 0 !== pZ ? pZ : (0, cZ.s)(fZ, ZZ).localeCompare((0, cZ.s)(aZ, ZZ))
-       }))), [QZ, ZZ]);
-       return (0, bZ.jsxs)(bZ.Fragment, {
-         children: [(0, bZ.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, bZ.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: ZZ("studio:firstPartyGames")
-           })
-         }), (0, bZ.jsx)(vZ.b, {
- ... (31 more removed lines; see GitHub link above)
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L122-L233` → after: `L43-L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L43-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L43-L4454) · [Before (L122-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L122-L233)

```diff
-     function WZ() {
-       const {
-         t: ZZ
-       } = (0, NZ.J)(), fZ = (0, qZ.useNavigatePreserveSearch)(), {
-         userContext: QZ,
-         isUserContextUpdating: sZ
-       } = (0, gZ.d)(), {
-         isCreating: oZ,
-         create: nZ
-       } = (0, zZ.g)(), [WZ, SZ] = (0, aZ.useState)(null), [LZ, eZ] = (0, aZ.useState)(null), [MZ, XZ] = (0, aZ.useState)(!1);
-       (0, aZ.useEffect)((() => {
-         sZ || (XZ(!1), IZ.c.getPublishedGamePreviews(QZ, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
- ... (96 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4396 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L235` → after: `L4456-L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4456-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4456-L4461) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L235)

```diff
-   8490: (ZZ, fZ, QZ) => {
+   8471: (hh, bh, Bh) => {
+     function xh(hh) {
+       return {
+         notAfter: hh
+       }
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L237-L238` → after: `L4463-L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4463-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4463-L4471) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L237-L238)

```diff
-       b: () => gZ,
-       d: () => NZ
+       e: () => Zh,
+       i: () => Rh,
+       k: () => vh,
+       n: () => xh,
+       o: () => Vh,
+       q: () => kh,
+       s: () => Oh,
+       v: () => nh,
+       z: () => oh
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L240-L244` → after: `L4473-L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4473-L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4473-L4474) · [Before (L240-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L240-L244)

```diff
-     var aZ = QZ(746),
-       sZ = QZ(1509),
-       GZ = QZ(1794),
-       pZ = QZ(1994),
-       yZ = QZ(1395);
+     const Vh = xh("\\w$."),
+       kh = xh("\\w.,");
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L247-L264` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4477) · [Before (L247-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L247-L264)

```diff
-       let {
-         ccu: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), pZ = QZ("studio:liveCcu", {
-         players: (0, aZ.M)(fZ)
-       });
-       return (0, yZ.jsx)(GZ.h, {
-         tooltipInner: pZ,
-         hoverOnly: !0,
-         children: (0, yZ.jsx)("span", {
-           className: "StudioTableThumbnailCcu SmallTextBold",
-           role: "img",
-           "aria-label": pZ,
-           children: (0, aZ.M)(fZ)
- ... (2 more removed lines; see GitHub link above)
+       return bh => Zh(bh, hh)
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L268-L284` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4481) · [Before (L268-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L268-L284)

```diff
-       let {
-         thumbnail: fZ,
-         name: QZ,
-         ccu: aZ = null
-       } = ZZ;
-       return (0, yZ.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, yZ.jsxs)("div", {
-           className: "StudioTableThumbnail",
-           children: [fZ, null !== aZ && (0, yZ.jsx)(rZ, {
-             ccu: aZ
-           })]
-         }), (0, yZ.jsx)("span", {
-           className: "StudioTableGameName",
-           children: QZ
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return bh => !hh.test(bh.input.slice(0, bh.index))
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L287-L295` → after: `L4484-L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4484-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4484-L4485) · [Before (L287-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L287-L295)

```diff
-     function gZ(ZZ) {
-       let {
-         game: fZ
-       } = ZZ;
-       return (0, yZ.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, pZ.r)(fZ),
-         alt: ""
-       })
+     function Zh(hh, bh) {
+       return hh.index > 0 && new RegExp(`[${bh}]`).test(hh.input[hh.index - 1])
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L308-L330` → after: `L4543-L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4543-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4543-L4544) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L308-L330)

```diff
-       let {
-         columns: fZ,
-         rows: QZ,
-         getRowKey: sZ,
-         renderRow: yZ,
-         className: rZ,
-         style: NZ
-       } = ZZ;
-       return (0, pZ.jsxs)("table", {
-         className: GZ()("Table", rZ),
-         style: NZ,
-         children: [(0, pZ.jsx)("thead", {
-           children: (0, pZ.jsx)("tr", {
-             children: fZ.map((ZZ => (0, pZ.jsx)("th", {
-               children: ZZ.header
-             }, ZZ.key)))
- ... (7 more removed lines; see GitHub link above)
+       var bh = new Error("Cannot find module '" + hh + "'");
+       throw bh.code = "MODULE_NOT_FOUND", bh
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L333` → after: `L4548-L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4548-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4548-L4555) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/141.js#L333)

```diff
-   8472: () => {}
+   55320: () => {},
+   55362: () => {},
+   55339: () => {},
+   55378: () => {},
+   55355: () => {},
+   55348: () => {},
+   55332: () => {},
+   55370: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L4)

```diff
-   8475: (ZZ, fZ, QZ) => {
+   8484: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L6)

```diff
-       e: () => CZ
+       c: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L8)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L20` → after: `L10-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L10-L21) · [Before (L10-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L10-L20)

```diff
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
- 
-     function CZ(ZZ) {
-       let {
-         game: fZ
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
+ 
+     function Wh(hh) {
+       let {
+         game: bh,
+         defer: Bh = !1
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L23-L24` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L24-L27) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L23-L24)

```diff
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L28` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L31) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L28)

```diff
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L31` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L34) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L31)

```diff
-           className: sZ()("SchematicImage", gZ.i, {
+           className: Vh()("SchematicImage", nh.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L34-L35` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L37-L38) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L34-L35)

```diff
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
+           style: (0, nh.d)(Th),
+           children: (0, oh.jsx)(nh.b, {
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L40` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L43) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L40)

```diff
-           children: (0, IZ.jsx)(GZ.d, {
+           children: (0, oh.jsx)(kh.b, {
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L47` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L50) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L47)

```diff
-   10182: (ZZ, fZ, QZ) => {
+   8480: (hh, bh, Bh) => {
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L51-L53` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L54-L56) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L51-L53)

```diff
-     QZ(8472);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     Bh(8482);
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L55-L145` → after: `L58-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L58-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L58-L75) · [Before (L55-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L55-L145)

```diff
-       pZ = QZ(481),
-       yZ = QZ(10180),
-       rZ = QZ(1331),
-       NZ = QZ(746),
-       gZ = QZ(1323),
-       IZ = QZ(1509),
-       CZ = QZ(1957),
-       KZ = QZ(6969),
-       vZ = QZ(1422),
-       uZ = QZ(8475),
-       qZ = QZ(5331),
-       zZ = QZ(5333),
-       hZ = QZ(1909),
-       oZ = QZ(7498),
-       nZ = QZ(8482),
-       JZ = QZ(1923),
- ... (75 more removed lines; see GitHub link above)
+       Oh = Bh(429),
+       vh = Bh(1305),
+       Zh = Bh(734),
+       Rh = Bh(1467),
+       nh = Bh(1388),
+       oh = Bh(1965),
+       Wh = Bh(8484),
+       Th = Bh(1924),
+       Hh = Bh(8489),
+       th = Bh(1937),
+       fh = Bh(1974),
+       Xh = Bh(3125),
+       Kh = Bh(1835),
+       mh = Bh(1296),
+       wh = Bh(5084),
+       lh = Bh(8498),
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L151-L257` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L80-L85) · [Before (L151-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L151-L257)

```diff
-       } = (0, IZ.J)(), sZ = (0, cZ.useNavigatePreserveSearch)(), {
-         userContext: GZ,
-         isUserContextUpdating: LZ
-       } = (0, vZ.d)(), HZ = (0, AZ.n)(), [VZ, DZ] = (0, bZ.m)(), YZ = (OZ = VZ.get(EZ), XZ.some((ZZ => ZZ.scope === OZ)) ? OZ : iZ);
-       var OZ;
-       const FZ = function(ZZ) {
-           return pZ.fb.includes(ZZ) ? ZZ : null
-         }(VZ.get(tZ)),
-         TZ = (0, bZ.h)(VZ.get(bZ.e)),
-         [RZ, mZ] = (0, aZ.useState)(null),
-         [lZ, xZ] = (0, aZ.useState)(!1);
- 
-       function wZ(ZZ) {
-         DZ((fZ => {
-           (0, bZ.i)(fZ, EZ, ZZ.scope === iZ ? null : ZZ.scope), (0, bZ.i)(fZ, tZ, ZZ.category), (0, bZ.l)(fZ, ZZ.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), Bh = (0, wh.o)(), Vh = (0, xh.useMemo)((() => [...mh.e].sort(((bh, xh) => {
+         var Vh, kh;
+         const Oh = (null !== (Vh = (0, wh.e)(xh, Bh)) && void 0 !== Vh ? Vh : 0) - (null !== (kh = (0, wh.e)(bh, Bh)) && void 0 !== kh ? kh : 0);
+         return 0 !== Oh ? Oh : (0, Ch.k)(bh, hh).localeCompare((0, Ch.k)(xh, hh))
+       }))), [Bh, hh]);
+       return (0, ih.jsxs)(ih.Fragment, {
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L359` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L90-L108) · [Before (L262-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L262-L359)

```diff
-             children: QZ("studio:leaderboard")
-           })
-         }), (0, MZ.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!Zf && (0, MZ.jsx)("div", {
-             children: QZ("studio:leaderboardBanner")
-           }), Zf && (0, MZ.jsx)("div", {
-             children: QZ("studio:leaderboardDormantBanner")
-           }), (0, MZ.jsx)("div", {
-             children: QZ("studio:leaderboardMetricsBanner", {
-               days: pZ.lb
-             })
-           })]
-         }), jZ && (0, MZ.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: XZ.map((ZZ => (0, MZ.jsx)(hZ.U, {
- ... (82 more removed lines; see GitHub link above)
+             children: hh("studio:firstPartyGames")
+           })
+         }), (0, ih.jsx)(Hh.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: hh("general:game")
+           }, {
+             key: "ccu",
+             header: hh("studio:metricCcu")
+           }],
+           rows: Vh,
+           getRowKey: hh => hh,
+           renderRow: xh => {
+             var Vh;
+             return (0, ih.jsxs)("tr", {
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L361-L362` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L110-L116) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L361-L362)

```diff
-               children: [(0, MZ.jsx)(PZ, {
-                 position: ZZ.position
+               children: [(0, ih.jsx)("td", {
+                 children: (0, ih.jsx)(lh.g, {
+                   thumbnail: (0, ih.jsx)(lh.e, {
+                     game: xh
+                   }),
+                   name: (0, Ch.k)(xh, hh)
+                 })
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L364-L384` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L118) · [Before (L364-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L364-L384)

```diff
-                 children: (0, MZ.jsx)(SZ.d, {
-                   thumbnail: ZZ.thumbnail,
-                   name: ZZ.name,
-                   ccu: Zf ? null : ZZ.ccu
-                 })
-               }), (0, MZ.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === ZZ.owner && "-", null !== ZZ.owner && (0, MZ.jsx)(qZ.h, {
-                   playerSocialPreview: ZZ.owner,
-                   showLocation: !1
-                 })]
-               }), null === FZ && (0, MZ.jsx)("td", {
-                 children: (0, pZ.vb)(ZZ.category)
-               }), jZ && (0, MZ.jsx)(kZ, {
-                 discoverability: ZZ.discoverability
-               }), (0, MZ.jsx)(UZ, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, Zh.B)(null !== (Vh = (0, wh.e)(xh, Bh)) && void 0 !== Vh ? Vh : 0)
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L402-L417` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L125-L126) · [Before (L402-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L402-L417)

```diff
-   },
-   8490: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => gZ,
-       d: () => NZ
-     });
-     var aZ = QZ(746),
-       sZ = QZ(1509),
-       GZ = QZ(1794),
-       pZ = QZ(1994),
-       yZ = QZ(1395);
- 
-     function rZ(ZZ) {
-       let {
-         ccu: fZ
-       } = ZZ;
+ 
+     function Qh() {
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L420-L421` → after: `L129-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L129-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L129-L258) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L420-L421)

```diff
-       } = (0, sZ.J)(), pZ = QZ("studio:liveCcu", {
-         players: (0, aZ.M)(fZ)
+       } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), {
+         userContext: Bh,
+         isUserContextUpdating: Vh
+       } = (0, nh.e)(), {
+         isCreating: mh,
+         create: wh
+       } = (0, Xh.f)(), [Qh, Lh] = (0, xh.useState)(null), [ph, dh] = (0, xh.useState)(null), [Ih, Jh] = (0, xh.useState)(!1);
+       (0, xh.useEffect)((() => {
+         Vh || (Jh(!1), oh.c.getPublishedGamePreviews(Bh, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+ ... (114 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L423` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L260) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L423)

```diff
-       return (0, yZ.jsx)(GZ.h, {
+       return (0, vh.jsx)(kh.f, {
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L430` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L267) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L430)

```diff
-           children: (0, aZ.M)(fZ)
+           children: (0, xh.B)(bh)
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L461` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L298) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L461)

```diff
-         src: (0, pZ.r)(fZ),
+         src: (0, Oh.h)(bh),
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L466-L542` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L303) · [Before (L466-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L466-L542)

```diff
-   10191: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => IZ,
-       d: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(10180),
-       sZ = QZ(746),
-       GZ = QZ(1509),
-       pZ = QZ(4513),
-       yZ = QZ(1794),
-       rZ = QZ(1395);
- 
-     function NZ(ZZ) {
-       const fZ = (0, aZ.d)(ZZ);
-       return 0 === fZ ? (0, sZ.M)(Math.round(ZZ)) : ZZ.toLocaleString(void 0, {
- ... (61 more removed lines; see GitHub link above)
+   8489: (hh, bh, Bh) => {
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L546-L547` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L307-L308) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L546-L547)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L549` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L310) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L549)

```diff
-       pZ = QZ(1395);
+       Oh = Bh(1364);
```

#### 25. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L577-L608` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L338) · [Before (L577-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/142.js#L577-L608)

```diff
-   10180: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return Math.round(10 * ZZ) >= 1e3 ? 0 : Math.round(100 * ZZ) < 100 ? 2 : 1
-     }
- 
-     function sZ(ZZ) {
-       const {
-         earningsPerPlayer_total: fZ,
-         earningsPerPlayer_superGems: QZ,
-         earningsPerPlayer_memberCores: aZ
-       } = ZZ;
-       return void 0 === fZ || void 0 === QZ || void 0 === aZ ? null : {
-         total: fZ,
-         superGems: QZ,
-         memberCores: aZ
-       }
- ... (16 more removed lines; see GitHub link above)
+   8482: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L4)

```diff
-   8475: (ZZ, fZ, QZ) => {
+   8484: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L6)

```diff
-       e: () => CZ
+       c: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L8)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L10-L16)

```diff
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L20` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L20-L21) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L20)

```diff
-         game: fZ
+         game: bh,
+         defer: Bh = !1
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L23-L24` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L24-L27) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L23-L24)

```diff
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L28` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L31) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L28)

```diff
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L31` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L34) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L31)

```diff
-           className: sZ()("SchematicImage", gZ.i, {
+           className: Vh()("SchematicImage", nh.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L34-L35` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L37-L38) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L34-L35)

```diff
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
+           style: (0, nh.d)(Th),
+           children: (0, oh.jsx)(nh.b, {
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L40` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L43) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L40)

```diff
-           children: (0, IZ.jsx)(GZ.d, {
+           children: (0, oh.jsx)(kh.b, {
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L47-L49` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L50-L52) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L47-L49)

```diff
-   39825: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => CZ
+   10214: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => ch
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L51-L52` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L54-L56) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L51-L52)

```diff
-     var aZ = QZ(1581),
-       sZ = QZ(1360),
+     Bh(8482);
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L55-L69` → after: `L74-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L74-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L74-L100) · [Before (L55-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L55-L69)

```diff
-       yZ = QZ(1935),
-       rZ = QZ(2838),
-       NZ = QZ(2593),
-       gZ = QZ(1395);
- 
-     function IZ(ZZ) {
-       return Array.isArray(ZZ) ? ZZ.map((ZZ => "object" === typeof ZZ && "style" in ZZ && ZZ.style ? {
-         ...ZZ,
-         style: {
-           ...ZZ.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : ZZ)) : ZZ
-     }
+       Ch = Bh(1974),
+       ih = Bh(7534),
+       Yh = Bh(5084),
+       Qh = Bh(10216),
+       Lh = Bh(8498),
+       ph = Bh(10029),
+       dh = Bh(2007),
+       Ih = Bh(1364);
+     const Jh = [{
+         scope: "customGames",
+         title: "studio:leaderboardCustomGames"
+       }, {
+         scope: "allGames",
+         title: "studio:leaderboardAllGames"
+       }, {
+         scope: "dormantGames",
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L74-L79` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L104) · [Before (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L74-L79)

```diff
-         title: sZ,
-         buttonText: CZ,
-         onClick: KZ,
-         analyticsClick: vZ,
-         touchPressOn: uZ,
-         compact: qZ = !1
+         position: bh
```

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L81-L84` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L106-L110) · [Before (L81-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L81-L84)

```diff
-       return (0, gZ.jsxs)(aZ.d, {
-         level: 2,
-         className: GZ()("ShopHyperOffer", {
-           Compact: qZ
+       const Bh = ph.e[bh];
+       return (0, Ih.jsxs)("td", {
+         className: kh()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== Bh,
+           [`StudioLeaderboardTopPosition${bh}`]: void 0 !== Bh
```

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L86-L103` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L112-L116) · [Before (L86-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L86-L103)

```diff
-         "data-pad-focusable": !0,
-         ...(0, pZ.getAnalyticsClickAttributes)(vZ),
-         ...uZ ? (0, yZ.f)(KZ, uZ) : {
-           onClick: KZ
-         },
-         children: [(0, gZ.jsx)(rZ.e, {
-           className: "ShopHyperOfferLogo"
-         }), (0, gZ.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, gZ.jsx)(NZ.c, {
-             text: null !== (fZ = IZ(sZ)) && void 0 !== fZ ? fZ : ""
-           })
-         }), !qZ && void 0 !== CZ && (0, gZ.jsx)("div", {
-           className: "ShopHyperOfferButton",
-           children: (0, gZ.jsx)(NZ.c, {
-             text: null !== (QZ = IZ(CZ)) && void 0 !== QZ ? QZ : ""
- ... (2 more removed lines; see GitHub link above)
+         children: [void 0 !== Bh && (0, Ih.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Bh,
+           alt: ""
+         }), bh]
```

#### 17. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L118-L123` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L122) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L118-L123)

```diff
-         columns: fZ,
-         rows: QZ,
-         getRowKey: sZ,
-         renderRow: yZ,
-         className: rZ,
-         style: NZ
+         discoverability: bh
```

#### 18. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L125-L137` → after: `L124-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L124-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L124-L135) · [Before (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L125-L137)

```diff
-       return (0, pZ.jsxs)("table", {
-         className: GZ()("Table", rZ),
-         style: NZ,
-         children: [(0, pZ.jsx)("thead", {
-           children: (0, pZ.jsx)("tr", {
-             children: fZ.map((ZZ => (0, pZ.jsx)("th", {
-               children: ZZ.header
-             }, ZZ.key)))
-           })
-         }), (0, pZ.jsx)("tbody", {
-           children: QZ.map(((ZZ, fZ) => (0, pZ.jsx)(aZ.Fragment, {
-             children: yZ(ZZ, fZ)
-           }, sZ(ZZ))))
+       const {
+         playsPerDay: Bh,
+         avgPlaytimeMinutes: Vh,
+         retention: kh
+       } = null === bh ? Fh : (0, Th.k)(bh);
+       return (0, Ih.jsxs)(xh.Fragment, {
+         children: [(0, Ih.jsx)("td", {
+           children: null !== Bh ? (0, Th.e)(Bh) : "-"
+         }), (0, Ih.jsx)("td", {
+           children: null !== Vh ? (0, Th.g)(Vh) : "-"
+         }), (0, Ih.jsx)("td", {
+           children: null !== kh ? (0, Th.j)(kh) : "-"
```

#### 19. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L224-L226` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L142) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L224-L226)

```diff
-         place: fZ,
-         hidden: QZ = !1,
-         children: aZ
+         discoverability: bh
```

#### 20. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L228-L240` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L144-L146) · [Before (L228-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L228-L240)

```diff
-       return "OverHotbar" !== fZ ? (0, pZ.jsx)("div", {
-         className: sZ()("ClientGameCentreSlot", fZ, {
-           Hidden: QZ
-         }),
-         children: aZ
-       }) : (0, pZ.jsx)(GZ.e, {
-         children: (0, pZ.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, pZ.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
-             children: aZ
-           })
-         })
+       return (0, Ih.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === bh || void 0 === bh ? void 0 : bh.engagementScore) ? (0, Rh.B)(Math.round(bh.engagementScore)) : "-"
```

#### 21. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L391` → after: `L154-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L154-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L154-L173) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L391)

```diff
-       } = (0, AZ.J)(), [yZ, rZ] = (0, aZ.useState)(!1), [NZ, gZ] = (0, aZ.useState)(!1), IZ = sZ && "open" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ[0]) ? ZZ[1] : null, CZ = sZ && "pending" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ[0]);
+       } = (0, oh.D)(), Vh = (0, Ch.useNavigatePreserveSearch)(), {
+         userContext: kh,
+         isUserContextUpdating: ph
+       } = (0, Hh.e)(), Fh = (0, Yh.o)(), [ch, Dh] = (0, ih.l)(), jh = (eh = ch.get(ah), Jh.some((hh => hh.scope === eh)) ? eh : gh);
+       var eh;
+       const Gh = function(hh) {
+           return Oh.nb.includes(hh) ? hh : null
+         }(ch.get(Nh)),
+         yh = (0, ih.f)(ch.get(ih.d)),
+         [Ph, rh] = (0, xh.useState)(null),
+         [Uh, Ah] = (0, xh.useState)(!1);
+ 
+       function Mh(hh) {
+         Dh((bh => {
+           (0, ih.j)(bh, ah, hh.scope === gh ? null : hh.scope), (0, ih.j)(bh, Nh, hh.category), (0, ih.k)(bh, hh.page)
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L393-L407` → after: `L175-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L175-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L175-L196) · [Before (L393-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L393-L407)

```diff
-         if (!sZ) return;
-         fZ.showAddMap(!0);
-         const ZZ = setInterval((() => {
-           fZ.showAddMap(!0)
-         }), DZ);
-         return () => {
-           clearInterval(ZZ), fZ.showAddMap(!1)
-         }
-       }), [sZ, fZ]), (0, aZ.useEffect)((() => {
-         if (!NZ) return;
-         const ZZ = setTimeout((() => {
-           gZ(!1)
-         }), dZ.d);
-         return () => {
-           clearTimeout(ZZ)
+         if (ph) return;
+         let hh = !1;
+         return rh(null), Ah(!1), Wh.c.getPublishedGamePreviews(kh, {
+           searchQuery: null,
+           pageNumber: yh,
+           pageSize: Sh,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== Gh ? [Gh] : [],
+           upAndComing: !1,
+           dormantGames: hb,
+           sortByEngagementScore: !0,
+           firstPartyGameNames: uh ? nh.e : void 0,
+           includeOwners: !0
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L409-L455` → after: `L198-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L198-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L198-L253) · [Before (L409-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L409-L455)

```diff
-       }), [NZ, ZZ]);
-       const KZ = CZ || void 0 !== ZZ && null !== ZZ && "open" !== ZZ[0];
-       (0, aZ.useEffect)((() => {
-         KZ && NZ && gZ(!1)
-       }), [KZ, NZ]), (0, aZ.useEffect)((() => {
-         null === IZ && rZ(!1)
-       }), [IZ]);
-       return {
-         maps: IZ,
-         adding: CZ || NZ,
-         pickerOpen: yZ && null !== IZ,
-         pressAdd: () => {
-           (0, EZ.g)({
-             id: "map_vote.add_map"
-           }), rZ(!0)
-         },
- ... (31 more removed lines; see GitHub link above)
+       }), [ph, uh, hb, Gh, yh, kh]);
+       const bb = null !== (hh = null === Ph || void 0 === Ph ? void 0 : Ph.results) && void 0 !== hh ? hh : null,
+         Bb = function(hh, bh, Bh) {
+           const [Vh, kh] = (0, xh.useState)({}), Oh = Bh ? (null !== hh && void 0 !== hh ? hh : []).flatMap((hh => "firstPartyGame" === hh.type ? [(0, Zh.i)(hh.gameNameWithVariation, !0)] : [])).join(",") : "", vh = (0, xh.useMemo)((() => "" === Oh ? [] : Oh.split(",")), [Oh]);
+           return (0, xh.useEffect)((() => {
+             if (0 === vh.length) return void kh({});
+             let hh = !1;
+             return Wh.c.getGamesByAnalyticsIds(bh, vh).then((bh => {
+               hh || kh(bh)
+             })).catch((hh => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", hh)
+             })), () => {
+               hh = !0
+             }
+           }), [vh, bh]), Vh
+         }(bb, kh, Eh),
+ ... (40 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L457-L468` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L255-L258) · [Before (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L457-L468)

```diff
-         }
-       }
-     }
- 
-     function RZ(ZZ) {
-       let {
-         name: fZ,
-         src: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, AZ.J)();
+         }(bb, Fh, Bb, (yh - 1) * Sh, Bh) : [],
+         Vb = !Uh && null === Ph,
+         kb = !Vb && !Uh && 0 === xb.length,
+         Ob = null !== (bh = null === Ph || void 0 === Ph ? void 0 : Ph.totalPages) && void 0 !== bh ? bh : 1;
```

#### 25. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L470-L479` → after: `L260-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L260-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L260-L402) · [Before (L470-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L470-L479)

```diff
-         className: "MapAddConfirmCard",
-         children: [(0, VZ.jsx)("img", {
-           alt: "",
-           src: QZ
-         }), (0, VZ.jsx)("div", {
-           className: "MapAddConfirmName",
-           children: fZ
-         }), (0, VZ.jsx)("div", {
-           className: "MapAddConfirmText",
-           children: aZ("mapPick:confirmText")
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, Ih.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, Ih.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Bh("studio:leaderboard")
+           })
+         }), (0, Ih.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!hb && (0, Ih.jsx)("div", {
+             children: Bh("studio:leaderboardBanner")
+           }), hb && (0, Ih.jsx)("div", {
+             children: Bh("studio:leaderboardDormantBanner")
+           }), (0, Ih.jsx)("div", {
+             children: Bh("studio:leaderboardMetricsBanner", {
+               days: Oh.vb
+ ... (127 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L486-L498` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L420) · [Before (L486-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L486-L498)

```diff
-         price: fZ
-       } = ZZ;
-       return (0, VZ.jsxs)("span", {
-         className: "MapAddPrice",
-         children: [(0, VZ.jsx)(iZ.g, {}), fZ]
-       })
-     }
- 
-     function lZ(ZZ) {
-       let {
-         adding: fZ,
-         price: QZ,
-         onOpen: aZ
+         ccu: bh
```

#### 27. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L502-L512` → after: `L424-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L424-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L424-L435) · [Before (L502-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L502-L512)

```diff
-       } = (0, AZ.J)();
-       return (0, VZ.jsxs)("button", {
-         type: "button",
-         className: "MapAddHeaderButton",
-         disabled: fZ,
-         ...(0, WZ.f)(aZ, "pointerup"),
-         children: [(0, VZ.jsx)(rZ.d, {
-           name: "plus"
-         }), sZ(fZ ? "mapPick:adding" : "mapPick:addMapShort"), !fZ && (0, VZ.jsx)(mZ, {
-           price: QZ
-         })]
+       } = (0, Vh.D)(), Oh = Bh("studio:liveCcu", {
+         players: (0, xh.B)(bh)
+       });
+       return (0, vh.jsx)(kh.f, {
+         tooltipInner: Oh,
+         hoverOnly: !0,
+         children: (0, vh.jsx)("span", {
+           className: "StudioTableThumbnailCcu SmallTextBold",
+           role: "img",
+           "aria-label": Oh,
+           children: (0, xh.B)(bh)
+         })
```

#### 28. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L518-L521` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L441-L443) · [Before (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L518-L521)

```diff
-         maps: fZ,
-         imageDir: QZ,
-         onPick: aZ,
-         onBack: sZ
+         thumbnail: bh,
+         name: Bh,
+         ccu: xh = null
```

#### 29. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L527` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L446) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L527)

```diff
-         className: "MapAddPicker",
+         className: "StudioTableGameCell",
```

#### 30. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L529-L539` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L448-L450) · [Before (L529-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L529-L539)

```diff
-           className: "MapVoteHeader MapAddPickerHeader",
-           children: [(0, VZ.jsx)("span", {
-             className: "MapVoteTitle",
-             children: GZ("mapPick:pickTitle")
-           }), (0, VZ.jsxs)("button", {
-             type: "button",
-             className: "MapVoteHide",
-             ...(0, WZ.f)(sZ, "pointerup"),
-             children: [(0, VZ.jsx)(rZ.d, {
-               name: "arrow-left"
-             }), GZ("mapPick:back")]
+           className: "StudioTableThumbnail",
+           children: [bh, null !== xh && (0, vh.jsx)(Zh, {
+             ccu: xh
```

#### 31. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L581` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L453) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L581)

```diff
-           className: "MapAddPickerMapName",
+           className: "StudioTableGameName",
```

#### 32. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L590` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L461) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L590)

```diff
-         addedBy: QZ
+         game: bh
```

#### 33. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L592-L604` → after: `L463-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L463-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L463-L466) · [Before (L592-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L592-L604)

```diff
-       const {
-         t: aZ
-       } = (0, AZ.J)(), sZ = null === (fZ = (0, bZ.i)("players").byId[QZ]) || void 0 === fZ ? void 0 : fZ.name, GZ = sZ ? aZ("mapPick:addedBy", {
-         player: (0, UZ.h)(sZ, HZ.gameBridge.latest("hiddenPlayerNames"))
-       }) : aZ("mapPick:addedTag");
-       return (0, VZ.jsxs)("span", {
-         className: "MapVoteCardAdded",
-         children: [(0, VZ.jsx)(rZ.d, {
-           name: "plus"
-         }), (0, VZ.jsx)("span", {
-           className: "MapVoteCardAddedText",
-           children: GZ
-         })]
+       return (0, vh.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, Oh.h)(bh),
+         alt: ""
```

#### 34. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L607-L614` → after: `L469-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L469-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L469-L481) · [Before (L607-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L607-L614)

```diff
-     var BZ = QZ(66116);
-     const Zf = "mapVoteStrip",
-       ff = 8;
- 
-     function Qf() {
-       const ZZ = (0, oZ.p)();
-       return 1 === ZZ.length && ZZ[0] === Zf && ((0, oZ.r)(Zf), !0)
-     }
+   },
+   10216: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => oh,
+       f: () => nh,
+       h: () => Rh
+     });
+     var xh = Bh(10209),
+       Vh = Bh(734),
+       kh = Bh(1467),
+       Oh = Bh(4803),
+       vh = Bh(1815),
+       Zh = Bh(1364);
```

#### 35. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L617-L782` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L484-L487) · [Before (L617-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L617-L782)

```diff
-       var fZ, QZ, sZ, CZ, vZ;
-       let {
-         maps: oZ,
-         myVoteWeight: bZ,
-         votes: eZ,
-         imageDir: MZ,
-         mutationLabel: XZ,
-         className: dZ,
-         mapAdd: tZ
-       } = ZZ;
-       const {
-         t: iZ
-       } = (0, AZ.J)(), HZ = bZ > 1, UZ = (0, gZ.d)(), kZ = !HZ && UZ, [DZ, RZ] = (0, aZ.useState)(null), mZ = (0, hZ.k)(SZ.b, eZ.getView()), {
-         isTouchScreen: wZ,
-         loadingOverlayVisible: jZ
-       } = (0, JZ.p)(["isTouchScreen", "loadingOverlayVisible"]), ff = (0, cZ.p)().length > 0, af = (0, BZ.d)(DZ, wZ), Gf = function() {
- ... (150 more removed lines; see GitHub link above)
+       const bh = (0, xh.b)(hh);
+       return 0 === bh ? (0, Vh.B)(Math.round(hh)) : hh.toLocaleString(void 0, {
+         minimumFractionDigits: bh,
+         maximumFractionDigits: bh
```

#### 36. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L788-L795` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L500) · [Before (L788-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L788-L795)

```diff
-         map: fZ,
-         chance: QZ,
-         mine: sZ,
-         onVote: pZ,
-         showHeads: yZ,
-         imageDir: NZ,
-         mutationLabel: gZ,
-         addShown: IZ
+         earnings: bh
```

#### 37. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L799-L851` → after: `L504-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L504-L511) · [Before (L799-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L799-L851)

```diff
-       } = (0, AZ.J)(), [uZ, qZ, zZ, , hZ, , , oZ, nZ, JZ] = fZ, [cZ, bZ] = (0, aZ.useState)(!1);
-       return (0, VZ.jsxs)(KZ.d, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: GZ()("MapVoteCard", {
-           Mine: sZ
-         }),
-         "aria-pressed": sZ,
-         ...(0, WZ.f)((() => {
-           sZ || pZ(uZ)
-         }), "pointerup"),
-         children: [(0, VZ.jsxs)("div", {
-           className: "MapVoteCardImage",
-           children: [null !== nZ && (0, VZ.jsx)(CZ.e, {
- ... (37 more removed lines; see GitHub link above)
+       } = (0, kh.D)();
+       return null === bh ? (0, Zh.jsx)("td", {
+         children: "-"
+       }) : (0, Zh.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Zh.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: Rh(bh.total)
```

#### 38. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L853-L868` → after: `L513-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L513-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L513-L531) · [Before (L853-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L853-L868)

```diff
-           className: "MapVoteCardBar",
-           children: (0, VZ.jsx)("i", {
-             style: {
-               width: `${QZ}%`
-             }
-           })
-         }), (0, VZ.jsxs)("div", {
-           className: "MapVoteCardFooter",
-           children: [yZ && (0, VZ.jsx)(Gf, {
-             voters: oZ
-           }), (0, VZ.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: vZ("clientGameLobby:chance", {
-               percent: QZ
-             })
-           })]
+           className: "StudioLeaderboardEarningsParts",
+           children: nh.map((hh => {
+             let {
+               id: xh,
+               icon: Vh
+             } = hh;
+             const kh = Bh(`creatorMonetise:earningsPerPlayer_${xh}`),
+               Oh = Rh(bh[xh]);
+             return (0, Zh.jsx)(vh.f, {
+               tooltipInner: kh,
+               hoverOnly: !0,
+               children: (0, Zh.jsxs)("span", {
+                 className: "StudioLeaderboardEarningsPart",
+                 role: "img",
+                 "aria-label": `${kh}: ${Oh}`,
+                 children: [Vh, Oh]
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L890` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L536) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L890)

```diff
-   66063: (ZZ, fZ, QZ) => {
+   10029: (hh, bh, Bh) => {
```

#### 40. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L896-L952` → after: `L540-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L540-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L540-L543) · [Before (L896-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L896-L952)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1581),
-       yZ = QZ(1909),
-       rZ = QZ(7453),
-       NZ = QZ(8482),
-       gZ = QZ(4607),
-       IZ = QZ(66072),
-       CZ = QZ(1395);
- 
-     function KZ(ZZ) {
-       let {
-         titleId: fZ,
-         title: QZ,
-         meta: aZ,
- ... (41 more removed lines; see GitHub link above)
+     const xh = {
+       1: Bh(10038),
+       2: Bh(10042),
+       3: Bh(10045)
```

#### 41. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L998-L1002` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L564-L565) · [Before (L998-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L998-L1002)

```diff
-       return (0, CZ.jsxs)("tr", {
-         className: sZ()({
-           Mine: aZ,
-           Dead: GZ
-         }),
+       return (0, Oh.jsxs)("table", {
+         className: kh()("Table", Zh),
```

#### 42. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1004-L1015` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L567-L571) · [Before (L1004-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1004-L1015)

```diff
-         children: [(0, CZ.jsx)("td", {
-           children: (0, CZ.jsxs)("span", {
-             className: "MatchBoardName",
-             children: [yZ, (0, CZ.jsx)(IZ.c, {
-               playerId: fZ
-             }), (0, CZ.jsx)("span", {
-               className: "MatchBoardNameText",
-               children: QZ
-             }), rZ && (0, CZ.jsx)("small", {
-               className: "MatchBoardNote",
-               children: rZ
-             })]
+         children: [(0, Oh.jsx)("thead", {
+           children: (0, Oh.jsx)("tr", {
+             children: bh.map((hh => (0, Oh.jsx)("th", {
+               children: hh.header
+             }, hh.key)))
```

#### 43. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1017-L1063` → after: `L573-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L573-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L573-L576) · [Before (L1017-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1017-L1063)

```diff
-         }), pZ.map(((ZZ, fZ) => (0, CZ.jsx)("td", {
-           children: ZZ
-         }, fZ)))]
-       })
-     }
-   },
-   66165: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => NZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1395);
-     const yZ = 19,
-       rZ = 2 * Math.PI * yZ;
- ... (31 more removed lines; see GitHub link above)
+         }), (0, Oh.jsx)("tbody", {
+           children: Bh.map(((hh, bh) => (0, Oh.jsx)(xh.Fragment, {
+             children: vh(hh, bh)
+           }, Vh(hh))))
```

#### 44. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1068-L1077` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L581) · [Before (L1068-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1068-L1077)

```diff
-   66156: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ
-     });
-     var aZ = QZ(1829),
-       sZ = QZ(1581),
-       GZ = QZ(66165),
-       pZ = QZ(66072),
-       yZ = QZ(1395);
- 
+   10209: (hh, bh, Bh) => {
```

#### 45. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1079-L1117` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L583) · [Before (L1079-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1079-L1117)

```diff
-       let {
-         killerId: fZ,
-         eyebrow: QZ,
-         title: rZ,
-         detail: NZ,
-         state: gZ
-       } = ZZ;
-       return (0, yZ.jsxs)(sZ.d, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== fZ && (0, yZ.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, yZ.jsx)(pZ.c, {
-             playerId: fZ
-           })
- ... (23 more removed lines; see GitHub link above)
+       return Math.round(10 * hh) >= 1e3 ? 0 : Math.round(100 * hh) < 100 ? 2 : 1
```

#### 46. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1128-L1134` → after: `L587-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L587-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L587-L596) · [Before (L1128-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1128-L1134)

```diff
-       (0, aZ.useEffect)((() => {
-         if (!ZZ) return;
-         const fZ = (0, sZ.A)(sZ.v);
-         return () => {
-           fZ(), (0, sZ.i)()
-         }
-       }), [ZZ])
+       const {
+         earningsPerPlayer_total: bh,
+         earningsPerPlayer_superGems: Bh,
+         earningsPerPlayer_memberCores: xh
+       } = hh;
+       return void 0 === bh || void 0 === Bh || void 0 === xh ? null : {
+         total: bh,
+         superGems: Bh,
+         memberCores: xh
+       }
```

#### 47. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1139` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L599) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1139)

```diff
-       c: () => GZ,
+       b: () => xh,
```

#### 48. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1141-L1159` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L601) · [Before (L1141-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1141-L1159)

```diff
-     });
-     var aZ = QZ(74);
-     const sZ = 3e3;
- 
-     function GZ(ZZ, fZ) {
-       return ZZ >= fZ - sZ
-     }
- 
-     function pZ(ZZ, fZ) {
-       var QZ;
-       const sZ = (0, aZ.useRef)(performance.now()),
-         pZ = (0, aZ.useRef)(fZ);
-       !fZ && pZ.current && (sZ.current = performance.now()), pZ.current = fZ;
-       const yZ = (0, aZ.useRef)(null);
-       return ZZ && GZ(ZZ.at, sZ.current) && (yZ.current = {
-         diedAt: sZ.current,
- ... (3 more removed lines; see GitHub link above)
+     })
```

#### 49. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1161-L1174` → after: `L603-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L603-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L603-L605) · [Before (L1161-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1161-L1174)

```diff
-   66124: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ
-     });
-     var aZ = QZ(66107);
-     const sZ = {
-       offsetVar: "--clientGameKillfeedOffset",
-       gapRem: .3,
-       find: () => document.querySelector(".InGameUi .Killfeed")
-     };
- 
-     function GZ(ZZ, fZ) {
-       (0, aZ.c)(null === fZ ? null : ZZ, fZ, sZ)
-     }
+   8482: () => {},
+   10038: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 50. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1176-L1192` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L607-L608) · [Before (L1176-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1176-L1192)

```diff
-   66141: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ
-     });
-     var aZ = QZ(74);
- 
-     function sZ(ZZ) {
-       const [fZ, QZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0);
-       (0, aZ.useEffect)((() => {
-         const fZ = ZZ - performance.now();
-         if (0 === ZZ || fZ <= 0) return;
-         const aZ = window.setTimeout(QZ, Math.ceil(fZ));
-         return () => {
-           window.clearTimeout(aZ)
-         }
-       }), [ZZ, fZ])
- ... (1 more removed lines; see GitHub link above)
+   10042: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1194-L1210` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L610-L611) · [Before (L1194-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/143.js#L1194-L1210)

```diff
-   66061: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ,
-       g: () => GZ,
-       h: () => pZ,
-       k: () => aZ,
-       m: () => sZ
-     });
-     const aZ = "lobbyMapVote";
- 
-     function sZ(ZZ, fZ) {
-       const QZ = ZZ.reduce(((ZZ, fZ) => ZZ + fZ[5]), 0);
-       return 0 === QZ ? 0 === ZZ.length ? 0 : Math.round(100 / ZZ.length) : Math.round(ZZ[fZ][5] / QZ * 100)
-     }
-     const GZ = "lobbyMapAdd",
-       pZ = "lobbyMapAddShown",
- ... (1 more removed lines; see GitHub link above)
+   10045: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L2)

```diff
- export const ids = [144, 149];
+ export const ids = [144];
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L4-L6)

```diff
-   39447: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CreateCustomLobby: () => dZ
+   8484: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L8) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L8-L12)

```diff
-     var aZ = QZ(1581),
-       sZ = (QZ(39451), QZ(8518)),
-       GZ = QZ(74),
-       pZ = QZ(2253),
-       yZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L14-L35` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L10-L16) · [Before (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L14-L35)

```diff
-       NZ = QZ(5697),
-       gZ = QZ(1428),
-       IZ = QZ(1514),
-       CZ = QZ(3127),
-       KZ = QZ(1909),
-       vZ = QZ(39455),
-       uZ = QZ(1509),
-       qZ = QZ(137),
-       zZ = QZ(1970),
-       hZ = QZ(20),
-       oZ = QZ(1918),
-       nZ = QZ(472),
-       JZ = QZ(8509),
-       cZ = QZ(143),
-       bZ = QZ(764),
-       AZ = QZ(746),
- ... (6 more removed lines; see GitHub link above)
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L40-L42` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L20-L21) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L40-L42)

```diff
-         gameNameWithVariation: EZ,
-         close: tZ,
-         initialDefaultGamemode: iZ
+         game: bh,
+         defer: Bh = !1
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L44-L61` → after: `L23-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L23-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L23-L92) · [Before (L44-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L44-L61)

```diff
-       const {
-         t: HZ
-       } = (0, uZ.J)(), PZ = (0, zZ.useNavigatePreserveSearch)(), [UZ, kZ] = (0, GZ.useState)("Enter"), [VZ, DZ] = (0, GZ.useState)(""), YZ = GZ.useRef(null), OZ = null === (fZ = cZ.e[EZ]) || void 0 === fZ ? void 0 : fZ.showWorldsInsteadOfCustomLobbies, FZ = OZ ? 1 : null === (QZ  … [truncated]
-       iZ || (iZ = "classic_creative" === EZ || "classic_creativeFlat" === EZ ? "creative" : "classic" === EZ ? "peaceful" : "survival");
-       const mZ = {
-         baseOptions: {
-           gameNameWithVariation: OZ ? "classic" : EZ,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
- ... (2 more removed lines; see GitHub link above)
+       const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
+         Hh = void 0 !== Th.blurhash;
+       return (0, oh.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
+           loaderType: "Secondary"
+         }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
+           className: Vh()("SchematicImage", nh.e, {
+             SchematicImageFadeIn: Th.fadeIn && !Hh
+           }),
+           style: (0, nh.d)(Th),
+           children: (0, oh.jsx)(nh.b, {
+ ... (54 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L63-L83` → after: `L94-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L94-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L94-L117) · [Before (L63-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L63-L83)

```diff
-         worldOptions: null
-       };
-       OZ && (mZ.worldOptions = {
-         defaultGamemode: iZ,
-         disableProtectors: !1,
-         spawnProtection: !0,
-         disableTpRequests: !1,
-         disableTribeCreation: !1,
-         disableLobbySpawn: !1,
-         voidDeathHeight: -1e4,
-         worldBorder: null,
-         disableFallDamage: !0,
-         disableMobs: !1,
-         disableReplays: !1,
-         worldGenSeed: "",
-         enableSmpMarketplace: !1,
- ... (5 more removed lines; see GitHub link above)
+         children: [(0, nh.jsx)(Zh.e, {
+           className: "ShopHyperOfferLogo"
+         }), (0, nh.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, nh.jsx)(Rh.c, {
+             text: null !== (bh = oh(Vh)) && void 0 !== bh ? bh : ""
+           })
+         }), !fh && void 0 !== Wh && (0, nh.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, nh.jsx)(Rh.c, {
+             text: null !== (Bh = oh(Wh)) && void 0 !== Bh ? Bh : ""
+           })
+         })]
+       })
+     }
+   },
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L85-L92` → after: `L119-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L119-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L119-L173) · [Before (L85-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L85-L92)

```diff
-       function BZ(ZZ, fZ) {
-         xZ({
-           ...lZ,
-           baseOptions: {
-             ...lZ.baseOptions,
-             [ZZ]: fZ
-           }
-         })
+     function vh(hh) {
+       let {
+         columns: bh,
+         rows: Bh,
+         getRowKey: Vh,
+         renderRow: vh,
+         className: Zh,
+         style: Rh
+       } = hh;
+       return (0, Oh.jsxs)("table", {
+         className: kh()("Table", Zh),
+         style: Rh,
+         children: [(0, Oh.jsx)("thead", {
+           children: (0, Oh.jsx)("tr", {
+             children: bh.map((hh => (0, Oh.jsx)("th", {
+               children: hh.header
+ ... (39 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L95-L102` → after: `L179-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L179-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L179-L185) · [Before (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L95-L102)

```diff
-       function Zf(ZZ, fZ) {
-         xZ({
-           ...lZ,
-           listedOptions: {
-             ...lZ.listedOptions,
-             [ZZ]: fZ
-           }
-         })
+     function Wh() {
+       return !(0, Vh.e)() && oh
+     }
+ 
+     function Th() {
+       return oh = !0, xh.i.OW(nh), () => {
+         oh = !1, xh.i.OW(nh)
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L105-L112` → after: `L191-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L191-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L191-L210) · [Before (L105-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L105-L112)

```diff
-       function ff(ZZ, fZ) {
-         xZ({
-           ...lZ,
-           worldOptions: {
-             ...lZ.worldOptions,
-             [ZZ]: fZ
-           }
-         })
+     function fh() {
+       return (0, Vh.e)() ? null : th
+     }
+ 
+     function Xh(hh) {
+       return th = hh, xh.i.OW(Hh), () => {
+         th === hh && (th = null, xh.i.OW(Hh))
+       }
+     }
+   },
+   66085: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => kh,
+       e: () => Oh
+     });
+     var xh = Bh(23),
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L115-L488` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L227-L228) · [Before (L115-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L115-L488)

```diff
-       function Qf(ZZ) {
-         xZ({
-           ...lZ,
-           mapOptions: {
-             ...lZ.mapOptions,
-             ...ZZ
-           }
-         })
-       }(0, GZ.useEffect)((() => {
-         CZ.c.getNewStarterName().then((ZZ => {
-           xZ((fZ => "" !== fZ.baseOptions.name ? fZ : {
-             ...fZ,
-             baseOptions: {
-               ...fZ.baseOptions,
-               name: ZZ
-             }
- ... (358 more removed lines; see GitHub link above)
+     function Oh(hh, bh) {
+       return (0, Vh.c)(hh.sliceEvent(bh), (() => hh.get(bh)))
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L491` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L231) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L491)

```diff
-   39468: (ZZ, fZ, QZ) => {
+   66132: (hh, bh, Bh) => {
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L493` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L233) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L493)

```diff
-       c: () => rZ
+       d: () => vh
```

#### 14. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L495` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L235) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L495)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 15. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L497-L499` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L237-L238) · [Before (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L497-L499)

```diff
-       GZ = QZ(74),
-       pZ = QZ(2269),
-       yZ = QZ(1395);
+       kh = Bh(42840),
+       Oh = Bh(1364);
```

#### 16. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L503` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L242-L243) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L503)

```diff
-         locked: fZ,
+         place: bh,
+         hidden: Bh = !1,
```

#### 17. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L506-L512` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L246-L248) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L506-L512)

```diff
-       const aZ = (0, GZ.useRef)(null),
-         rZ = (0, pZ.k)(aZ, "y");
-       return (0, yZ.jsx)("div", {
-         ref: aZ,
-         className: sZ()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: rZ.before,
-           CreateCustomLobbyBodyMoreBelow: rZ.after
+       return "OverHotbar" !== bh ? (0, Oh.jsx)("div", {
+         className: Vh()("ClientGameCentreSlot", bh, {
+           Hidden: Bh
```

#### 18. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L519` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L262) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L519)

```diff
-   39455: (ZZ, fZ, QZ) => {
+   66072: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L522` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L265) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L522)

```diff
-       h: () => vZ
+       f: () => Zh
```

#### 20. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L524-L532` → after: `L267-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L267-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L267-L477) · [Before (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L524-L532)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1782),
-       GZ = QZ(1509),
-       pZ = QZ(1923),
-       yZ = QZ(6908),
-       rZ = QZ(8501),
-       NZ = QZ(1581),
-       gZ = QZ(1599),
-       IZ = QZ(1395);
+     var xh = Bh(66076),
+       Vh = Bh(45790),
+       kh = Bh(23);
+     const Oh = "clientGame:mapVote";
+     class vh {
+       constructor(hh, bh) {
+         this.OW = hh, this.api = bh, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = hh => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: hh
+           }), this.flush()
+         }, this.addMap = (hh, bh) => {
+           this.api.sendMessageToServer(xh.c, {
+ ... (195 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L536-L540` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L481-L482) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L536-L540)

```diff
-         loading: fZ,
-         schematics: QZ,
-         onSchematicPicked: aZ,
-         selectedSchematicIdList: sZ = [],
-         disableAutoExport: rZ
+         name: bh,
+         src: Bh
```

#### 22. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L544` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L486) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L544)

```diff
-       } = (0, GZ.J)();
+       } = (0, Yh.D)();
```

#### 23. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L546-L567` → after: `L488-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L488-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L488-L530) · [Before (L546-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L546-L567)

```diff
-         className: "SchematicList",
-         children: [fZ && (0, IZ.jsx)(pZ.d, {}), !fZ && 0 === QZ.length && (0, IZ.jsx)("div", {
-           className: "NoSchematicsText",
-           children: NZ("worldBuilder:noSavedSchematic")
-         }), !fZ && QZ.map((ZZ => (0, IZ.jsx)(yZ.f, {
-           source: {
-             type: "schematic",
-             schematic: ZZ
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             aZ(ZZ)
-           },
-           isSelected: sZ.includes(ZZ.schematicId),
-           hideCcu: !0,
- ... (6 more removed lines; see GitHub link above)
+         className: "MapAddConfirmCard",
+         children: [(0, ch.jsx)("img", {
+           alt: "",
+           src: Bh
+         }), (0, ch.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: bh
+         }), (0, ch.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: xh("mapPick:confirmText")
+         })]
+       })
+     }
+ 
+     function rh(hh) {
+       let {
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L573-L575` → after: `L536-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L536-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L536-L539) · [Before (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L573-L575)

```diff
-         ownedSchematics: fZ,
-         currentWorldSchematicId: QZ,
-         onClose: sZ
+         maps: bh,
+         imageDir: Bh,
+         onPick: xh,
+         onBack: Vh
```

#### 25. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L579` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L543) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L579)

```diff
-       } = (0, GZ.J)(), [yZ, KZ] = (0, aZ.useState)(null);
+       } = (0, Yh.D)();
```

#### 26. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L581-L603` → after: `L545-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L545-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L545-L557) · [Before (L581-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L581-L603)

```diff
-         className: "SchematicListWindow",
-         children: [null === yZ && (0, IZ.jsxs)(IZ.Fragment, {
-           children: [(0, IZ.jsx)(gZ.d, {
-             role: "heading",
-             "aria-level": 1,
-             children: pZ("worldBuilder:schematicList")
-           }), (0, IZ.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, IZ.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: pZ("worldBuilder:clickSchematicForOptions")
-             }), (0, IZ.jsx)(NZ.d, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
-               children: (0, IZ.jsx)(CZ, {
-                 loading: !1,
- ... (7 more removed lines; see GitHub link above)
+         className: "MapAddPicker",
+         children: [(0, ch.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, ch.jsx)("span", {
+             className: "MapVoteTitle",
+             children: kh("mapPick:pickTitle")
+           }), (0, ch.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, Qh.f)(Vh, "pointerup"),
+             children: [(0, ch.jsx)(Zh.b, {
+               name: "arrow-left"
+             }), kh("mapPick:back")]
```

#### 27. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L605-L613` → after: `L559-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L559-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L559-L570) · [Before (L605-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L605-L613)

```diff
-         }), null !== yZ && (0, IZ.jsx)(rZ.e, {
-           schematic: yZ,
-           inSourceWorld: yZ.schematicId === QZ,
-           onSchematicUpdate: ZZ => {
-             KZ(ZZ)
-           },
-           onClose: () => {
-             KZ(null), sZ()
-           }
+         }), (0, ch.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: bh.map((hh => {
+             const [bh, Vh, kh] = hh;
+             return (0, ch.jsx)(Mh, {
+               name: Vh,
+               src: `/textures/games/${Bh}/${kh}`,
+               onPick: () => {
+                 xh(hh)
+               }
+             }, bh)
+           }))
```

#### 28. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L620-L622` → after: `L577-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L577-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L577-L579) · [Before (L620-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L620-L622)

```diff
-         ownedSchematics: fZ,
-         currentWorldSchematicId: QZ,
-         onClose: aZ
+         name: bh,
+         src: Bh,
+         onPick: Vh
```

#### 29. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L624-L632` → after: `L581-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L581-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L581-L601) · [Before (L624-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L624-L632)

```diff
-       sZ.NotificationProvider.showCustomPopup({
-         body: ZZ => (0, IZ.jsx)(KZ, {
-           ownedSchematics: fZ,
-           currentWorldSchematicId: QZ,
-           onClose: ZZ
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: aZ,
-         unlockPointerKey: "schematicListPopup"
+       const [kh, Oh] = (0, xh.useState)(!1);
+       return (0, ch.jsxs)(Th.c, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, Qh.f)(Vh, "pointerup"),
+         children: [(0, ch.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !kh && (0, ch.jsx)("img", {
+             alt: "",
+             src: Bh,
+             onError: () => {
+               Oh(!0)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L652` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L608) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L652)

```diff
-         game: fZ
+         addedBy: Bh
```

#### 31. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L654-L674` → after: `L610-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L610-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L610-L621) · [Before (L654-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L654-L674)

```diff
-       const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
-         KZ = void 0 !== CZ.blurhash;
-       return (0, IZ.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
-           loaderType: "Secondary"
-         }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
-           className: sZ()("SchematicImage", gZ.i, {
-             SchematicImageFadeIn: CZ.fadeIn && !KZ
-           }),
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
-             image: CZ
-           })
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: xh
+       } = (0, Yh.D)(), Vh = null === (bh = (0, ih.m)("players").byId[Bh]) || void 0 === bh ? void 0 : bh.name, kh = Vh ? xh("mapPick:addedBy", {
+         player: (0, qh.f)(Vh, Fh.gameBridge.latest("hiddenPlayerNames"))
+       }) : xh("mapPick:addedTag");
+       return (0, ch.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, ch.jsx)(Zh.b, {
+           name: "plus"
+         }), (0, ch.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: kh
```

#### 32. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L678-L695` → after: `L625-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L625-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L625-L802) · [Before (L678-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L678-L695)

```diff
-   },
-   8587: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(8552),
-       yZ = QZ(1923),
-       rZ = QZ(1509),
-       NZ = QZ(6565),
-       gZ = QZ(6719),
-       IZ = QZ(1829),
-       CZ = QZ(6574),
-       KZ = QZ(8596),
- ... (2 more removed lines; see GitHub link above)
+     var uh = Bh(66115);
+     const hb = "mapVoteStrip",
+       bb = 8;
+ 
+     function Bb() {
+       const hh = (0, mh.u)();
+       return 1 === hh.length && hh[0] === hb && ((0, mh.y)(hb), !0)
+     }
+ 
+     function xb(hh) {
+       var bh, Bh, Vh, Wh, Hh;
+       let {
+         maps: mh,
+         myVoteWeight: ih,
+         votes: dh,
+         imageDir: Ih,
+ ... (162 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L699-L703` → after: `L806-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L806-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L806-L813) · [Before (L699-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L699-L703)

```diff
-         folderName: fZ,
-         onTexturePackUpdated: sZ,
-         disabled: qZ = !1,
-         maxFileSizeMb: zZ,
-         packOwner: hZ
+         map: bh,
+         chance: Bh,
+         mine: Vh,
+         onVote: Oh,
+         showHeads: vh,
+         imageDir: Rh,
+         mutationLabel: nh,
+         addShown: oh
```

#### 34. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L707-L771` → after: `L817-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L817-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L817-L829) · [Before (L707-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L707-L771)

```diff
-       } = (0, rZ.J)(), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)([]), SZ = (0, aZ.useRef)(null);
-       async function LZ(ZZ) {
-         JZ(!0), WZ([]), SZ.current = null;
-         try {
-           const {
-             texturePackJson: fZ,
-             warnings: aZ
-           } = await (0, NZ.n)(ZZ);
-           if ("customGame" === hZ && (0, gZ.g)(fZ)) return void bZ(oZ(gZ.b));
-           if (void 0 !== zZ) {
-             const ZZ = JSON.stringify(fZ).length / 1048576;
-             if (ZZ > zZ) return void bZ(oZ("customTexturePack:packTooBig", {
-               size: ZZ.toFixed(1),
-               max: zZ
-             }))
-           }
- ... (49 more removed lines; see GitHub link above)
+       } = (0, Yh.D)(), [th, fh, Xh, , Kh, , , mh, wh, lh] = bh, [Ch, ih] = (0, xh.useState)(!1);
+       return (0, ch.jsxs)(Th.c, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: kh()("MapVoteCard", {
+           Mine: Vh
+         }),
+         "aria-pressed": Vh,
+         ...(0, Qh.f)((() => {
+           Vh || Oh(th)
+         }), "pointerup"),
```

#### 35. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L773-L787` → after: `L831-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L831-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L831-L848) · [Before (L773-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L773-L787)

```diff
-           className: "CustomTextureWarning",
-           children: [oZ("settingsMenu:customTextureWarning"), ".", (0, uZ.jsx)("br", {}), oZ("settingsMenu:viewDocumentation"), ":", " ", (0, uZ.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), cZ && (0, uZ.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [oZ("general:error"), ": ", cZ]
-         }), AZ.length > 0 && (0, uZ.jsxs)("div", {
-           className: "CustomTexturePackWarnings",
-           children: [(0, uZ.jsx)("div", {
-             children: oZ("customTexturePack:loadedWithSkips")
-           }), AZ.map((ZZ => (0, uZ.jsx)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== wh && (0, ch.jsx)(Wh.c, {
+             game: {
+               schematicId: wh
+             }
+           }), null === wh && !Ch && (0, ch.jsx)("img", {
+             alt: "",
+             src: `/textures/games/${Rh}/${Xh}`,
+             onError: () => {
+               ih(!0)
+             }
+           }), Kh && (0, ch.jsx)("span", {
+             className: "MapVoteCardNew",
+             children: Hh("clientGameLobby:new")
+           }), lh && oh && (0, ch.jsx)(Eh, {
+             addedBy: lh
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L789-L799` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L850-L856) · [Before (L789-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L789-L799)

```diff
-           }, ZZ)))]
-         }), (0, uZ.jsxs)("div", {
-           ...eZ({
-             className: GZ()("CustomTextureFolderUpload", {
-               ActiveDrag: XZ,
-               Disabled: qZ
-             })
-           }),
-           children: [(0, uZ.jsx)("input", {
-             ...MZ({
-               webkitdirectory: "true"
+           }), !Vh && (0, ch.jsx)("span", {
+             className: "MapVoteCardVoteLabel",
+             children: Hh("clientGameLobby:vote")
+           }), Vh && (0, ch.jsx)("span", {
+             className: "MapVoteCardCheck",
+             children: (0, ch.jsx)(Zh.b, {
+               name: "check"
```

#### 37. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L801-L822` → after: `L858-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L858-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L858-L867) · [Before (L801-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L801-L822)

```diff
-           }), nZ && (0, uZ.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, uZ.jsx)(yZ.d, {})
-           }), !nZ && !XZ && fZ && (0, uZ.jsxs)(uZ.Fragment, {
-             children: [(0, uZ.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, uZ.jsx)(IZ.d, {
-                 name: "folder-image"
-               })
-             }), (0, uZ.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: fZ
-             })]
-           }), !nZ && (XZ || !fZ) && (0, uZ.jsxs)(uZ.Fragment, {
-             children: [(0, uZ.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
- ... (6 more removed lines; see GitHub link above)
+           })]
+         }), (0, ch.jsxs)("div", {
+           className: "MapVoteCardInfo",
+           children: [(0, ch.jsx)("span", {
+             className: "MapVoteCardName",
+             children: fh
+           }), (0, ch.jsxs)("span", {
+             className: "MapVoteCardVotes",
+             children: [mh.length, (0, ch.jsx)(Zh.b, {
+               name: "user"
```

#### 38. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L824-L828` → after: `L869-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L869-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L869-L874) · [Before (L824-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L824-L828)

```diff
-           }), !nZ && (0, uZ.jsx)(vZ.c, {
-             disabled: qZ,
-             openFolderPicker: dZ,
-             onFiles: ZZ => {
-               LZ(ZZ)
+           })]
+         }), (0, ch.jsx)("div", {
+           className: "MapVoteCardBar",
+           children: (0, ch.jsx)("i", {
+             style: {
+               width: `${Bh}%`
```

#### 39. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L853-L855` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L893) · [Before (L853-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L853-L855)

```diff
-         disabled: fZ,
-         openFolderPicker: QZ,
-         onFiles: pZ
+         voters: bh
```

#### 40. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L857-L882` → after: `L895-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L895-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L895-L904) · [Before (L857-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L857-L882)

```diff
-       const {
-         t: gZ
-       } = (0, GZ.J)(), IZ = (0, aZ.useRef)(null);
-       return (0, rZ.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, rZ.jsx)("input", {
-           ref: IZ,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(ZZ) {
-             const fZ = Array.from(ZZ.target.files);
-             ZZ.target.value = "", pZ(fZ)
-           }
-         }), NZ() && (0, rZ.jsx)(sZ.d, {
- ... (10 more removed lines; see GitHub link above)
+       const Bh = (0, ih.m)("players");
+       return (0, ch.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: bh.slice(0, bb).map((hh => {
+           var bh;
+           const xh = null === (bh = Bh.byId[hh]) || void 0 === bh ? void 0 : bh.cosmetics;
+           return xh && (0, ch.jsx)(Hh.e, {
+             cosmetics: xh
+           }, hh)
+         }))
```

#### 41. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L886` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L908) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L886)

```diff
-   8585: (ZZ, fZ, QZ) => {
+   66078: (hh, bh, Bh) => {
```

#### 42. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L888-L889` → after: `L910-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L910-L912) · [Before (L888-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L888-L889)

```diff
-       b: () => uZ,
-       c: () => qZ
+       g: () => Th,
+       c: () => th,
+       d: () => Hh
```

#### 43. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L891-L894` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L914) · [Before (L891-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L891-L894)

```diff
-     var aZ = QZ(6565),
-       sZ = QZ(3085),
-       GZ = QZ(74),
-       pZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 44. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L896-L906` → after: `L916-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L916-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L916-L923) · [Before (L896-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L896-L906)

```diff
-       rZ = QZ(1581),
-       NZ = QZ(1923),
-       gZ = QZ(6557),
-       IZ = QZ(1782),
-       CZ = QZ(8587),
-       KZ = QZ(8618),
-       vZ = QZ(1395);
- 
-     function uZ() {
-       var ZZ;
-       const [, fZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);
+       kh = Bh(1835),
+       Oh = Bh(1546),
+       vh = Bh(1924),
+       Zh = Bh(7498),
+       Rh = Bh(8489),
+       nh = Bh(4905),
+       oh = Bh(66080),
+       Wh = Bh(1364);
```

#### 45. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L908-L940` → after: `L925-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L925-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L925-L949) · [Before (L908-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L908-L940)

```diff
-       function QZ(ZZ) {
-         gZ.e.setFromJson(ZZ, "player");
-         const QZ = gZ.e.saveTexturePack(),
-           aZ = gZ.e.toJson();
-         QZ.then((ZZ => {
-           ZZ && (0, KZ.d)(aZ)
-         })), fZ()
-       }
-       async function pZ(ZZ) {
-         if (gZ.e.getId() !== ZZ.metaData.id) {
-           if (gZ.e.getId() === sZ.r.CUSTOM && gZ.e.getFromFolderName()) {
-             const ZZ = IZ.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               tone: "destructive",
- ... (17 more removed lines; see GitHub link above)
+     function Th(hh) {
+       let {
+         titleId: bh,
+         title: Bh,
+         meta: xh,
+         leading: Rh,
+         className: oh,
+         children: Th,
+         footer: Hh
+       } = hh;
+       return (0, Wh.jsx)(Zh.c, {
+         close: nh.p,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, Wh.jsxs)(Oh.c, {
+           as: "section",
+ ... (9 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L942-L950` → after: `L951-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L951-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L951-L967) · [Before (L942-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L942-L950)

```diff
-               isSelected: ZZ === gZ.e.getId(),
-               setSelected: pZ
-             }, ZZ)))
-           }), gZ.e.getId() === sZ.r.CUSTOM && (0, vZ.jsx)(CZ.b, {
-             folderName: null !== (ZZ = gZ.e.getFromFolderName()) && void 0 !== ZZ ? ZZ : null,
-             onTexturePackUpdated: function(ZZ) {
-               QZ(ZZ)
-             },
-             packOwner: "player"
+               className: "SmallTextBold",
+               children: [(0, Wh.jsx)(kh.b, {
+                 name: "list"
+               }), Bh]
+             }), (0, Wh.jsx)("div", {
+               className: "MatchBoardMeta SmallTextBold",
+               children: xh
+             }), (0, Wh.jsx)(vh.j, {
+               className: "MatchBoardClose",
+               onClick: nh.p
+             })]
+           }), (0, Wh.jsx)("div", {
+             className: "MatchBoardColumns",
+             children: Th
+           }), Hh && (0, Wh.jsx)("footer", {
+             className: "MatchBoardFooter SmallTextBold",
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L958-L961` → after: `L975-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L975-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L975-L981) · [Before (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L958-L961)

```diff
-         id: fZ,
-         isSelected: QZ,
-         setSelected: pZ,
-         disabled: gZ = !1
+         columns: bh,
+         teamStyle: Bh,
+         rows: xh,
+         getRowKey: kh,
+         renderRow: vh,
+         className: Zh,
+         card: nh = !1
```

#### 48. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L963-L978` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L983-L985) · [Before (L963-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L963-L978)

```diff
-       const [IZ, CZ] = (0, GZ.useState)(!0), [KZ, uZ] = (0, GZ.useState)(""), [qZ, zZ] = (0, GZ.useState)(""), [hZ, oZ] = (0, GZ.useState)(""), nZ = (0, GZ.useRef)({});
-       return (0, GZ.useEffect)((() => {
-         (0, aZ.k)(fZ).then((ZZ => {
-           var fZ;
-           ZZ && (nZ.current = ZZ, CZ(!1), uZ(nZ.current.metaData.name), zZ(nZ.current.metaData.author), oZ(null !== (fZ = nZ.current.metaData.previewImage) && void 0 !== fZ ? fZ : ""))
-         })).catch((ZZ => {
-           console.warn(`Failed to fetch texture pack ${fZ}`, ZZ)
-         }))
-       }), [fZ]), (0, vZ.jsxs)(rZ.d, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": gZ || void 0,
-         className: yZ()("TexturePack", {
-           Selected: QZ,
-           Custom: fZ === sZ.r.CUSTOM,
-           Disabled: gZ
+       const oh = (0, Wh.jsx)(Rh.b, {
+         className: Vh()("MatchBoardTable", {
+           Team: void 0 !== Bh
```

#### 49. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L980-L997` → after: `L987-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L987-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L987-L1001) · [Before (L980-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L980-L997)

```diff
-         onClick: () => {
-           IZ || gZ || pZ(nZ.current)
-         },
-         children: [(0, vZ.jsx)("div", {
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: hZ ? `url(${hZ})` : void 0
-           }
-         }), IZ && (0, vZ.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, vZ.jsx)(NZ.d, {})
-         }), !IZ && KZ && (0, vZ.jsx)("div", {
-           className: "TexturePackName",
-           children: KZ
-         }), !IZ && qZ && (0, vZ.jsx)("div", {
-           className: "TexturePackAuthor",
- ... (2 more removed lines; see GitHub link above)
+         columns: bh,
+         rows: xh,
+         getRowKey: kh,
+         renderRow: vh
+       });
+       return nh ? (0, Wh.jsx)(Oh.c, {
+         level: 2,
+         surface: "content",
+         className: Vh()("MatchBoardColumn", Zh),
+         style: Bh,
+         children: oh
+       }) : (0, Wh.jsx)("div", {
+         className: Vh()("MatchBoardColumn", Zh),
+         style: Bh,
+         children: oh
```

#### 50. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1029-L1054` → after: `L1006-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1006-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1006-L1038) · [Before (L1029-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1029-L1054)

```diff
-       return sZ.map((fZ => fZ(ZZ)))
-     }
-     const NZ = sZ.map((ZZ => new Set(aZ.h.map(ZZ)).size));
- 
-     function gZ(ZZ) {
-       const fZ = sZ.map((fZ => new Set(ZZ.map(fZ)))),
-         QZ = fZ.reduce(((ZZ, fZ) => ZZ * fZ.size), 1),
-         aZ = fZ.every(((ZZ, fZ) => 1 === ZZ.size || ZZ.size === NZ[fZ]));
-       if (QZ === ZZ.length && aZ) return [sZ.filter(((ZZ, QZ) => 1 === fZ[QZ].size)).map((fZ => fZ(ZZ[0])))];
-       let GZ = null;
-       for (let pZ = 0; pZ < sZ.length; pZ++) {
-         if (1 === fZ[pZ].size) continue;
-         const QZ = IZ(ZZ, sZ[pZ]).flatMap(gZ);
-         (null === GZ || QZ.length < GZ.length) && (GZ = QZ)
-       }
-       return GZ
- ... (10 more removed lines; see GitHub link above)
+       let {
+         playerId: bh,
+         name: Bh,
+         mine: xh,
+         dead: kh,
+         values: Oh,
+         lead: vh,
+         note: Zh,
+         style: Rh
+       } = hh;
+       return (0, Wh.jsxs)("tr", {
+         className: Vh()({
+           Mine: xh,
+           Dead: kh
+         }),
+         style: Rh,
+ ... (17 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1057` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1041) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1057)

```diff
-   39461: (ZZ, fZ, QZ) => {
+   66153: (hh, bh, Bh) => {
```

#### 52. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1059-L1060` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1043) · [Before (L1059-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1059-L1060)

```diff
-       d: () => gZ,
-       g: () => IZ
+       b: () => Rh
```

#### 53. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1062-L1063` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1045) · [Before (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1062-L1063)

```diff
-     var aZ = QZ(1581),
-       sZ = (QZ(74), QZ(1360)),
+     var xh = Bh(1326),
```

#### 54. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1065-L1068` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1047-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1047-L1050) · [Before (L1065-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1065-L1068)

```diff
-       pZ = QZ(8518),
-       yZ = QZ(481),
-       rZ = QZ(1509),
-       NZ = QZ(1395);
+       kh = Bh(1835),
+       Oh = Bh(1364);
+     const vh = 19,
+       Zh = 2 * Math.PI * vh;
```

#### 55. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1072-L1075` → after: `L1054-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1054-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1054-L1057) · [Before (L1072-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1072-L1075)

```diff
-         value: fZ,
-         onChange: QZ,
-         showAll: sZ,
-         disabled: gZ = !1
+         secondsLeft: bh,
+         totalSeconds: Bh,
+         done: xh,
+         className: Rh
```

#### 56. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1077-L1079` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1059) · [Before (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1077-L1079)

```diff
-       const {
-         t: IZ
-       } = (0, rZ.J)();
+       const nh = Bh > 0 ? Math.min(1, bh / Bh) : 0;
```

#### 57. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1081-L1103` → after: `L1061-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1061-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1061-L1081) · [Before (L1081-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1081-L1103)

```diff
-         className: GZ()("BloxdForm GamemodeForm", {
-           BasicOptions: !sZ
-         }),
-         children: [(0, NZ.jsx)("div", {
-           className: "SectionTitle",
-           children: IZ("classic:defaultGamemode")
-         }), (0, NZ.jsx)(aZ.d, {
-           level: 2,
-           className: "SectionBody",
-           children: pZ.x.map((ZZ => sZ || (0, pZ.q)(ZZ) ? (0, NZ.jsx)("button", {
-             type: "button",
-             className: GZ()("WorldGamemode", {
-               Selected: fZ === ZZ
-             }),
-             disabled: gZ,
-             onClick: () => {
- ... (7 more removed lines; see GitHub link above)
+         className: Vh()("MatchCountdownRing", Rh),
+         children: [(0, Oh.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, Oh.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: vh
+           }), (0, Oh.jsx)("circle", {
+             className: "MatchCountdownRingFill",
+             cx: "22",
+             cy: "22",
+             r: vh,
+             strokeDasharray: Zh,
+             strokeDashoffset: Zh * (1 - (xh ? 0 : nh))
+           })]
+ ... (5 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1110-L1115` → after: `L1098-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1098-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1098-L1102) · [Before (L1110-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1110-L1115)

```diff
-         mapTypes: fZ,
-         value: QZ,
-         onChange: sZ,
-         showAll: gZ,
-         disabled: IZ = !1,
-         children: CZ
+         killerId: bh,
+         eyebrow: Bh,
+         title: Zh,
+         detail: Rh,
+         state: nh
```

#### 59. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1117-L1144` → after: `L1104-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1104-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1104-L1134) · [Before (L1117-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1117-L1144)

```diff
-       const {
-         t: KZ
-       } = (0, rZ.J)();
-       return (0, NZ.jsxs)("div", {
-         className: GZ()("BloxdForm MapTypeForm", {
-           BasicOptions: !gZ
-         }),
-         children: [(0, NZ.jsx)("div", {
-           className: "SectionTitle",
-           children: KZ("customLobby:mapType")
-         }), (0, NZ.jsx)(aZ.d, {
-           level: 2,
-           className: "SectionBody",
-           children: fZ.map((ZZ => gZ || (0, pZ.s)(ZZ) ? (0, NZ.jsx)("button", {
-             type: "button",
-             className: GZ()("MapType", {
- ... (12 more removed lines; see GitHub link above)
+       return (0, vh.jsxs)(Vh.c, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== bh && (0, vh.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, vh.jsx)(Oh.e, {
+             playerId: bh
+           })
+         }), null === bh && (0, vh.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, vh.jsx)(xh.b, {
+             name: "skull"
+           })
+         }), (0, vh.jsxs)("div", {
+           className: "MatchDeathWho",
+ ... (15 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1148` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1138) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1148)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   66147: (hh, bh, Bh) => {
```

#### 61. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1150-L1152` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1140) · [Before (L1150-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1150-L1152)

```diff
-       e: () => aZ.h,
-       h: () => sZ,
-       k: () => aZ.q
+       b: () => kh
```

#### 62. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1154-L1167` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1142-L1143) · [Before (L1154-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1154-L1167)

```diff
-     var aZ = QZ(8604);
-     const sZ = [!1, !0].flatMap((ZZ => ["terrain", "liquid", "model", "sky"].map((fZ => ({
-       strict: ZZ,
-       program: fZ
-     })))))
-   },
-   8626: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       return pZ(ZZ, fZ)
-     }
- 
-     function sZ(ZZ, fZ) {
-       return pZ(GZ(ZZ), GZ(fZ))
-     }
+     var xh = Bh(52),
+       Vh = Bh(4905);
```

#### 63. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1170-L1189` → after: `L1146-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1146-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1146-L1152) · [Before (L1170-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1170-L1189)

```diff
-       var fZ, QZ, aZ, sZ, GZ;
-       return {
-         textureOverrides: null !== (fZ = ZZ.textureOverrides) && void 0 !== fZ ? fZ : {},
-         modelOverrides: null !== (QZ = ZZ.modelOverrides) && void 0 !== QZ ? QZ : {},
-         skyBoxes: null !== (aZ = ZZ.skyBoxes) && void 0 !== aZ ? aZ : {},
-         customCss: null !== (sZ = ZZ.customCss) && void 0 !== sZ ? sZ : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (GZ = ZZ.animations) && void 0 !== GZ ? GZ : {}
-       }
-     }
- 
-     function pZ(ZZ, fZ) {
-       if (ZZ === fZ) return !0;
-       if ("object" !== typeof ZZ || "object" !== typeof fZ || null === ZZ || null === fZ || Array.isArray(ZZ) !== Array.isArray(fZ)) return !1;
- ... (4 more removed lines; see GitHub link above)
+       (0, xh.useEffect)((() => {
+         if (!hh) return;
+         const bh = (0, Vh.M)(Vh.H);
+         return () => {
+           bh(), (0, Vh.l)()
+         }
+       }), [hh])
```

#### 64. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1196` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1155) · [Before (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1196)

```diff
-   8618: (ZZ, fZ, QZ) => {
+   66141: (hh, bh, Bh) => {
```

#### 65. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1198-L1199` → after: `L1157-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1157-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1157-L1158) · [Before (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1198-L1199)

```diff
-       d: () => pZ,
-       f: () => yZ
+       b: () => kh,
+       e: () => Oh
```

#### 66. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1201-L1203` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1160-L1161) · [Before (L1201-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1201-L1203)

```diff
-     var aZ = QZ(3085),
-       sZ = QZ(8626);
-     let GZ = null;
+     var xh = Bh(52);
+     const Vh = 3e3;
```

#### 67. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1205-L1208` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1163-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1163-L1164) · [Before (L1205-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1205-L1208)

```diff
-     function pZ(ZZ) {
-       GZ = {
-         pack: ZZ.metaData.id === aZ.e ? null : ZZ
-       }
+     function kh(hh, bh) {
+       return hh >= bh - Vh
```

#### 68. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1211-L1212` → after: `L1167-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1167-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1167-L1176) · [Before (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1211-L1212)

```diff
-     function yZ(ZZ) {
-       return !(null === GZ || !(0, sZ.e)(GZ.pack, ZZ)) && (GZ = null, !0)
+     function Oh(hh, bh) {
+       var Bh;
+       const Vh = (0, xh.useRef)(performance.now()),
+         Oh = (0, xh.useRef)(bh);
+       !bh && Oh.current && (Vh.current = performance.now()), Oh.current = bh;
+       const vh = (0, xh.useRef)(null);
+       return hh && kh(hh.at, Vh.current) && (vh.current = {
+         diedAt: Vh.current,
+         wire: hh.wire
+       }), (null === (Bh = vh.current) || void 0 === Bh ? void 0 : Bh.diedAt) === Vh.current ? vh.current.wire : null
```

#### 69. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1215` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1179) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1215)

```diff
-   8518: (ZZ, fZ, QZ) => {
+   66128: (hh, bh, Bh) => {
```

#### 70. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1217-L1229` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1181) · [Before (L1217-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1217-L1229)

```diff
-       B: () => NZ,
-       d: () => pZ,
-       e: () => sZ,
-       g: () => IZ,
-       i: () => CZ,
-       j: () => qZ,
-       m: () => rZ,
-       n: () => aZ,
-       p: () => KZ,
-       q: () => vZ,
-       s: () => uZ,
-       w: () => GZ,
-       x: () => yZ
+       e: () => kh
```

#### 71. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1231-L1262` → after: `L1183-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1183-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1183-L1188) · [Before (L1231-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1231-L1262)

```diff
-     const aZ = ["public", "unlisted", "private"],
-       sZ = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       GZ = 20,
-       pZ = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       rZ = ["default", "customSchematic"],
-       NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (16 more removed lines; see GitHub link above)
+     var xh = Bh(66107);
+     const Vh = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
```

#### 72. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1264-L1265` → after: `L1190-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1190-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1190-L1191) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1264-L1265)

```diff
-     function uZ(ZZ) {
-       return IZ.includes(ZZ)
+     function kh(hh, bh) {
+       (0, xh.e)(null === bh ? null : hh, bh, Vh)
```

#### 73. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1269-L1272` → after: `L1194-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1194-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1194-L1198) · [Before (L1269-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1269-L1272)

```diff
-   8564: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8567);
- 
-     function sZ() {}
+   66137: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
+     });
+     var xh = Bh(52);
```

#### 74. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1274-L1279` → after: `L1200-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1200-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1200-L1207) · [Before (L1274-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1274-L1279)

```diff
-     function GZ() {}
-     GZ.resetWarningCache = sZ, ZZ.exports = function() {
-       function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
-         if (pZ !== aZ) {
-           var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw yZ.name = "Invariant Violation", yZ
+     function Vh(hh) {
+       const [bh, Bh] = (0, xh.useReducer)((hh => hh + 1), 0);
+       (0, xh.useEffect)((() => {
+         const bh = hh - performance.now();
+         if (0 === hh || bh <= 0) return;
+         const xh = window.setTimeout(Bh, Math.ceil(bh));
+         return () => {
+           window.clearTimeout(xh)
```

#### 75. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1281-L1310` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1209) · [Before (L1281-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1281-L1310)

```diff
-       }
- 
-       function fZ() {
-         return ZZ
-       }
-       ZZ.isRequired = ZZ;
-       var QZ = {
-         array: ZZ,
-         bigint: ZZ,
-         bool: ZZ,
-         func: ZZ,
-         number: ZZ,
-         object: ZZ,
-         string: ZZ,
-         symbol: ZZ,
-         any: ZZ,
- ... (14 more removed lines; see GitHub link above)
+       }), [hh, bh])
```

#### 76. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1313-L1320` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1212) · [Before (L1313-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1313-L1320)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
-   },
-   8567: ZZ => {
-     ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   39451: () => {},
-   8604: (ZZ, fZ, QZ) => {
+   66076: (hh, bh, Bh) => {
```

#### 77. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1323-L1331` → after: `L1216-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1216-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1216-L1218) · [Before (L1323-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1323-L1331)

```diff
-       e: () => pZ,
-       h: () => aZ,
-       l: () => uZ,
-       m: () => IZ,
-       q: () => sZ,
-       s: () => GZ,
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       f: () => Oh,
+       i: () => xh,
+       k: () => Vh
```

#### 78. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1333-L1400` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1220) · [Before (L1333-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1333-L1400)

```diff
-     const aZ = 5;
- 
-     function sZ(ZZ) {
-       return ZZ === aZ
-     }
- 
-     function GZ(ZZ) {
-       return [...ZZ.features]
-     }
-     const pZ = 262144,
-       yZ = 256,
-       rZ = 256;
- 
-     function NZ(ZZ) {
-       if ("object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ)) return "The pack has no files.";
-       const fZ = [];
- ... (52 more removed lines; see GitHub link above)
+     const xh = "lobbyMapVote";
```

#### 79. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1403-L1499` → after: `L1223-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1223-L1224) · [Before (L1403-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/144.js#L1403-L1499)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const aZ = new Map;
-       fZ.forEach(((ZZ, fZ) => {
-         let {
-           numAnimStates: QZ,
-           animStartIdx: sZ
-         } = ZZ;
-         for (let GZ = 1; GZ < QZ; GZ++) aZ.set(sZ + GZ - 1, fZ)
-       }));
-       const sZ = Object.entries(ZZ),
-         GZ = new Map;
-       for (const [uZ, qZ] of sZ) {
-         const ZZ = vZ.exec(uZ);
-         "1" === ZZ?.[2] && GZ.set(ZZ[1], qZ + 1)
-       }
-       const pZ = ZZ => {
- ... (81 more removed lines; see GitHub link above)
+       const Bh = hh.reduce(((hh, bh) => hh + bh[5]), 0);
+       return 0 === Bh ? 0 === hh.length ? 0 : Math.round(100 / hh.length) : Math.round(hh[bh][5] / Bh * 100)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145, 149];
+ export const ids = [145, 150];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L4-L519) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L4)

```diff
-   39455: (ZZ, fZ, QZ) => {
+   39392: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       CreateCustomLobby: () => Sh
+     });
+     var xh = Bh(1546),
+       Vh = (Bh(39396), Bh(8533)),
+       kh = Bh(52),
+       Oh = Bh(2240),
+       vh = Bh(1326),
+       Zh = Bh.n(vh),
+       Rh = Bh(5858),
+       nh = Bh(1391),
+       oh = Bh(1473),
+       Wh = Bh(3127),
+       Th = Bh(1924),
+       Hh = Bh(39404),
+ ... (500 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L9-L17` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L524-L532) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L9-L17)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1782),
-       GZ = QZ(1509),
-       pZ = QZ(1923),
-       yZ = QZ(6908),
-       rZ = QZ(8501),
-       NZ = QZ(1581),
-       gZ = QZ(1599),
-       IZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1804),
+       kh = Bh(1467),
+       Oh = Bh(1937),
+       vh = Bh(6975),
+       Zh = Bh(8513),
+       Rh = Bh(1546),
+       nh = Bh(1569),
+       oh = Bh(1364);
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L29` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L544) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L29)

```diff
-       } = (0, GZ.J)();
+       } = (0, kh.D)();
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L32` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L547) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L32)

```diff
-         children: [fZ && (0, IZ.jsx)(pZ.d, {}), !fZ && 0 === QZ.length && (0, IZ.jsx)("div", {
+         children: [bh && (0, oh.jsx)(Oh.c, {}), !bh && 0 === Bh.length && (0, oh.jsx)("div", {
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L35` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L550) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L35)

```diff
-         }), !fZ && QZ.map((ZZ => (0, IZ.jsx)(yZ.f, {
+         }), !bh && Bh.map((hh => (0, oh.jsx)(vh.g, {
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L64` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L579) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L64)

```diff
-       } = (0, GZ.J)(), [yZ, KZ] = (0, aZ.useState)(null);
+       } = (0, kh.D)(), [vh, Th] = (0, xh.useState)(null);
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L68` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L583) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L68)

```diff
-           children: [(0, IZ.jsx)(gZ.d, {
+           children: [(0, oh.jsx)(nh.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L77` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L592) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L77)

```diff
-             }), (0, IZ.jsx)(NZ.d, {
+             }), (0, oh.jsx)(Rh.c, {
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L90` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L605) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L90)

```diff
-         }), null !== yZ && (0, IZ.jsx)(rZ.e, {
+         }), null !== vh && (0, oh.jsx)(Zh.g, {
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L121` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L636) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L121)

```diff
-   8475: (ZZ, fZ, QZ) => {
+   8484: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L123` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L638) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L123)

```diff
-       e: () => CZ
+       c: () => Wh
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L125` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L640) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L125)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L127-L133` → after: `L642-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L642-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L642-L648) · [Before (L127-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L127-L133)

```diff
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L137` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L652-L653) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L137)

```diff
-         game: fZ
+         game: bh,
+         defer: Bh = !1
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L140-L141` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L656-L659) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L140-L141)

```diff
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L145` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L663) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L145)

```diff
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L148` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L666) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L148)

```diff
-           className: sZ()("SchematicImage", gZ.i, {
+           className: Vh()("SchematicImage", nh.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L151-L152` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L669-L670) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L151-L152)

```diff
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
+           style: (0, nh.d)(Th),
+           children: (0, oh.jsx)(nh.b, {
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L157` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L675) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L157)

```diff
-           children: (0, IZ.jsx)(GZ.d, {
+           children: (0, oh.jsx)(kh.b, {
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L164` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L682) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L164)

```diff
-   8587: (ZZ, fZ, QZ) => {
+   8599: (hh, bh, Bh) => {
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L166` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L684) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L166)

```diff
-       b: () => qZ
+       e: () => fh
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L168-L169` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L686-L687) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L168-L169)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L171-L180` → after: `L689-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L689-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L689-L698) · [Before (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L171-L180)

```diff
-       pZ = QZ(8552),
-       yZ = QZ(1923),
-       rZ = QZ(1509),
-       NZ = QZ(6565),
-       gZ = QZ(6719),
-       IZ = QZ(1829),
-       CZ = QZ(6574),
-       KZ = QZ(8596),
-       vZ = QZ(8610),
-       uZ = QZ(1395);
+       Oh = Bh(8563),
+       vh = Bh(1937),
+       Zh = Bh(1467),
+       Rh = Bh(6658),
+       nh = Bh(6811),
+       oh = Bh(1835),
+       Wh = Bh(6666),
+       Th = Bh(8606),
+       Hh = Bh(8624),
+       th = Bh(1364);
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L192` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L710) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L192)

```diff
-       } = (0, rZ.J)(), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)([]), SZ = (0, aZ.useRef)(null);
+       } = (0, Zh.D)(), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)([]), Lh = (0, xh.useRef)(null);
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L199-L200` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L717-L718) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L199-L200)

```diff
-           } = await (0, NZ.n)(ZZ);
-           if ("customGame" === hZ && (0, gZ.g)(fZ)) return void bZ(oZ(gZ.b));
+           } = await (0, Rh.r)(hh);
+           if ("customGame" === Kh && (0, nh.i)(bh)) return void ih(mh(nh.c));
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L214` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L732) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L214)

```diff
-             return (0, KZ.h)(oZ, fZ, QZ)
+             return (0, Th.e)(mh, bh, Bh)
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L219` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L737) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L219)

```diff
-               aZ && QZ.e(299).then((() => QZ(40076))).then((QZ => {
+               xh && Bh.e(301).then((() => Bh(40019))).then((Bh => {
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L236-L237` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L754-L755) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L236-L237)

```diff
-             const ZZ = "customTexturePack:invalidPack" !== fZ.translationKey || (0, vZ.e)() ? fZ.translationKey : "customTexturePack:invalidPackZip";
-             bZ((0, KZ.h)(oZ, ZZ, fZ.params))
+             const hh = "customTexturePack:invalidPack" !== bh.translationKey || (0, Hh.f)() ? bh.translationKey : "customTexturePack:invalidPackZip";
+             ih((0, Th.e)(mh, hh, bh.params))
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L248` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L766) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L248)

```diff
-       } = (0, pZ.c)({
+       } = (0, Oh.b)({
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L288` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L806) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L288)

```diff
-             children: (0, uZ.jsx)(yZ.d, {})
+             children: (0, th.jsx)(vh.c, {})
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L292` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L810) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L292)

```diff
-               children: (0, uZ.jsx)(IZ.d, {
+               children: (0, th.jsx)(oh.b, {
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L302` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L820) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L302)

```diff
-               children: (0, uZ.jsx)(IZ.d, {
+               children: (0, th.jsx)(oh.b, {
```

#### 34. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L307` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L825) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L307)

```diff
-               children: oZ((0, vZ.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: mh((0, Hh.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 35. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L309` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L827) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L309)

```diff
-           }), !nZ && (0, uZ.jsx)(vZ.c, {
+           }), !wh && (0, th.jsx)(Hh.d, {
```

#### 36. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L320` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L838) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L320)

```diff
-   8610: (ZZ, fZ, QZ) => {
+   8624: (hh, bh, Bh) => {
```

#### 37. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L322-L323` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L840-L841) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/145.js#L322-L323)

```diff
-       c: () => gZ,
-       e: () => NZ
+       d: () => nh,
+       f: () => Rh
```
