# Changed — Bundle Modifications Report (Part 078 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `78 / 93` (**418** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 077](part-077.md) · [Part 079 →](part-079.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1279 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 19. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L253` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L204) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L253)

```diff
-       return `camera set by ${pZ.get(ZZ[fZ+1])}: heading ${`${yZ(ZZ[fZ+2])} -> ${yZ(ZZ[fZ+4])}`} deg, pitch ${`${yZ(ZZ[fZ+3])} -> ${yZ(ZZ[fZ+5])}`} deg, at ${ZZ[fZ].toFixed(1)} ms`
+       return `camera set by ${Oh.get(hh[bh+1])}: heading ${`${vh(hh[bh+2])} -> ${vh(hh[bh+4])}`} deg, pitch ${`${vh(hh[bh+3])} -> ${vh(hh[bh+5])}`} deg, at ${hh[bh].toFixed(1)} ms`
```

#### 20. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L255-L256` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L206-L207) · [Before (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L255-L256)

```diff
-     var NZ = QZ(42628),
-       gZ = QZ(1241);
+     var Rh = Bh(42588),
+       nh = Bh(1197);
```

#### 21. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L268` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L219) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L268)

```diff
-         this.frames = 0, this.looked = 0, this.idle = 0, this.YV = 0, this.pastLimit = 0, this.lockSkips = 0, this.vv = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+         this.frames = 0, this.looked = 0, this.idle = 0, this.RD = 0, this.pastLimit = 0, this.lockSkips = 0, this.zH = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L271` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L222) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L271)

```diff
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.YV > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.RD > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 23. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L280` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L231) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L280)

```diff
-         return this.YV > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.RD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 24. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L286` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L237) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L286)

```diff
-         this.topicOn = (0, sZ.l)("look"), this.remote = (0, sZ.m)(), this.tally = new vZ, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(fZ) {
+         this.topicOn = (0, Vh.m)("look"), this.remote = (0, Vh.o)(), this.tally = new Hh, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(bh) {
```

#### 25. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L288` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L239) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L288)

```diff
-           if (NZ.j.step(fZ, QZ), !ZZ.topicOn) return;
+           if (Rh.k.step(bh, Bh), !hh.topicOn) return;
```

#### 26. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L301` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L252) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L301)

```diff
-             case NZ.i.idle:
+             case Rh.g.idle:
```

#### 27. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L303-L306` → after: `L254-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L254-L257) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L303-L306)

```diff
-             case NZ.i.vv:
-               return void qZ.vv++;
-             case NZ.i.mV:
-               return qZ.lockSkips++, void(0 === GZ && 0 === pZ || ZZ.outlier(`lock skip dropped raw (${CZ(GZ)}, ${CZ(pZ)}) at ${KZ(aZ)} ms`))
+             case Rh.g.zH:
+               return void fh.zH++;
+             case Rh.g.nD:
+               return fh.lockSkips++, void(0 === kh && 0 === Oh || hh.outlier(`lock skip dropped raw (${Wh(kh)}, ${Wh(Oh)}) at ${Th(xh)} ms`))
```

#### 28. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L310-L311` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L261-L262) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L310-L311)

```diff
-             hZ = `raw (${CZ(GZ)}, ${CZ(pZ)}) over ${KZ(sZ)} ms, limit ${CZ(uZ)}, filter v (${IZ.toFixed(3)}, ${vZ.toFixed(3)}) px/ms, at ${KZ(aZ)} ms`;
-           gZ === NZ.i.YV ? (qZ.YV++, ZZ.outlier(`spike put right: ${hZ} -> turned (${CZ(yZ)}, ${CZ(rZ)})`)) : zZ ? (qZ.pastLimit++, ZZ.outlier(`kept past limit: ${hZ}`)) : sZ > 50 && (qZ.longFrames++, ZZ.remote || ZZ.outlier(`long frame: ${hZ}, turned in full`))
+             Kh = `raw (${Wh(kh)}, ${Wh(Oh)}) over ${Th(Vh)} ms, limit ${Wh(th)}, filter v (${oh.toFixed(3)}, ${Hh.toFixed(3)}) px/ms, at ${Th(xh)} ms`;
+           nh === Rh.g.RD ? (fh.RD++, hh.outlier(`spike put right: ${Kh} -> turned (${Wh(vh)}, ${Wh(Zh)})`)) : Xh ? (fh.pastLimit++, hh.outlier(`kept past limit: ${Kh}`)) : Vh > 50 && (fh.longFrames++, hh.remote || hh.outlier(`long frame: ${Kh}, turned in full`))
```

#### 29. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L317` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L268) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L317)

```diff
-           if (NZ.j.mouseMove(ZZ, QZ), !this.topicOn) return;
+           if (Rh.k.mouseMove(hh, Bh), !this.topicOn) return;
```

#### 30. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L323` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L274) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L323)

```diff
-           aZ.events++, aZ.pointers.set(this.pointerType, (null !== (fZ = aZ.pointers.get(this.pointerType)) && void 0 !== fZ ? fZ : 0) + 1);
+           xh.events++, xh.pointers.set(this.pointerType, (null !== (bh = xh.pointers.get(this.pointerType)) && void 0 !== bh ? bh : 0) + 1);
```

#### 31. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L325` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L276) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L325)

```diff
-           aZ.eventMax = Math.max(aZ.eventMax, pZ), pZ > 0 && ("touch" !== this.pointerType || this.pointerMoved) && aZ.pointerMoves++, pZ >= 200 && (aZ.bigEvents++, this.eventOutlier(`big mousemove (${sZ}, ${GZ}) at ${KZ(ZZ.timeStamp)} ms, lock ${QZ?"held":"free"}`))
+           xh.eventMax = Math.max(xh.eventMax, Oh), Oh > 0 && ("touch" !== this.pointerType || this.pointerMoved) && xh.pointerMoves++, Oh >= 200 && (xh.bigEvents++, this.eventOutlier(`big mousemove (${Vh}, ${kh}) at ${Th(hh.timeStamp)} ms, lock ${Bh?"held":"free"}`))
```

#### 32. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L328` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L279) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L328)

```diff
-           ZZ ? NZ.j.lockGained() : NZ.j.change(NZ.c.lockLost), this.topicOn && (0, sZ.i)("look", `pointer lock ${ZZ?`gained (${ZZ.tagName.toLowerCase()})`:"lost"} at ${KZ(performance.now())} ms`)
+           hh ? Rh.k.lockGained() : Rh.k.change(Rh.d.lockLost), this.topicOn && (0, Vh.h)("look", `pointer lock ${hh?`gained (${hh.tagName.toLowerCase()})`:"lost"} at ${Th(performance.now())} ms`)
```

#### 33. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L330` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L281) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L330)

```diff
-           NZ.j.change(NZ.c.lockError), this.topicOn && (0, sZ.i)("look", `pointer lock request failed at ${KZ(performance.now())} ms`)
+           Rh.k.change(Rh.d.lockError), this.topicOn && (0, Vh.h)("look", `pointer lock request failed at ${Th(performance.now())} ms`)
```

#### 34. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L332` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L283) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L332)

```diff
-           NZ.j.change("hidden" === document.visibilityState ? NZ.c.hidden : NZ.c.visible), this.topicOn && (0, sZ.i)("look", `page ${document.visibilityState} at ${KZ(performance.now())} ms`)
+           Rh.k.change("hidden" === document.visibilityState ? Rh.d.hidden : Rh.d.visible), this.topicOn && (0, Vh.h)("look", `page ${document.visibilityState} at ${Th(performance.now())} ms`)
```

#### 35. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L334` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L285) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L334)

```diff
-           NZ.j.change(NZ.c.focus)
+           Rh.k.change(Rh.d.focus)
```

#### 36. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L336` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L287) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L336)

```diff
-           NZ.j.change(NZ.c.blur)
+           Rh.k.change(Rh.d.blur)
```

#### 37. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L347-L348` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L298-L299) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L347-L348)

```diff
-             QZ = [`${ZZ.frames} frames (${ZZ.looked} looked, ${ZZ.idle} idle${"wasm"===NZ.j.client?`, ${ZZ.vv} carried`:""})`, `dt avg ${KZ(fZ)} min ${KZ(ZZ.dtMin)} max ${KZ(ZZ.dtMax)}, ${ZZ.longFrames} long`, `${ZZ.events} mousemoves (max ${CZ(ZZ.eventMax)} px, ${ZZ.bigEvents} b … [truncated]
-           ZZ.dropped > 0 && QZ.push(`${ZZ.dropped} doubled spike copies dropped`), ZZ.cameraSets > 0 && QZ.push(`${ZZ.cameraSets} camera sets`), ZZ.cameraSetsLost > 0 && QZ.push(`${ZZ.cameraSetsLost} camera set records lost`), ZZ.lost > 0 && QZ.push(`${ZZ.lost} records lost`), ZZ … [truncated]
+             Bh = [`${hh.frames} frames (${hh.looked} looked, ${hh.idle} idle${"wasm"===Rh.k.client?`, ${hh.zH} carried`:""})`, `dt avg ${Th(bh)} min ${Th(hh.dtMin)} max ${Th(hh.dtMax)}, ${hh.longFrames} long`, `${hh.events} mousemoves (max ${Wh(hh.eventMax)} px, ${hh.bigEvents} b … [truncated]
+           hh.dropped > 0 && Bh.push(`${hh.dropped} doubled spike copies dropped`), hh.cameraSets > 0 && Bh.push(`${hh.cameraSets} camera sets`), hh.cameraSetsLost > 0 && Bh.push(`${hh.cameraSetsLost} camera set records lost`), hh.lost > 0 && Bh.push(`${hh.lost} records lost`), hh … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L350` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L301) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L350)

```diff
-           ZZ.events > 0 && aZ.push(`moves by pointer: ${Array.from(ZZ.pointers,(ZZ=>{let[fZ,QZ]=ZZ;return`${fZ} ${QZ}`})).join(", ")}`), "wasm" === NZ.j.client && aZ.push(`menu ${ZZ.menuFrames}, frozen ${ZZ.frozenFrames}, lockless ${ZZ.locklessFrames} frames`, `moves dropped: unp … [truncated]
+           hh.events > 0 && xh.push(`moves by pointer: ${Array.from(hh.pointers,(hh=>{let[bh,Bh]=hh;return`${bh} ${Bh}`})).join(", ")}`), "wasm" === Rh.k.client && xh.push(`menu ${hh.menuFrames}, frozen ${hh.frozenFrames}, lockless ${hh.locklessFrames} frames`, `moves dropped: unp … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L354` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L305) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L354)

```diff
-         if (NZ.j.start(ZZ, null !== document.pointerLockElement), this.takes = fZ, this.topicOn) {
+         if (Rh.k.start(hh, null !== document.pointerLockElement), this.takes = bh, this.topicOn) {
```

#### 40. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L358` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L309) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L358)

```diff
-           (0, sZ.i)("look", `start: ${ZZ} client, dpr ${window.devicePixelRatio}, screen ${fZ.width}x${fZ.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+           (0, Vh.h)("look", `start: ${hh} client, dpr ${window.devicePixelRatio}, screen ${bh.width}x${bh.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
```

#### 41. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L361` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L312) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L361)

```diff
-           if (this.started = !0, (0, gZ.c)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror" … [truncated]
+           if (this.started = !0, (0, nh.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror" … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L366` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L317) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L366)

```diff
-           this.topicOn && !this.remote && (0, sZ.g)("look", (() => NZ.j.dumpText()))
+           this.topicOn && !this.remote && (0, Vh.f)("look", (() => Rh.k.dumpText()))
```

#### 43. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L371` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L322) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L371)

```diff
-         fZ.outliers >= 20 ? fZ.suppressed++ : (fZ.outliers++, (0, sZ.i)("look", ZZ))
+         bh.outliers >= 20 ? bh.suppressed++ : (bh.outliers++, (0, Vh.h)("look", hh))
```

#### 44. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L375` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L326) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L375)

```diff
-         fZ.eventLines >= 10 ? fZ.suppressed++ : (fZ.eventLines++, (0, sZ.i)("look", ZZ))
+         bh.eventLines >= 10 ? bh.suppressed++ : (bh.eventLines++, (0, Vh.h)("look", hh))
```

#### 45. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L381-L382` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L332-L333) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L381-L382)

```diff
-           this.counted(NZ.c.stepsLost, ZZ[0]), this.counted(NZ.c.droppedCopies, ZZ[1]);
-           for (let fZ = IZ; fZ + NZ.f <= ZZ.length; fZ += NZ.f) this.record(ZZ, fZ)
+           this.counted(Rh.d.stepsLost, hh[0]), this.counted(Rh.d.droppedCopies, hh[1]);
+           for (let bh = oh; bh + Rh.e <= hh.length; bh += Rh.e) this.record(hh, bh)
```

#### 46. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L385-L387` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L336-L338) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L385-L387)

```diff
-         if (fZ.length >= aZ.q) {
-           this.counted(NZ.c.cameraSetsLost, fZ[0]);
-           for (let ZZ = aZ.q; ZZ + aZ.t <= fZ.length; ZZ += aZ.t) NZ.j.cameraSet(fZ, ZZ), this.topicOn && (this.tally.cameraSets++, this.outlier(rZ(fZ, ZZ)))
+         if (bh.length >= xh.t) {
+           this.counted(Rh.d.cameraSetsLost, bh[0]);
+           for (let hh = xh.t; hh + xh.v <= bh.length; hh += xh.v) Rh.k.cameraSet(bh, hh), this.topicOn && (this.tally.cameraSets++, this.outlier(Zh(bh, hh)))
```

#### 47. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L392` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L343) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L392)

```diff
-         if (NZ.j.change(ZZ, fZ), !this.topicOn) return;
+         if (Rh.k.change(hh, bh), !this.topicOn) return;
```

#### 48. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L394` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L345) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L394)

```diff
-         ZZ === NZ.c.droppedCopies ? QZ.dropped += fZ : ZZ === NZ.c.stepsLost ? QZ.lost += fZ : QZ.cameraSetsLost += fZ
+         hh === Rh.d.droppedCopies ? Bh.dropped += bh : hh === Rh.d.stepsLost ? Bh.lost += bh : Bh.cameraSetsLost += bh
```

#### 49. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L417-L418` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L368-L369) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L417-L418)

```diff
-       } = await QZ.e(38).then((() => QZ(13972)));
-       await aZ, NZ.j.save({
+       } = await Bh.e(38).then((() => Bh(14175)));
+       await xh, Rh.k.save({
```

#### 50. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L424` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L375) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L424)

```diff
-   39658: (ZZ, fZ, QZ) => {
+   39585: (hh, bh, Bh) => {
```

#### 51. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L426` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L377) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L426)

```diff
-       c: () => aZ
+       e: () => xh
```

#### 52. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L430` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L381) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L430)

```diff
-   42990: (ZZ, fZ, QZ) => {
+   42923: (hh, bh, Bh) => {
```

#### 53. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L432-L433` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L383-L384) · [Before (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L432-L433)

```diff
-       c: () => sZ,
-       f: () => aZ
+       e: () => Vh,
+       i: () => xh
```

#### 54. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L443` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L394) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L443)

```diff
-   39902: (ZZ, fZ, QZ) => {
+   39872: (hh, bh, Bh) => {
```

#### 55. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L445-L446` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L396-L397) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L445-L446)

```diff
-       d: () => GZ,
-       h: () => NZ
+       c: () => kh,
+       g: () => Rh
```

#### 56. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L448-L449` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L399-L400) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L448-L449)

```diff
-     var aZ = QZ(2017),
-       sZ = QZ(4822);
+     var xh = Bh(2022),
+       Vh = Bh(3675);
```

#### 57. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L454-L455` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L405-L406) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L454-L455)

```diff
-         ...sZ.c.store,
-         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
+         ...Vh.e.store,
+         yaw: Vh.e.store.yaw + (null !== (bh = xh.d[hh].previewYaw) && void 0 !== bh ? bh : 0)
```

#### 58. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L554` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L505) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L554)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
+         return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.lastShown()) && void 0 !== hh ? hh : null
```

#### 59. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L560` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L511) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L560)

```diff
-         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
+         } : null !== (hh = null === (bh = (Bh = this.opened).drawWaitState) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : {}
```

#### 60. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L612` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L563) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L612)

```diff
-   44609: (ZZ, fZ, QZ) => {
+   44544: (hh, bh, Bh) => {
```

#### 61. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L619-L626` → after: `L570-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L570-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L570-L577) · [Before (L619-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L619-L626)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(904),
-       GZ = QZ(1946),
-       pZ = QZ(2379),
-       yZ = QZ(1957),
-       rZ = QZ(42741),
-       NZ = QZ(1230),
-       gZ = QZ(42725);
+     var xh = Bh(395),
+       Vh = Bh(886),
+       kh = Bh(1958),
+       Oh = Bh(2419),
+       vh = Bh(1965),
+       Zh = Bh(42704),
+       Rh = Bh(1189),
+       nh = Bh(42699);
```

#### 62. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L629` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L580) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L629)

```diff
-       (0, pZ.reportClientError)("matchmake_failed", ZZ, aZ.n[aZ.n.SHADER_PACK])
+       (0, Oh.reportClientError)("matchmake_failed", hh, xh.j[xh.j.SHADER_PACK])
```

#### 63. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L637` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L588) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L637)

```diff
-           } = await QZ.e(201).then((() => QZ(10884)));
+           } = await Bh.e(202).then((() => Bh(10911)));
```

#### 64. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L642` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L593) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L642)

```diff
-           } = await Promise.resolve().then((() => QZ(6261)));
+           } = await Promise.resolve().then((() => Bh(6304)));
```

#### 65. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L655` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L606) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L655)

```diff
-           } = await QZ.e(201).then((() => QZ(10884)));
+           } = await Bh.e(202).then((() => Bh(10911)));
```

#### 66. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L660` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L611) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L660)

```diff
-           } = await Promise.resolve().then((() => QZ(6261)));
+           } = await Promise.resolve().then((() => Bh(6304)));
```

#### 67. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L670` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L621) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L670)

```diff
-         pZ = (0, rZ.e)();
+         Oh = (0, Zh.c)();
```

#### 68. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L674` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L625) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L674)

```diff
-         game: (0, GZ.e)(fZ, sZ.G, "other"),
+         game: (0, kh.e)(bh, Vh.K, "other"),
```

#### 69. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L676` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L627) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L676)

```diff
-         visitSessionId: (0, NZ.getVisitSessionId)()
+         visitSessionId: (0, Rh.m)()
```

#### 70. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L680` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L631) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L680)

```diff
-   42790: (ZZ, fZ, QZ) => {
+   42746: (hh, bh, Bh) => {
```

#### 71. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L682-L683` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L633-L634) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L682-L683)

```diff
-       d: () => sZ,
-       g: () => GZ
+       b: () => Vh,
+       d: () => kh
```

#### 72. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L700` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L651) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L700)

```diff
-   13613: (ZZ, fZ, QZ) => {
+   13750: (hh, bh, Bh) => {
```

#### 73. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L704-L705` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L654-L656) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L704-L705)

```diff
-       g: () => yZ,
-       k: () => GZ
+       h: () => Oh,
+       j: () => vh,
+       l: () => kh
```

#### 74. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L730` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L681) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L730)

```diff
-   42749: (ZZ, fZ, QZ) => {
+   42716: (hh, bh, Bh) => {
```

#### 75. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L732-L735` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L683-L686) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L732-L735)

```diff
-       e: () => yZ,
-       h: () => pZ,
-       i: () => rZ,
-       l: () => NZ
+       b: () => vh,
+       d: () => Oh,
+       f: () => Zh,
+       h: () => Rh
```

#### 76. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L770` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L721) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L770)

```diff
-   42747: (ZZ, fZ, QZ) => {
+   42707: (hh, bh, Bh) => {
```

#### 77. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L772-L774` → after: `L723-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L723-L724) · [Before (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L772-L774)

```diff
-       d: () => yZ,
-       h: () => pZ,
-       j: () => rZ
+       c: () => Oh,
+       e: () => kh
```

#### 78. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L776` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L726) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L776)

```diff
-     var aZ = QZ(42749);
+     var xh = Bh(42716);
```

#### 79. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L782` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L731) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L782)

```diff
-       const fZ = (0, aZ.h)(),
+       const bh = (0, xh.d)(),
```

#### 80. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L784-L785` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L733) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L784-L785)

```diff
-           if (fZ(), sZ--, 0 === sZ)
-             for (const ZZ of [...GZ]) ZZ()
+           bh(), Vh--
```

#### 81. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L805` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L742) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L805)

```diff
-   42720: (ZZ, fZ, QZ) => {
+   42691: (hh, bh, Bh) => {
```

#### 82. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L808` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L745) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L808)

```diff
-       f: () => GZ
+       d: () => kh
```

#### 83. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L814` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L751) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L814)

```diff
-       return !0 !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.saveData) && !/2g$/.test(null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.effectiveType) && void 0 !== fZ ? fZ : "")
+       return !0 !== (null === hh || void 0 === hh ? void 0 : hh.saveData) && !/2g$/.test(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.effectiveType) && void 0 !== bh ? bh : "")
```

#### 84. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L827` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L764) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L827)

```diff
-   11030: (ZZ, fZ, QZ) => {
+   11067: (hh, bh, Bh) => {
```

#### 85. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L829-L830` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L766-L767) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L829-L830)

```diff
-       d: () => GZ,
-       h: () => sZ
+       b: () => kh,
+       e: () => Vh
```

#### 86. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L842` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L779) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L842)

```diff
-   44616: (ZZ, fZ, QZ) => {
+   44549: (hh, bh, Bh) => {
```

#### 87. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L845` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L782) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L845)

```diff
-       f: () => gZ
+       g: () => nh
```

#### 88. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L847-L850` → after: `L784-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L784-L787) · [Before (L847-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L847-L850)

```diff
-     var aZ = QZ(913),
-       sZ = QZ(2505),
-       GZ = QZ(1532),
-       pZ = QZ(13572);
+     var xh = Bh(889),
+       Vh = Bh(2329),
+       kh = Bh(1493),
+       Oh = Bh(13696);
```

#### 89. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L859-L860` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L796-L797) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L859-L860)

```diff
-       } = ZZ, sZ = aZ.d.duplicateLobbyNameError;
-       return (fZ === sZ.code || fZ === rZ) && (QZ === sZ.text || QZ === sZ.text + aZ.k)
+       } = hh, Vh = xh.e.duplicateLobbyNameError;
+       return (bh === Vh.code || bh === Zh) && (Bh === Vh.text || Bh === Vh.text + xh.o)
```

#### 90. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L863` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L800) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L863)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sZ.d;
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vh.e;
```

#### 91. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L866` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L803) · [Before (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L866)

```diff
-         (0, GZ.u)(fZ);
+         (0, kh.w)(bh);
```

#### 92. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L875` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L812) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L875)

```diff
-     const IZ = new Set([aZ.d.duplicateLobbyNameError.code, aZ.d.lobbyCantBeCreated.code, aZ.d.roomDisposedEarlyError.code, aZ.d.roomDisposedLateError.code, aZ.d.serverRoomLimitReached.code]);
+     const oh = new Set([xh.e.duplicateLobbyNameError.code, xh.e.lobbyCantBeCreated.code, xh.e.roomDisposedEarlyError.code, xh.e.roomDisposedLateError.code, xh.e.serverRoomLimitReached.code]);
```

#### 93. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L879` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L816) · [Before (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L879)

```diff
-       const fZ = (0, pZ.g)(ZZ);
+       const bh = (0, Oh.i)(hh);
```

#### 94. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L883` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L820) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L883)

```diff
-   44712: (ZZ, fZ, QZ) => {
+   44647: (hh, bh, Bh) => {
```

#### 95. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L885` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L822) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L885)

```diff
-       e: () => pZ
+       c: () => Oh
```

#### 96. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L887-L888` → after: `L824-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L824-L825) · [Before (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L887-L888)

```diff
-     var aZ = QZ(965),
-       sZ = QZ(116);
+     var xh = Bh(933),
+       Vh = Bh(87);
```

#### 97. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L892` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L829) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L892)

```diff
-       return "undefined" !== typeof window && (ZZ = (0, sZ.isMobile)(), fZ = (0, aZ.d)(), ZZ && null !== fZ && GZ.has(fZ));
+       return "undefined" !== typeof window && (hh = (0, Vh.isMobile)(), bh = (0, xh.e)(), hh && null !== bh && kh.has(bh));
```

#### 98. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L896` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L833) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L896)

```diff
-   13564: (ZZ, fZ, QZ) => {
+   13687: (hh, bh, Bh) => {
```

#### 99. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L899` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L836) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L899)

```diff
-       d: () => rZ
+       c: () => Zh
```

#### 100. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L901` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L838) · [Before (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L901)

```diff
-     var aZ = QZ(167);
+     var xh = Bh(133);
```

#### 101. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L912` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L849) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L912)

```diff
-         if (null === (0, aZ.zd)(ZZ)) return !1;
+         if (null === (0, xh.nd)(hh)) return !1;
```

#### 102. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L917` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L854) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L917)

```diff
-       }(fZ) ? fZ : ZZ
+       }(bh) ? bh : hh
```

#### 103. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L919-L920` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L856-L857) · [Before (L919-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L919-L920)

```diff
-     var GZ = QZ(1509),
-       pZ = QZ(1559);
+     var kh = Bh(1467),
+       Oh = Bh(1514);
```

#### 104. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L923` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L860) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L923)

```diff
-       return (0, GZ.C)(pZ.f.get().getCurrentLanguageCode(), ZZ.translationKey, ZZ.params)
+       return (0, kh.w)(Oh.f.get().getCurrentLanguageCode(), hh.translationKey, hh.params)
```

#### 105. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L928` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L865) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L928)

```diff
-       return "string" === typeof fZ ? fZ : yZ(fZ)
+       return "string" === typeof bh ? bh : vh(bh)
```

#### 106. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L933` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L870) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L933)

```diff
-       return "string" === typeof fZ ? fZ : yZ({
+       return "string" === typeof bh ? bh : vh({
```

#### 107. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L941` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L878) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L941)

```diff
-   42734: (ZZ, fZ, QZ) => {
+   42701: (hh, bh, Bh) => {
```

#### 108. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L943-L944` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L880-L881) · [Before (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L943-L944)

```diff
-       d: () => LZ,
-       e: () => eZ
+       e: () => ph,
+       i: () => dh
```

#### 109. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L946-L961` → after: `L883-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L883-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L883-L898) · [Before (L946-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L946-L961)

```diff
-     var aZ = QZ(164),
-       sZ = QZ(155),
-       GZ = QZ(1030),
-       pZ = QZ(6058),
-       yZ = QZ(475),
-       rZ = QZ(3966),
-       NZ = QZ(167),
-       gZ = QZ(493),
-       IZ = QZ(2464),
-       CZ = QZ(1626),
-       KZ = QZ(7440),
-       vZ = QZ(116),
-       uZ = QZ(826),
-       qZ = QZ(2333),
-       zZ = QZ(774),
-       hZ = QZ(42741),
+     var xh = Bh(128),
+       Vh = Bh(119),
+       kh = Bh(995),
+       Oh = Bh(3808),
+       vh = Bh(423),
+       Zh = Bh(4593),
+       Rh = Bh(133),
+       nh = Bh(437),
+       oh = Bh(2510),
+       Wh = Bh(1604),
+       Th = Bh(7480),
+       Hh = Bh(87),
+       th = Bh(810),
+       fh = Bh(2374),
+       Xh = Bh(757),
+       Kh = Bh(42704),
```

#### 110. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L963-L969` → after: `L900-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L900-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L900-L906) · [Before (L963-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L963-L969)

```diff
-       nZ = QZ(1230),
-       JZ = QZ(2150),
-       cZ = QZ(1035),
-       bZ = QZ(42321),
-       AZ = QZ(1756),
-       WZ = QZ(39699),
-       SZ = QZ(2214);
+       wh = Bh(1189),
+       lh = Bh(2141),
+       Ch = Bh(1001),
+       ih = Bh(42262),
+       Yh = Bh(1748),
+       Qh = Bh(7055),
+       Lh = Bh(2211);
```

#### 111. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L973` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L910) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L973)

```diff
-       return [...null !== (ZZ = navigator.languages) && void 0 !== ZZ ? ZZ : [null !== (fZ = navigator.language) && void 0 !== fZ ? fZ : "none"], "En-GB"]
+       return [...null !== (hh = navigator.languages) && void 0 !== hh ? hh : [null !== (bh = navigator.language) && void 0 !== bh ? bh : "none"], "En-Gb"]
```

#### 112. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L977-L978` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L914-L915) · [Before (L977-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L977-L978)

```diff
-       const XZ = (0, aZ.l)(fZ) ? (0, aZ.v)(fZ) : null,
-         dZ = ZZ.isLoggedIn() && void 0 !== (0, sZ.e)(GZ.n, uZ.siteUsed) ? (0, cZ.e)() : null,
+       const Jh = (0, xh.i)(bh) ? (0, xh.s)(bh) : null,
+         Sh = hh.isLoggedIn() && void 0 !== (0, Vh.c)(kh.s, th.siteUsed) ? (0, Ch.g)() : null,
```

#### 113. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L981` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L918) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L981)

```diff
-         } = (0, AZ.e)(),
+         } = (0, Yh.c)(),
```

#### 114. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L987-L989` → after: `L924-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L924-L926) · [Before (L987-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L987-L989)

```diff
-             joinDiscord: !!oZ.j.getItem("DiscordPressed"),
-             newGo: KZ.b,
-             ...(0, JZ.e)(ZZ.getMetricsCookies()),
+             joinDiscord: !!mh.e.getItem("DiscordPressed"),
+             newGo: Th.c,
+             ...(0, lh.f)(hh.getMetricsCookies()),
```

#### 115. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L992` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L929) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L992)

```diff
-             [pZ.c]: String(!(0, WZ.b)())
+             [Oh.c]: String(!(0, Qh.d)())
```

#### 116. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1000` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L937) · [Before (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1000)

```diff
-             deviceType: (0, zZ.c)()
+             deviceType: (0, Xh.b)()
```

#### 117. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1005` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L942) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1005)

```diff
-           version: yZ.d,
+           version: vh.c,
```

#### 118. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1008-L1015` → after: `L945-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L945-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L945-L952) · [Before (L1008-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1008-L1015)

```diff
-           playSessionId: (0, hZ.l)(fZ),
-           visitSessionId: (0, nZ.getVisitSessionId)(),
-           clientReason: IZ.q.reason,
-           budgetBasis: (0, bZ.i)(),
-           utcOffsetMinutes: (0, rZ.f)(),
-           inputClass: (0, SZ.d)(),
-           ...null !== CZ.m && {
-             diagClaim: CZ.m.claimId
+           playSessionId: (0, Kh.f)(bh),
+           visitSessionId: (0, wh.m)(),
+           clientReason: oh.m.reason,
+           budgetBasis: (0, ih.h)(),
+           utcOffsetMinutes: (0, Zh.j)(),
+           inputClass: (0, Lh.b)(),
+           ...null !== Wh.n && {
+             diagClaim: Wh.n.claimId
```

#### 119. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1024-L1025` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L961-L962) · [Before (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1024-L1025)

```diff
-       return null !== XZ && (0, NZ.yc)(XZ) ? (tZ.lobbyName = (0, aZ.i)(XZ, (0, aZ.t)(fZ), QZ), {
-         roomName: `classic_${gZ.h}`,
+       return null !== Jh && (0, Rh.ec)(Jh) ? (Nh.lobbyName = (0, xh.h)(Jh, (0, xh.r)(bh), Bh), {
+         roomName: `classic_${nh.e}`,
```

#### 120. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1033` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L970) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1033)

```diff
-   13466: (ZZ, fZ, QZ) => {
+   13586: (hh, bh, Bh) => {
```

#### 121. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1035-L1036` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L972-L973) · [Before (L1035-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1035-L1036)

```diff
-       b: () => GZ,
-       d: () => sZ
+       d: () => kh,
+       g: () => Vh
```

#### 122. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1048` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L985) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1048)

```diff
-   39738: (ZZ, fZ, QZ) => {
+   39667: (hh, bh, Bh) => {
```

#### 123. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1050` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L987) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1050)

```diff
-       c: () => yZ,
+       e: () => vh,
```

#### 124. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1054` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L991) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1054)

```diff
-     var aZ = QZ(39603);
+     var xh = Bh(39549);
```

#### 125. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1064` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1001) · [Before (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1064)

```diff
-       return null === sZ ? ZZ : {
+       return null === Vh ? hh : {
```

#### 126. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1075` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1012) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1075)

```diff
-   8367: (ZZ, fZ, QZ) => {
+   8378: (hh, bh, Bh) => {
```

#### 127. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1078-L1086` → after: `L1015-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1015-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1015-L1019) · [Before (L1078-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1078-L1086)

```diff
-       F: () => eZ,
-       J: () => hZ,
-       K: () => pZ,
-       N: () => yZ,
-       P: () => WZ,
-       c: () => AZ,
-       e: () => nZ,
-       f: () => XZ,
-       j: () => MZ,
+       C: () => Qh,
+       d: () => Yh,
+       g: () => wh,
+       h: () => Jh,
+       i: () => Ih,
```

#### 128. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1090-L1091` → after: `L1024-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1024-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1024-L1028) · [Before (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1090-L1091)

```diff
-       t: () => JZ,
-       x: () => SZ
+       r: () => Lh,
+       u: () => ph,
+       v: () => dh,
+       y: () => Kh,
+       z: () => Oh
```

#### 129. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1093` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1030) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1093)

```diff
-     var aZ = QZ(8376);
+     var xh = Bh(8387);
```

#### 130. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1102` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1039) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1102)

```diff
-       GZ = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
+       kh = null !== hh && void 0 !== hh ? hh : Vh
```

#### 131. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1194` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1131) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1194)

```diff
-       const GZ = (0, aZ.f)(fZ),
+       const kh = (0, xh.k)(bh),
```

#### 132. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1226` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1163) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1226)

```diff
-   43010: (ZZ, fZ, QZ) => {
+   42939: (hh, bh, Bh) => {
```

#### 133. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1228-L1229` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1165-L1166) · [Before (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1228-L1229)

```diff
-       d: () => pZ,
-       f: () => GZ
+       c: () => Oh,
+       e: () => kh
```

#### 134. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1231` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1168) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1231)

```diff
-     var aZ = QZ(42270);
+     var xh = Bh(42221);
```

#### 135. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1240-L1241` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1177-L1178) · [Before (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1240-L1241)

```diff
-       if (void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.FY)) return null;
-       if ((0, aZ.e)(ZZ)) return !1;
+       if (void 0 === (null === hh || void 0 === hh ? void 0 : hh.Wy)) return null;
+       if ((0, xh.h)(hh)) return !1;
```

#### 136. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1243` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1180) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1243)

```diff
-         return ZZ.FY()
+         return hh.Wy()
```

#### 137. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1245` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1182) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1245)

```diff
-         return (0, aZ.g)(ZZ, fZ), !1
+         return (0, xh.l)(hh, bh), !1
```

#### 138. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1249` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1186) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1249)

```diff
-   8393: (ZZ, fZ, QZ) => {
+   8408: (hh, bh, Bh) => {
```

#### 139. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1251` → after: `L1188-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1188-L1189) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1251)

```diff
-       d: () => sZ,
+       b: () => Vh,
+       e: () => kh,
```

#### 140. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1253-L1255` → after: `L1191-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1191-L1192) · [Before (L1253-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1253-L1255)

```diff
-       j: () => pZ,
-       l: () => aZ,
-       p: () => yZ
+       k: () => xh,
+       m: () => vh
```

#### 141. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1530` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1467) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1530)

```diff
-   44534: (ZZ, fZ, QZ) => {
+   44458: (hh, bh, Bh) => {
```

#### 142. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1532-L1534` → after: `L1469-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1469-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1469-L1471) · [Before (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1532-L1534)

```diff
-       e: () => pZ,
-       g: () => GZ,
-       k: () => sZ
+       c: () => Oh,
+       d: () => kh,
+       f: () => Vh
```

#### 143. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1551` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1488) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1551)

```diff
-   44373: (ZZ, fZ, QZ) => {
+   44282: (hh, bh, Bh) => {
```

#### 144. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1553` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1490) · [Before (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1553)

```diff
-       c: () => pZ
+       d: () => Oh
```

#### 145. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1555-L1556` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1492-L1493) · [Before (L1555-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1555-L1556)

```diff
-     var aZ = QZ(4543),
-       sZ = QZ(4548);
+     var xh = Bh(4835),
+       Vh = Bh(4843);
```

#### 146. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1564` → after: `L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1501) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1564)

```diff
-       (0, sZ.s)(aZ.l.PointerLock, aZ.n.Releasing, 0, 0, 0), ZZ()
+       (0, Vh.w)(xh.j.PointerLock, xh.n.Releasing, 0, 0, 0), hh()
```

#### 147. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1567` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1504) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1567)

```diff
-   42878: (ZZ, fZ, QZ) => {
+   42815: (hh, bh, Bh) => {
```

#### 148. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1569` → after: `L1506-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1506-L1507) · [Before (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1569)

```diff
-       e: () => KZ,
+       d: () => Th,
+       f: () => Wh,
```

#### 149. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1572-L1573` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1510) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1572-L1573)

```diff
-       n: () => nZ,
-       p: () => IZ
+       m: () => oh
```

#### 150. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1575-L1579` → after: `L1512-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1512-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1512-L1516) · [Before (L1575-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1575-L1579)

```diff
-     var aZ = QZ(20),
-       sZ = QZ(4543),
-       GZ = QZ(4548),
-       pZ = QZ(4556),
-       yZ = QZ(4719),
+     var xh = Bh(19),
+       Vh = Bh(4835),
+       kh = Bh(4843),
+       Oh = Bh(4848),
+       vh = Bh(5002),
```

#### 151. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1585-L1586` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1522-L1523) · [Before (L1585-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1585-L1586)

```diff
-       if (NZ = 0 !== ZZ || 0 !== fZ, (0, pZ.e)() && NZ) return !1;
-       const QZ = (0, GZ.s)(sZ.l.Joystick, 0, ZZ, fZ, 0);
+       if (Rh = 0 !== hh || 0 !== bh, (0, Oh.d)() && Rh) return !1;
+       const Bh = (0, kh.w)(Vh.j.Joystick, 0, hh, bh, 0);
```

#### 152. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1618` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1555) · [Before (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1618)

```diff
-       return document.documentElement.classList.contains(yZ.n)
+       return document.documentElement.classList.contains(vh.o)
```

#### 153. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1682` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1619) · [Before (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1682)

```diff
-         if (!fZ) return void this.write(sZ.l.TouchZone, ZZ, 0, 0, 0);
+         if (!bh) return void this.write(Vh.j.TouchZone, hh, 0, 0, 0);
```

#### 154. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1687` → after: `L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1624) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1687)

```diff
-         this.write(sZ.l.TouchZone, ZZ, GZ.x - this.canvasLeft, GZ.y - this.canvasTop, hZ(QZ.width, QZ.height));
+         this.write(Vh.j.TouchZone, hh, kh.x - this.canvasLeft, kh.y - this.canvasTop, Kh(Bh.width, Bh.height));
```

#### 155. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1689` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1626) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1689)

```diff
-         this.write(sZ.l.TouchZone, 256 | ZZ, 0, 0, pZ ? hZ(pZ.width, pZ.height) : 0)
+         this.write(Vh.j.TouchZone, 256 | hh, 0, 0, Oh ? Kh(Oh.width, Oh.height) : 0)
```

#### 156. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1693` → after: `L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1630) · [Before (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1693)

```diff
-           QZ = aZ.e.get("worldPanelHud");
+           Bh = xh.d.get("worldPanelHud");
```

#### 157. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1701-L1702` → after: `L1638-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1638-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1638-L1639) · [Before (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1701-L1702)

```diff
-     }(GZ.s);
-     (0, rZ.p)(yZ.f, (() => {
+     }(kh.w);
+     (0, Zh.m)(vh.i, (() => {
```

#### 158. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1706` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1643) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1706)

```diff
-   8169: (ZZ, fZ, QZ) => {
+   8185: (hh, bh, Bh) => {
```

#### 159. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1709` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1646) · [Before (L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1709)

```diff
-       d: () => pZ,
+       c: () => Oh,
```

#### 160. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1712-L1713` → after: `L1649-L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1649-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1649-L1650) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1712-L1713)

```diff
-     var aZ = QZ(4543),
-       sZ = QZ(4548);
+     var xh = Bh(4835),
+       Vh = Bh(4843);
```

#### 161. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1724` → after: `L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1661) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1724)

```diff
-           sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
+           Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
```

#### 162. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1748` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1685) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1748)

```diff
-       rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
+       Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
```

#### 163. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1751` → after: `L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1688) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1751)

```diff
-       return (0, sZ.u)(ZZ, GZ & ZZ)
+       return (0, Vh.E)(hh, kh & hh)
```

#### 164. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1754` → after: `L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1691) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1754)

```diff
-   44627: (ZZ, fZ, QZ) => {
+   44565: (hh, bh, Bh) => {
```

#### 165. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1756-L1757` → after: `L1693-L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1693-L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1693-L1694) · [Before (L1756-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1756-L1757)

```diff
-       e: () => zZ,
-       g: () => hZ
+       b: () => Xh,
+       e: () => Kh
```

#### 166. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1759-L1766` → after: `L1696-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1696-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1696-L1703) · [Before (L1759-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1759-L1766)

```diff
-     var aZ = QZ(44629),
-       sZ = QZ(2310),
-       GZ = QZ(913),
-       pZ = QZ(2282),
-       yZ = QZ(2456),
-       rZ = QZ(1514),
-       NZ = QZ(826),
-       gZ = QZ(1428);
+     var xh = Bh(44567),
+       Vh = Bh(2319),
+       kh = Bh(889),
+       Oh = Bh(2280),
+       vh = Bh(2503),
+       Zh = Bh(1473),
+       Rh = Bh(810),
+       nh = Bh(1391);
```

#### 167. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1770` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1707) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1770)

```diff
-       } = await (0, gZ.postJsonWithMetricsCookiesAndJsonResponse)(`${rZ.clientSideServerUrls.indexUrl}/index/app-attestation`, fZ, {
+       } = await (0, nh.postJsonWithMetricsCookiesAndJsonResponse)(`${Zh.clientSideServerUrls.indexUrl}/index/app-attestation`, bh, {
```

#### 168. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1798` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1735) · [Before (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1798)

```diff
-         return "object" === typeof ZZ && null !== ZZ && ZZ.code === GZ.d.VpnIp.code
+         return "object" === typeof hh && null !== hh && hh.code === kh.e.VpnIp.code
```

#### 169. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1803-L1806` → after: `L1740-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1740-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1740-L1743) · [Before (L1803-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1803-L1806)

```diff
-     var vZ = QZ(42734),
-       uZ = QZ(42249),
-       qZ = QZ(42456);
-     const zZ = aZ.d.timeForPlayerToConnect - 1e4;
+     var Hh = Bh(42701),
+       th = Bh(42200),
+       fh = Bh(42398);
+     const Xh = xh.c.timeForPlayerToConnect - 1e4;
```

#### 170. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1812` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1749) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1812)

```diff
-         throw console.error("[bloxd-wasm-client] could not get a traffic code", gZ), new qZ.r(gZ)
+         throw console.error("[bloxd-wasm-client] could not get a traffic code", nh), new fh.x(nh)
```

#### 171. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1818` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1755) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1818)

```diff
-         const fZ = (0, vZ.e)(ZZ, GZ, pZ, sZ, (ZZ => {
+         const bh = (0, Hh.i)(hh, kh, Oh, Vh, (hh => {
```

#### 172. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1823` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1760) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1823)

```diff
-         const yZ = (0, uZ.C)();
+         const vh = (0, th.K)();
```

#### 173. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1842` → after: `L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1779) · [Before (L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1842)

```diff
-   44809: (ZZ, fZ, QZ) => {
+   44756: (hh, bh, Bh) => {
```

#### 174. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1844-L1847` → after: `L1781-L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1781-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1781-L1784) · [Before (L1844-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1844-L1847)

```diff
-       d: () => vZ,
-       h: () => CZ,
-       l: () => IZ,
-       n: () => KZ
+       e: () => Hh,
+       f: () => Wh,
+       j: () => oh,
+       l: () => Th
```

#### 175. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1849-L1853` → after: `L1786-L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1786-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1786-L1790) · [Before (L1849-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1849-L1853)

```diff
-     var aZ = QZ(6388),
-       sZ = QZ(39738),
-       GZ = QZ(6368),
-       pZ = QZ(44703),
-       yZ = QZ(42499);
+     var xh = Bh(6463),
+       Vh = Bh(39667),
+       kh = Bh(6437),
+       Oh = Bh(44639),
+       vh = Bh(42437);
```

#### 176. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1864` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1801) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1864)

```diff
-       return null !== (ZZ = null === (fZ = rZ) || void 0 === fZ ? void 0 : fZ.footprint()) && void 0 !== ZZ ? ZZ : null
+       return null !== (hh = null === (bh = Zh) || void 0 === bh ? void 0 : bh.footprint()) && void 0 !== hh ? hh : null
```

#### 177. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1873` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1810) · [Before (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1873)

```diff
-       return gZ ??= new yZ.c((0, GZ.k)(), {
+       return nh ??= new vh.d((0, kh.i)(), {
```

#### 178. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1875` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1812) · [Before (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1875)

```diff
-           const ZZ = (0, aZ.b)();
+           const hh = (0, xh.c)();
```

#### 179. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1889` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1826) · [Before (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1889)

```diff
-           return null === ZZ || null === NZ ? null : NZ + (0, GZ.i)() - ZZ
+           return null === hh || null === Rh ? null : Rh + (0, kh.g)() - hh
```

#### 180. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1893` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1830) · [Before (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1893)

```diff
-           return null !== (ZZ = null === (fZ = rZ) || void 0 === fZ ? void 0 : fZ.sheds()) && void 0 !== ZZ ? ZZ : 0
+           return null !== (hh = null === (bh = Zh) || void 0 === bh ? void 0 : bh.sheds()) && void 0 !== hh ? hh : 0
```

#### 181. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1905-L1906` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1842-L1843) · [Before (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1905-L1906)

```diff
-         const ZZ = (0, pZ.f)();
-         null !== ZZ && (0, pZ.m)(ZZ)
+         const hh = (0, Oh.g)();
+         null !== hh && (0, Oh.j)(hh)
```

#### 182. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1908` → after: `L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1845) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1908)

```diff
-         console.info(`[bloxd-wasm-client] first-play ramp: ${ZZ}`)
+         console.info(`[bloxd-wasm-client] first-play ramp: ${hh}`)
```

#### 183. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1912` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1849) · [Before (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1912)

```diff
-   8626: (ZZ, fZ, QZ) => {
+   8634: (hh, bh, Bh) => {
```

#### 184. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1924-L1927` → after: `L1861-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1861-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1861-L1864) · [Before (L1924-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1924-L1927)

```diff
-         textureOverrides: null !== (fZ = ZZ.textureOverrides) && void 0 !== fZ ? fZ : {},
-         modelOverrides: null !== (QZ = ZZ.modelOverrides) && void 0 !== QZ ? QZ : {},
-         skyBoxes: null !== (aZ = ZZ.skyBoxes) && void 0 !== aZ ? aZ : {},
-         customCss: null !== (sZ = ZZ.customCss) && void 0 !== sZ ? sZ : {
+         textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
+         modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
+         skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
+         customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
```

#### 185. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1931` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1868) · [Before (L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1931)

```diff
-         animations: null !== (GZ = ZZ.animations) && void 0 !== GZ ? GZ : {}
+         animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
```

#### 186. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1944-L1945` → after: `L1881-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1881-L1882) · [Before (L1944-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1944-L1945)

```diff
-       d: () => sZ,
-       e: () => aZ
+       c: () => Vh,
+       g: () => xh
```

#### 187. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1948` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1885) · [Before (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1948)

```diff
-   44697: (ZZ, fZ, QZ) => {
+   44633: (hh, bh, Bh) => {
```

#### 188. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1953` → after: `L1889-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1889-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1889-L1891) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1953)

```diff
-       i: () => vZ
+       j: () => ih,
+       k: () => Kh,
+       n: () => Xh
```

#### 189. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1955-L1960` → after: `L1893-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1893-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1893-L1901) · [Before (L1955-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1955-L1960)

```diff
-     var aZ = QZ(2505),
-       sZ = QZ(1532),
-       GZ = QZ(44616),
-       pZ = QZ(10131),
-       yZ = QZ(42469),
-       rZ = QZ(42456);
+     var xh = Bh(10152),
+       Vh = Bh(1594),
+       kh = Bh(2329),
+       Oh = Bh(1493),
+       vh = Bh(44549),
+       Zh = Bh(10149),
+       Rh = Bh(42407),
+       nh = Bh(42398),
+       oh = Bh(790);
```

#### 190. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1984` → after: `L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1925) · [Before (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1984)

```diff
-       return `${aZ?"https":"http"}://${sZ}${GZ}/matchmake/${fZ}/${encodeURIComponent(QZ)}${pZ?`?${pZ}`:""}`
+       return `${xh?"https":"http"}://${Vh}${kh}/matchmake/${bh}/${encodeURIComponent(Bh)}${Oh?`?${Oh}`:""}`
```

#### 191. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1989-L1990` → after: `L1930-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1930-L1931) · [Before (L1989-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1989-L1990)

```diff
-       const aZ = null !== (QZ = fZ.protocol) && void 0 !== QZ ? QZ : "ws";
-       if ("ws" !== aZ) throw new Error(`seat reservation asks for the ${aZ} transport`);
+       const xh = null !== (Bh = bh.protocol) && void 0 !== Bh ? Bh : "ws";
+       if ("ws" !== xh) throw new Error(`seat reservation asks for the ${xh} transport`);
```

#### 192. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1998` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1939) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L1998)

```diff
-       return `${sZ?"wss":"ws"}://${fZ.room.publicAddress||`${GZ}${pZ}`}/${fZ.room.processId}/${fZ.room.roomId}?${rZ.toString()}`
+       return `${Vh?"wss":"ws"}://${bh.room.publicAddress||`${kh}${Oh}`}/${bh.room.processId}/${bh.room.roomId}?${Zh.toString()}`
```

#### 193. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2003` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1944) · [Before (L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2003)

```diff
-       const CZ = null !== (yZ = NZ.sleep) && void 0 !== yZ ? yZ : aZ.d,
+       const th = null !== (Rh = Wh.sleep) && void 0 !== Rh ? Rh : kh.e,
```

#### 194. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2005-L2006` → after: `L1946-L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1946-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1946-L1947) · [Before (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2005-L2006)

```diff
-         uZ = new pZ.d((() => {
-           (0, sZ.l)(vZ.controller, new pZ.e("seat"))
+         Kh = new Zh.c((() => {
+           (0, Oh.m)(Xh.controller, new Zh.d("seat"))
```

#### 195. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2012` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1953) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2012)

```diff
-         const aZ = await (0, GZ.f)((() => async function(ZZ, fZ, QZ, aZ) {
+         const kh = await (0, vh.g)((() => async function(hh, bh, Bh, kh) {
```

#### 196. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2017` → after: `L1958-L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1958-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1958-L1972) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2017)

```diff
-           } = aZ, NZ = KZ(ZZ, "joinOrCreate", fZ), CZ = JSON.stringify(QZ);
+           } = kh, Wh = fh(hh, "joinOrCreate", bh), th = JSON.stringify(Bh), {
+             credentials: Xh,
+             path: Kh
+           } = function(hh) {
+             return (0, xh.o)(new URL(hh).hostname) ? "no_cookies" === oh.d.seat_no_cookies_v1 ? {
+               credentials: "omit",
+               path: "direct_no_cookies"
+             } : {
+               credentials: "include",
+               path: "direct"
+             } : {
+               credentials: "include",
+               path: "other"
+             }
+           }(hh);
```

#### 197. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2021` → after: `L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1976) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2021)

```diff
-             if (KZ > 0) await yZ(null !== (uZ = IZ[KZ - 1]) && void 0 !== uZ ? uZ : 1500, pZ);
+             if (xh > 0) await Rh(null !== (ih = Hh[xh - 1]) && void 0 !== ih ? ih : 1500, Zh);
```

#### 198. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2023` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1978) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2023)

```diff
-             (0, sZ.u)(pZ);
+             (0, Oh.w)(Zh), (0, Vh.rb)("wasm_seat_asked", performance.now(), Kh);
```

#### 199. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2025` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1980) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2025)

```diff
-               ZZ = await zZ(NZ, CZ, aZ)
+               hh = await wh(Wh, th, Xh, kh)
```

#### 200. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2027` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1982) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2027)

```diff
-               (0, sZ.u)(pZ), vZ = qZ(oZ);
+               (0, Oh.w)(Zh), Ch = mh(Yh);
```

#### 201. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2038-L2039` → after: `L1993-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1993-L1994) · [Before (L2038-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2038-L2039)

```diff
-               if (fZ.ok && null !== QZ && bZ(QZ)) return QZ;
-               vZ = new rZ.q(`seat request answered HTTP ${fZ.status}${null===QZ?" without JSON":" without a seat"}`, !1, void 0, fZ.status)
+               if (bh.ok && null !== Bh && Lh(Bh)) return (0, Vh.rb)("wasm_seat_answered", performance.now(), Kh), Bh;
+               Ch = new nh.v(`seat request answered HTTP ${bh.status}${null===Bh?" without JSON":" without a seat"}`, !1, void 0, bh.status)
```

#### 202. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2042` → after: `L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L1997) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2042)

```diff
-           throw null !== (GZ = vZ) && void 0 !== GZ ? GZ : new rZ.q("seat request made no attempt", !1)
+           throw null !== (vh = Ch) && void 0 !== vh ? vh : new nh.v("seat request made no attempt", !1)
```

#### 203. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2055` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2010) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2055)

```diff
-       return new rZ.q(ZZ instanceof Error ? ZZ.message : String(ZZ), !0, ZZ)
+       return new nh.v(hh instanceof Error ? hh.message : String(hh), !0, hh)
```

#### 204. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2057` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2012) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2057)

```diff
-     async function zZ(ZZ, fZ, QZ) {
+     async function wh(hh, bh, Bh, xh) {
```

#### 205. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2061` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2016) · [Before (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2061)

```diff
-       } = QZ, pZ = null !== (aZ = QZ.fetch) && void 0 !== aZ ? aZ : fetch, yZ = await pZ(ZZ, {
+       } = xh, vh = null !== (Vh = xh.fetch) && void 0 !== Vh ? Vh : fetch, Zh = await vh(hh, {
```

#### 206. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2069` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2024) · [Before (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2069)

```diff
-         credentials: "include",
+         credentials: Bh,
```

#### 207. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2078` → after: `L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2033) · [Before (L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2078)

```diff
-             answer: "object" === typeof fZ && null !== fZ ? fZ : null,
+             answer: "object" === typeof bh && null !== bh ? bh : null,
```

#### 208. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2092` → after: `L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2047) · [Before (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2092)

```diff
-       return (0, sZ.u)(GZ), {
+       return (0, Oh.w)(kh), {
```

#### 209. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2101` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2056) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2101)

```diff
-       return new rZ.k(ZZ, "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.code) ? fZ.code : 0, (0, yZ.i)(ZZ).text)
+       return new nh.r(hh, "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.code) ? bh.code : 0, (0, Rh.l)(hh).text)
```

#### 210. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2104-L2105` → after: `L2059-L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2059-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2059-L2060) · [Before (L2104-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2104-L2105)

```diff
-       constructor(ZZ, fZ) {
-         super(ZZ), this.code = fZ, this.name = "SeatHttpError"
+       constructor(hh, bh, Bh) {
+         super(hh), this.code = bh, this.fromMatchmaker = Bh, this.final = void 0, this.name = "SeatHttpError"
```

#### 211. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2117` → after: `L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2072) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2117)

```diff
-       }), aZ);
+       }), !0 === Vh.sharesQuestionConnection && (0, xh.o)(th(hh).host) ? "omit" : "include", Vh);
```

#### 212. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2120-L2121` → after: `L2075-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2075-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2075-L2076) · [Before (L2120-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2120-L2121)

```diff
-         const ZZ = null !== GZ && "number" === typeof GZ.code && 0 !== GZ.code ? GZ.code : sZ.status;
-         throw new oZ(`the seat's reconnect was refused: ${null!==pZ&&void 0!==pZ?pZ:`HTTP ${sZ.status}`}`, ZZ)
+         const hh = null !== Oh && "number" === typeof Oh.code && 0 !== Oh.code ? Oh.code : null;
+         throw new Ch(`the seat's reconnect was refused: ${null!==vh&&void 0!==vh?vh:`HTTP ${kh.status}`}`, null !== hh && void 0 !== hh ? hh : kh.status, null !== hh)
```

#### 213. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2143` → after: `L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2098) · [Before (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2143)

```diff
-   8618: (ZZ, fZ, QZ) => {
+   8630: (hh, bh, Bh) => {
```

#### 214. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2146` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2101) · [Before (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2146)

```diff
-       f: () => yZ
+       h: () => vh
```

#### 215. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2148-L2149` → after: `L2103-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2103-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2103-L2104) · [Before (L2148-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2148-L2149)

```diff
-     var aZ = QZ(3085),
-       sZ = QZ(8626);
+     var xh = Bh(3065),
+       Vh = Bh(8634);
```

#### 216. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2159` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2114) · [Before (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2159)

```diff
-       return !(null === GZ || !(0, sZ.e)(GZ.pack, ZZ)) && (GZ = null, !0)
+       return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
```

#### 217. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2162` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2117) · [Before (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2162)

```diff
-   42120: (ZZ, fZ, QZ) => {
+   42065: (hh, bh, Bh) => {
```

#### 218. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2173` → after: `L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2128) · [Before (L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2173)

```diff
-   44831: (ZZ, fZ, QZ) => {
+   44775: (hh, bh, Bh) => {
```

#### 219. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2176` → after: `L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2131) · [Before (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2176)

```diff
-       i: () => aZ
+       f: () => xh
```

#### 220. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2181` → after: `L2136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2136) · [Before (L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2181)

```diff
-   44599: (ZZ, fZ, QZ) => {
+   44531: (hh, bh, Bh) => {
```

#### 221. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2192-L2196` → after: `L2147-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2147-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2147-L2151) · [Before (L2192-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2192-L2196)

```diff
-     var aZ = QZ(913),
-       sZ = QZ(1552),
-       GZ = QZ(459),
-       pZ = QZ(44601),
-       yZ = QZ(2637),
+     var xh = Bh(889),
+       Vh = Bh(1508),
+       kh = Bh(395),
+       Oh = Bh(44536),
+       vh = Bh(2639),
```

#### 222. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2198-L2210` → after: `L2153-L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2153-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2153-L2165) · [Before (L2198-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2198-L2210)

```diff
-       NZ = QZ(7432),
-       gZ = QZ(7791),
-       IZ = QZ(1743),
-       CZ = QZ(2319),
-       KZ = QZ(1756),
-       vZ = QZ(10698),
-       uZ = QZ(1614),
-       qZ = QZ(13613),
-       zZ = QZ(904),
-       hZ = QZ(1621),
-       oZ = QZ(7288),
-       nZ = QZ(2495),
-       JZ = QZ(6199);
+       Rh = Bh(7471),
+       nh = Bh(7811),
+       oh = Bh(1738),
+       Wh = Bh(2333),
+       Th = Bh(1748),
+       Hh = Bh(10731),
+       th = Bh(1594),
+       fh = Bh(13750),
+       Xh = Bh(886),
+       Kh = Bh(1600),
+       mh = Bh(7331),
+       wh = Bh(2533),
+       lh = Bh(6247);
```

#### 223. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2229` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2184) · [Before (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2229)

```diff
-       return null !== (fZ = zZ.h.find((ZZ => ZZ === QZ))) && void 0 !== fZ ? fZ : "other"
+       return null !== (bh = Xh.i.find((hh => hh === Bh))) && void 0 !== bh ? bh : "other"
```

#### 224. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2247` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2202) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2247)

```diff
-         loadMs: Math.round(Math.max(0, (null !== (fZ = bZ) && void 0 !== fZ ? fZ : QZ) - QZ)),
+         loadMs: Math.round(Math.max(0, (null !== (bh = ih) && void 0 !== bh ? bh : Bh) - Bh)),
```

#### 225. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2261` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2216) · [Before (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2261)

```diff
-       null !== bZ && null !== LZ && (0, uZ.ab)("wasm_loaded", bZ, `${LZ}:${(0,oZ.f)()}`)
+       null !== ih && null !== ph && (0, th.rb)("wasm_loaded", ih, `${ph}:${(0,mh.f)()}`)
```

#### 226. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2265` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2220) · [Before (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2265)

```diff
-         nZ.b.markAdmissionAwaited()
+         wh.c.markAdmissionAwaited()
```

#### 227. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2268` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2223) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2268)

```diff
-         nZ.b.markJoinAdEnded()
+         wh.c.markJoinAdEnded()
```

#### 228. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2271` → after: `L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2226) · [Before (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2271)

```diff
-         nZ.b.markAdmitted()
+         wh.c.markAdmitted()
```

#### 229. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2274-L2276` → after: `L2229-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2229-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2229-L2231) · [Before (L2274-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2274-L2276)

```diff
-     var DZ = QZ(44609),
-       YZ = QZ(481),
-       OZ = QZ(826),
+     var Dh = Bh(44544),
+       jh = Bh(429),
+       eh = Bh(810),
```

#### 230. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2278-L2295` → after: `L2233-L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2233-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2233-L2250) · [Before (L2278-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2278-L2295)

```diff
-     var TZ = QZ(42741),
-       RZ = QZ(1957),
-       mZ = QZ(44616),
-       lZ = QZ(13572),
-       xZ = QZ(10131),
-       wZ = QZ(43382),
-       jZ = QZ(44621),
-       BZ = QZ(42469),
-       Zf = QZ(42445),
-       ff = QZ(7677),
-       Qf = QZ(42456),
-       af = QZ(42462),
-       sf = QZ(44627),
-       Gf = QZ(1565),
-       pf = QZ(128),
-       yf = QZ(7440),
- ... (2 more removed lines; see GitHub link above)
+     var yh = Bh(42704),
+       Ph = Bh(1965),
+       rh = Bh(44549),
+       Uh = Bh(13696),
+       Ah = Bh(10149),
+       Mh = Bh(43273),
+       Eh = Bh(44557),
+       uh = Bh(42407),
+       hb = Bh(42390),
+       bb = Bh(7706),
+       Bb = Bh(42398),
+       xb = Bh(42402),
+       Vb = Bh(44565),
+       kb = Bh(1519),
+       Ob = Bh(93),
+       vb = Bh(7480),
+ ... (2 more added lines; see GitHub link above)
```

#### 231. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2297-L2298` → after: `L2252-L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2252-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2252-L2254) · [Before (L2297-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2297-L2298)

```diff
-       iI: () => (0, Gf.f)(),
-       inbuiltOverwritten: () => yf.c,
+       uO: () => (0, kb.e)(),
+       inbuiltOverwritten: () => vb.j,
+       inbuiltHidden: () => vb.f,
```

#### 232. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2301-L2303` → after: `L2257-L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2257-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2257-L2260) · [Before (L2301-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2301-L2303)

```diff
-       emitReplaced: () => (0, rZ.d)(),
-       confirmMesh: () => (0, rf.b)(),
-       confirmMeshHitStack: () => (0, rf.f)()
+       emitReplaced: () => (0, Zh.e)(),
+       confirmMesh: () => (0, Zb.h)(),
+       decodeReplaced: () => (0, Zb.d)(),
+       confirmMeshHitStack: () => (0, Zb.i)()
```

#### 233. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2305-L2313` → after: `L2262-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2262-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2262-L2270) · [Before (L2305-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2305-L2313)

```diff
-     var If = QZ(42475),
-       Cf = QZ(44631);
-     var Kf = QZ(20),
-       vf = QZ(2645),
-       uf = QZ(2611),
-       qf = QZ(2701),
-       zf = QZ(1509),
-       hf = QZ(1559),
-       of = QZ(42213);
+     var ob = Bh(42410),
+       Wb = Bh(44574);
+     var Tb = Bh(19),
+       Hb = Bh(2647),
+       tb = Bh(2610),
+       fb = Bh(2712),
+       Xb = Bh(1467),
+       Kb = Bh(1514),
+       mb = Bh(42176);
```

#### 234. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2322` → after: `L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2279) · [Before (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2322)

```diff
-           translate: (ZZ, fZ) => (0, zf.A)(nf(), ZZ, fZ),
+           translate: (hh, bh) => (0, Xb.v)(wb(), hh, bh),
```

#### 235. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2324-L2325` → after: `L2281-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2281-L2282) · [Before (L2324-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2324-L2325)

```diff
-             const fZ = (0, uf.o)(ZZ, Kf.e.get("isTouchScreen"));
-             return null !== fZ ? (0, zf.C)(nf(), fZ.translationKey, fZ.params) : (0, uf.l)((0, uf.m)(ZZ))
+             const bh = (0, tb.u)(hh, Tb.d.get("isTouchScreen"));
+             return null !== bh ? (0, Xb.w)(wb(), bh.translationKey, bh.params) : (0, tb.n)((0, tb.r)(hh))
```

#### 236. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2327-L2329` → after: `L2284-L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2284-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2284-L2286) · [Before (L2327-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2327-L2329)

```diff
-           socialBadge: qf.f,
-           hiddenNames: vf.b.shown,
-           loadsFontRest: (0, of.c)(nf())
+           socialBadge: fb.k,
+           hiddenNames: Hb.e.shown,
+           loadsFontRest: (0, mb.c)(wb())
```

#### 237. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2339` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2296) · [Before (L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2339)

```diff
-       let sZ = (0, qf.i)();
+       let Vh = (0, fb.m)();
```

#### 238. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2341` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2298) · [Before (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2341)

```diff
-       const GZ = [(0, hf.h)((() => {
+       const kh = [(0, Kb.i)((() => {
```

#### 239. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2343-L2344` → after: `L2300-L2301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2300-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2300-L2301) · [Before (L2343-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2343-L2344)

```diff
-       })), (0, rZ.p)("customBindingsChanged", fZ), (0, rZ.p)("appManagerUpdated|isTouchScreen", fZ), (0, qf.c)((() => {
-         const ZZ = (0, qf.i)();
+       })), (0, Zh.m)("customBindingsChanged", bh), (0, Zh.m)("appManagerUpdated|isTouchScreen", bh), (0, fb.e)((() => {
+         const hh = (0, fb.m)();
```

#### 240. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2346` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2303) · [Before (L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2346)

```diff
-       })), vf.b.subscribe(fZ)];
+       })), Hb.e.subscribe(bh)];
```

#### 241. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2352-L2355` → after: `L2309-L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2309-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2309-L2312) · [Before (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2352-L2355)

```diff
-     var bf = QZ(1590),
-       Af = QZ(1512),
-       Wf = QZ(44373),
-       Sf = QZ(42537);
+     var Cb = Bh(1559),
+       ib = Bh(1469),
+       Yb = Bh(44282),
+       Qb = Bh(42485);
```

#### 242. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2374-L2375` → after: `L2331-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2331-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2331-L2332) · [Before (L2374-L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2374-L2375)

```diff
-         noContextHelp: "Restart your browser. If that doesn\u2019t help, check that hardware acceleration is on in its settings.",
-         noContextHelpGraphics: "Restart your browser. If that doesn\u2019t help, check that graphics acceleration is on in its settings.",
+         noContextHelp: "Close your browser fully, then open it again. If that doesn\u2019t help, check that hardware acceleration is on in its settings.",
+         noContextHelpGraphics: "Close your browser fully, then open it again. If that doesn\u2019t help, check that graphics acceleration is on in its settings.",
```

#### 243. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2381` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2338) · [Before (L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2381)

```diff
-         graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
+         graphicsLostHelp: "Close your browser fully, then open it again.",
```

#### 244. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2383-L2384` → after: `L2340-L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2340-L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2340-L2341) · [Before (L2383-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2383-L2384)

```diff
-         noContextStillHelp: "Still no 3D graphics. Restart your computer, then check that hardware acceleration is on in your browser\u2019s settings.",
-         noContextStillHelpGraphics: "Still no 3D graphics. Restart your computer, then check that graphics acceleration is on in your browser\u2019s settings.",
+         noContextStillHelp: "Still no 3D graphics. Restart your computer, then check that hardware acceleration is on in your browser\u2019s settings. If you can\u2019t change them, try another browser or device.",
+         noContextStillHelpGraphics: "Still no 3D graphics. Restart your computer, then check that graphics acceleration is on in your browser\u2019s settings. If you can\u2019t change them, try another browser or device.",
```

#### 245. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2389-L2390` → after: `L2346-L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2346-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2346-L2358) · [Before (L2389-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2389-L2390)

```diff
-         graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
-         stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
+         graphicsLostStillHelp: "Still blocked. Close your browser fully and open it again, or restart your device.",
+         graphicsLostHelpReload: "Press your browser\u2019s reload button. If this comes back, close your browser fully, then open it again.",
+         graphicsLostHelpReloadDevice: "Press your browser\u2019s reload button. If this comes back, restart your device.",
+         graphicsLostHelpTryAgain: "Press Try Again. If this comes back, close your browser fully, then open it again.",
+         graphicsLostHelpTryAgainDevice: "Press Try Again. If this comes back, restart your device.",
+         graphicsLostStillHelpReload: "Still blocked. Press your browser\u2019s reload button, or close your browser fully and open it again.",
+         graphicsLostStillHelpReloadChromebook: "Still blocked. Press your browser\u2019s reload button, or restart your device.",
+         graphicsLostStillHelpTryAgain: "Still blocked. Wait 2 minutes, then press Try Again, or close your browser fully and open it again.",
+         graphicsLostStillHelpTryAgainChromebook: "Still blocked. Wait 2 minutes, then press Try Again, or restart your device.",
+         graphicsLostStillHelpReloadIphone: "Still no 3D graphics. Press your browser\u2019s reload button, or restart your device.",
+         graphicsLostStillHelpTryAgainIphone: "Still no 3D graphics. Wait 2 minutes, then press Try Again, or restart your device.",
+         stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again.",
+         keepsTrying: "Or wait: this page keeps trying by itself."
```

#### 246. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2401` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2369) · [Before (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2401)

```diff
-         const [sZ, GZ] = ZZ.split(":"), pZ = null !== (fZ = null === (QZ = Lf[sZ]) || void 0 === QZ ? void 0 : QZ[GZ]) && void 0 !== fZ ? fZ : ZZ;
+         const [Vh, kh] = hh.split(":"), Oh = null !== (bh = null === (Bh = Lb[Vh]) || void 0 === Bh ? void 0 : Bh[kh]) && void 0 !== bh ? bh : hh;
```

#### 247. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2404` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2372) · [Before (L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2404)

```diff
-           return null !== (QZ = aZ[fZ]) && void 0 !== QZ ? QZ : ZZ
+           return null !== (Bh = xh[bh]) && void 0 !== Bh ? Bh : hh
```

#### 248. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2428-L2429` → after: `L2396-L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2396-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2396-L2397) · [Before (L2428-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2428-L2429)

```diff
-       (0, Wf.c)(), Ef++;
-       const QZ = `failureScreen-${Ef}`,
+       (0, Yb.d)(), Sb++;
+       const Bh = `failureScreen-${Sb}`,
```

#### 249. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2431` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2399) · [Before (L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2431)

```diff
-       aZ.className = "GenericPopup", aZ.style.cssText = "position:relative;z-index:100", aZ.setAttribute("role", "alertdialog"), aZ.setAttribute("aria-modal", "true"), aZ.setAttribute("aria-labelledby", `${QZ}-title`), aZ.setAttribute("aria-describedby", `${QZ}-help`);
+       xh.className = "GenericPopup", xh.style.cssText = "position:relative;z-index:100", xh.setAttribute("role", "alertdialog"), xh.setAttribute("aria-modal", "true"), xh.setAttribute("aria-labelledby", `${Bh}-title`), xh.setAttribute("aria-describedby", `${Bh}-help`);
```

#### 250. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2437` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2405) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2437)

```diff
-       yZ.id = `${QZ}-title`, yZ.textContent = Mf(ZZ.title);
+       vh.id = `${Bh}-title`, vh.textContent = db(hh.title);
```

#### 251. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2439` → after: `L2407-L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2407-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2407-L2409) · [Before (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2439)

```diff
-       if (rZ.id = `${QZ}-help`, rZ.textContent = Mf(ZZ.help, ZZ.helpValues), rZ.style.cssText = "margin:0;white-space:pre-line", ZZ.discordLink) {
+       Zh.id = `${Bh}-help`;
+       const Rh = void 0 === hh.note ? "" : `\n${db(hh.note)}`;
+       if (Zh.textContent = db(hh.help, hh.helpValues) + Rh, Zh.style.cssText = "margin:0;white-space:pre-line", hh.discordLink) {
```

#### 252. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2441` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2411) · [Before (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2441)

```diff
-         ZZ.href = Sf.c, ZZ.target = "_blank", ZZ.rel = "noreferrer", ZZ.setAttribute("data-pad-mouse-only", "true"), ZZ.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", ZZ.textContent = Mf("wasmScreens:reportOnDis … [truncated]
+         hh.href = Qb.b, hh.target = "_blank", hh.rel = "noreferrer", hh.setAttribute("data-pad-mouse-only", "true"), hh.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", hh.textContent = db("wasmScreens:reportOnDis … [truncated]
```

#### 253. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2446-L2447` → after: `L2416-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2416-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2416-L2417) · [Before (L2446-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2446-L2447)

```diff
-       gZ || (sZ.style.cssText = Xf.background, GZ.style.cssText += `;${Xf.panel}`, pZ.style.cssText = Xf.content, yZ.style.cssText = Xf.title, rZ.style.cssText += `;${Xf.help}`, NZ.style.cssText = Xf.buttons);
-       const IZ = (0, bf.m)({
+       oh || (Vh.style.cssText = Ib.background, kh.style.cssText += `;${Ib.panel}`, Oh.style.cssText = Ib.content, vh.style.cssText = Ib.title, Zh.style.cssText += `;${Ib.help}`, nh.style.cssText = Ib.buttons);
+       const Wh = (0, Cb.n)({
```

#### 254. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2456` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2426) · [Before (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2456)

```diff
-           rZ.style.setProperty("-webkit-mask-image", ZZ ? df : ""), rZ.style.setProperty("mask-image", ZZ ? df : "")
+           Zh.style.setProperty("-webkit-mask-image", hh ? Jb : ""), Zh.style.setProperty("mask-image", hh ? Jb : "")
```

#### 255. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2473-L2474` → after: `L2443-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2443-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2443-L2444) · [Before (L2473-L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2473-L2474)

```diff
-           const QZ = tf("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${fZ?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, NZ);
-           QZ.type = "button", QZ.setAttribute(fZ ? "data-pad-default-focus" : "data-pad-destructive", "true"), gZ || (QZ.style.cssText = `${Xf.button};${fZ?Xf.confirm:Xf.cancel}`), tf("div", "ButtonClip", QZ), tf("div", "ButtonBody", QZ).textContent = Mf(ZZ), QZ.addEventListener( … [truncated]
+           const Bh = ab("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${bh?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, nh);
+           Bh.type = "button", Bh.setAttribute(bh ? "data-pad-default-focus" : "data-pad-destructive", "true"), oh || (Bh.style.cssText = `${Ib.button};${bh?Ib.confirm:Ib.cancel}`), ab("div", "ButtonClip", Bh), ab("div", "ButtonBody", Bh).textContent = db(hh), Bh.addEventListener( … [truncated]
```

#### 256. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2481-L2487` → after: `L2451-L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2451-L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2451-L2457) · [Before (L2481-L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2481-L2487)

```diff
-     var Pf = QZ(13564),
-       Uf = QZ(475),
-       kf = QZ(164),
-       Vf = QZ(2680),
-       Df = QZ(3416),
-       Yf = QZ(44596),
-       Of = QZ(3420);
+     var gb = Bh(13687),
+       Fb = Bh(423),
+       sb = Bh(128),
+       qb = Bh(2687),
+       zb = Bh(4033),
+       cb = Bh(44525),
+       Db = Bh(4039);
```

#### 257. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2491` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2461) · [Before (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2491)

```diff
-       const ZZ = () => (0, Df.z)();
+       const hh = () => (0, zb.v)();
```

#### 258. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2493-L2495` → after: `L2463-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2463-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2463-L2465) · [Before (L2493-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2493-L2495)

```diff
-         memoryBytes: () => (0, Df.q)().buffer.byteLength,
-         reserveUpFront: fZ => ZZ().lC(fZ),
-         reserveAhead: fZ => ZZ().mC(fZ),
+         memoryBytes: () => (0, zb.m)().buffer.byteLength,
+         reserveUpFront: bh => hh().VT(bh),
+         reserveAhead: bh => hh().xT(bh),
```

#### 259. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2497` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2467) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2497)

```diff
-           ZZ().xC(fZ)
+           hh().kT(bh)
```

#### 260. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2499` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2469) · [Before (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2499)

```diff
-         lowWater: () => Ff[ZZ().RC()] ?? "none",
+         lowWater: () => jb[hh().bT()] ?? "none",
```

#### 261. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2501` → after: `L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2471) · [Before (L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2501)

```diff
-           const fZ = new Uint32Array((0, Df.q)().buffer, ZZ, 17),
+           const bh = new Uint32Array((0, zb.m)().buffer, hh, 17),
```

#### 262. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2522-L2558` → after: `L2492-L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2492-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2492-L2527) · [Before (L2522-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2522-L2558)

```diff
-         }(ZZ().wC()),
-         takeBallast: () => ZZ().jC(),
-         takePressure: () => ZZ().BC()
-       }
-     }
-     var Rf = QZ(8099),
-       mf = QZ(6437);
-     var lf = QZ(44553),
-       xf = QZ(1626),
-       wf = QZ(2464),
-       jf = QZ(6225),
-       Bf = QZ(2671),
-       ZQ = QZ(42790),
-       fQ = QZ(42747),
-       QQ = QZ(42749),
-       aQ = QZ(806);
- ... (21 more removed lines; see GitHub link above)
+         }(hh().OT()),
+         takeBallast: () => hh().vT(),
+         takePressure: () => hh().ZT()
+       }
+     }
+     var Gb = Bh(8124),
+       yb = Bh(6521);
+     var Pb = Bh(44481),
+       rb = Bh(1604),
+       Ub = Bh(2510),
+       Ab = Bh(6271),
+       Mb = Bh(2678),
+       Eb = Bh(42746),
+       ub = Bh(42707),
+       hB = Bh(42716),
+       bB = Bh(6794),
+ ... (20 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2561` → after: `L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2530) · [Before (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2561)

```diff
-     var LQ = QZ(44653);
+     var YB = Bh(44593);
```

#### 264. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2579` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2548) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2579)

```diff
-     var MQ = QZ(7333);
+     var LB = Bh(7378);
```

#### 265. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2592-L2594` → after: `L2561-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2561-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2561-L2564) · [Before (L2592-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2592-L2594)

```diff
-     var dQ = QZ(44660),
-       EQ = QZ(44579),
-       tQ = QZ(42720);
+     var dB = Bh(44597),
+       IB = Bh(44510),
+       JB = Bh(42691),
+       SB = Bh(790);
```

#### 266. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2597-L2598` → after: `L2567-L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2567-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2567-L2568) · [Before (L2597-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2597-L2598)

```diff
-       return "any" === fZ || "cores" === fZ ? fZ : null
-     }("undefined" === typeof window ? "" : window.location.search), PQ = aQ.c.wasm_fill_any_cores_v1, null !== HQ ? "any" === HQ : "any_cores" === PQ);
+       return "any" === bh || "cores" === bh ? bh : null
+     }("undefined" === typeof window ? "" : window.location.search), gB = SB.d.wasm_fill_any_cores_v1, null !== NB ? "any" === NB : "any_cores" === gB);
```

#### 267. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2611` → after: `L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2581) · [Before (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2611)

```diff
-           } = (0, EQ.b)(), pZ = function(ZZ, fZ, QZ) {
+           } = (0, IB.d)(), Oh = function(hh, bh, Bh) {
```

#### 268. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2621` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2591) · [Before (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2621)

```diff
-               result: null !== pZ && void 0 !== pZ ? pZ : "filling"
+               result: null !== Oh && void 0 !== Oh ? Oh : "filling"
```

#### 269. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2623` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2593) · [Before (L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2623)

```diff
-             console.info(`${UQ} wasm cache fill: downloading ${sZ} module(s) for the HTTP cache, ${aZ/1e3} s after playable`);
+             console.info(`${FB} wasm cache fill: downloading ${Vh} module(s) for the HTTP cache, ${xh/1e3} s after playable`);
```

#### 270. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2625` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2595) · [Before (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2625)

```diff
-             return void(0, EQ.e)().then((fZ => {
+             return void(0, IB.f)().then((bh => {
```

#### 271. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2630` → after: `L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2600) · [Before (L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2630)

```diff
-               const sZ = (0, EQ.b)().due,
+               const Vh = (0, IB.d)().due,
```

#### 272. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2640` → after: `L2610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2610) · [Before (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2640)

```diff
-               }), console.info(`${UQ} wasm cache fill ${pZ}: ${QZ} downloaded, ${aZ} failed, ${sZ} still due, ${GZ} ms`)
+               }), console.info(`${FB} wasm cache fill ${Oh}: ${Bh} downloaded, ${xh} failed, ${Vh} still due, ${kh} ms`)
```

#### 273. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2644` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2614) · [Before (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2644)

```diff
-             rZ = `${UQ} wasm cache fill skipped: ${pZ}, ${aZ/1e3} s after playable, ${`${sZ} module(s) due, ${GZ} filled before`}${void 0===yZ?"":"; checking again later"}`;
+             Zh = `${FB} wasm cache fill skipped: ${Oh}, ${xh/1e3} s after playable, ${`${Vh} module(s) due, ${kh} filled before`}${void 0===vh?"":"; checking again later"}`;
```

#### 274. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2650-L2651` → after: `L2620-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2620-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2620-L2621) · [Before (L2650-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2650-L2651)

```diff
-     var OQ = QZ(42371),
-       FQ = QZ(1149);
+     var DB = Bh(42313),
+       jB = Bh(1093);
```

#### 275. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2657-L2658` → after: `L2627-L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2627-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2627-L2628) · [Before (L2657-L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2657-L2658)

```diff
-     var RQ = QZ(8367),
-       mQ = QZ(44667);
+     var GB = Bh(8378),
+       yB = Bh(44604);
```

#### 276. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2664` → after: `L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2634) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2664)

```diff
-         (0, oQ.M)()
+         (0, fB.E)()
```

#### 277. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2667` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2637) · [Before (L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2667)

```diff
-         return (0, oQ.X)()
+         return (0, fB.Q)()
```

#### 278. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2672` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2642) · [Before (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2672)

```diff
-           value: String((0, oQ.A)())
+           value: String((0, fB.s)())
```

#### 279. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2679` → after: `L2649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2649) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2679)

```diff
-         (0, mQ.j)(ZZ)
+         (0, yB.l)(hh)
```

#### 280. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2691-L2692` → after: `L2661-L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2661-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2661-L2662) · [Before (L2691-L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2691-L2692)

```diff
-           if (null !== (0, KZ.e)().websocketUrl) try {
-             (0, RQ.N)().leaveGame(ZZ)
+           if (null !== (0, Th.c)().websocketUrl) try {
+             (0, GB.B)().leaveGame(hh)
```

#### 281. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2694` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2664) · [Before (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2694)

```diff
-             (0, KZ.s)({
+             (0, Th.p)({
```

#### 282. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2709` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2679) · [Before (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2709)

```diff
-         return (0, RQ.p)(ZZ)
+         return (0, GB.o)(hh)
```

#### 283. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2715` → after: `L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2685) · [Before (L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2715)

```diff
-         return (0, RQ.x)(ZZ)
+         return (0, GB.r)(hh)
```

#### 284. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2721-L2723` → after: `L2691-L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2691-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2691-L2693) · [Before (L2721-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2721-L2723)

```diff
-     var jQ = QZ(42544),
-       BQ = QZ(1762),
-       Za = QZ(44672);
+     var AB = Bh(42500),
+       MB = Bh(1757),
+       EB = Bh(44612);
```

#### 285. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2771` → after: `L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2741) · [Before (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2771)

```diff
-       return aa((await QZ.e(9).then((() => QZ(40079)))).averageColors)
+       return bx((await Bh.e(9).then((() => Bh(40021)))).averageColors)
```

#### 286. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2773-L2783` → after: `L2743-L2753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2743-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2743-L2753) · [Before (L2773-L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2773-L2783)

```diff
-     var pa = QZ(8383),
-       ya = QZ(8385),
-       ra = QZ(42407),
-       Na = QZ(6670),
-       ga = QZ(42540),
-       Ia = QZ(42356),
-       Ca = QZ(467),
-       Ka = QZ(10389),
-       va = QZ(461),
-       ua = QZ(167),
-       qa = QZ(42270);
+     var Vx = Bh(8389),
+       kx = Bh(8393),
+       Ox = Bh(42340),
+       vx = Bh(6754),
+       Zx = Bh(42494),
+       Rx = Bh(42298),
+       nx = Bh(410),
+       ox = Bh(10426),
+       Wx = Bh(402),
+       Tx = Bh(133),
+       Hx = Bh(42221);
```

#### 287. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2787-L2790` → after: `L2757-L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2757-L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2757-L2760) · [Before (L2787-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2787-L2790)

```diff
-       mobTypes: Ca.i,
-       vehicleTypes: Ka.b,
-       mobAiStates: Ca.h,
-       playerPoses: va.m
+       mobTypes: nx.h,
+       vehicleTypes: ox.e,
+       mobAiStates: nx.g,
+       playerPoses: Wx.n
```

#### 288. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2792-L2794` → after: `L2762-L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2762-L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2762-L2765) · [Before (L2792-L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2792-L2794)

```diff
-     var na = QZ(42254),
-       Ja = QZ(42276),
-       ca = QZ(42302);
+     var Kx = Bh(42209),
+       mx = Bh(42467),
+       wx = Bh(42224),
+       lx = Bh(42248);
```

#### 289. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2807` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2778) · [Before (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2807)

```diff
-         lossCause: void 0 === fZ ? "none" : (0, cQ.o)(!1, fZ.message, "destroyed" === fZ.reason),
+         lossCause: void 0 === bh ? "none" : (0, mB.q)(!1, bh.message, "destroyed" === bh.reason),
```

#### 290. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2816-L2818` → after: `L2787-L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2787-L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2787-L2789) · [Before (L2816-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2816-L2818)

```diff
-     var Wa = QZ(6416),
-       Sa = QZ(42048),
-       La = QZ(42489);
+     var Yx = Bh(6490),
+       Qx = Bh(41996),
+       Lx = Bh(42433);
```

#### 291. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2837` → after: `L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2808) · [Before (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2837)

```diff
-       return null !== (fZ = ea[Ea(ZZ) - 1]) && void 0 !== fZ ? fZ : 0
+       return null !== (bh = px[Sx(hh) - 1]) && void 0 !== bh ? bh : 0
```

#### 292. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2841` → after: `L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2812) · [Before (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2841)

```diff
-       return Math.round(ZZ / Sa.f)
+       return Math.round(hh / Qx.c)
```

#### 293. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2843-L2850` → after: `L2814-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2814-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2814-L2822) · [Before (L2843-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2843-L2850)

```diff
-     var Pa = QZ(42398),
-       Ua = QZ(44679),
-       ka = QZ(1267),
-       Va = QZ(11030),
-       Da = QZ(44684),
-       Ya = QZ(44693),
-       Oa = QZ(3475),
-       Fa = QZ(1608);
+     var Fx = Bh(42337),
+       sx = Bh(44616),
+       qx = Bh(1238),
+       zx = Bh(11067),
+       cx = Bh(845),
+       Dx = Bh(44623),
+       jx = Bh(44625),
+       ex = Bh(4088),
+       Gx = Bh(1578);
```

#### 294. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2858` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2830) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2858)

```diff
-         }, this.controller = new Oa.e((fZ => ZZ.reconnect(fZ)), {
+         }, this.controller = new ex.f(((bh, Bh) => hh.reconnect(bh, Bh)), {
```

#### 295. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2898` → after: `L2870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2870) · [Before (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2898)

```diff
-         const fZ = (0, Oa.B)(ZZ);
+         const bh = (0, ex.G)(hh);
```

#### 296. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2901` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2873) · [Before (L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2901)

```diff
-         QZ && !this.frozen ? (0, Fa.u)(Ta, {
+         Bh && !this.frozen ? (0, Gx.C)(yx, {
```

#### 297. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2903` → after: `L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2875) · [Before (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2903)

```diff
-         }) : !QZ && this.frozen && (0, Fa.r)(Ta), this.frozen = QZ, this.setListening("connected" !== ZZ), rZ.l.jI(Oa.v, QZ ? "frozen" : ZZ)
+         }) : !Bh && this.frozen && (0, Gx.y)(yx), this.frozen = Bh, this.setListening("connected" !== hh), Zh.i.OW(ex.C, Bh ? "frozen" : hh)
```

#### 298. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2909-L2913` → after: `L2881-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2881-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2881-L2886) · [Before (L2909-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2909-L2913)

```diff
-     var ma = QZ(8169),
-       la = QZ(4543);
-     const xa = la.B.KeysDisabled | la.B.LookFrozen | la.B.ClicksSuppressed,
-       wa = Oa.i;
-     var ja = (0, Ya.c)("resumingConn");
+     var rx = Bh(8185),
+       Ux = Bh(4835);
+     const Ax = Ux.z.KeysDisabled | Ux.z.LookFrozen | Ux.z.ClicksSuppressed,
+       Mx = ex.i,
+       Ex = 2 * ex.i;
+     var ux = (0, jx.e)("resumingConn");
```

#### 299. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2921` → after: `L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2894) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2921)

```diff
-           reconnect: ZZ => this.reconnect(ZZ),
+           reconnect: (hh, bh) => this.reconnect(hh, bh),
```

#### 300. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2930` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2903) · [Before (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2930)

```diff
-             ZZ.kU(fZ), (0, ma.e)(xa, fZ ? xa : 0, "reconnectFreeze")
+             hh.dN(bh), (0, rx.e)(Ax, bh ? Ax : 0, "reconnectFreeze")
```

#### 301. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2941` → after: `L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2914) · [Before (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2941)

```diff
-         return (0, Da.b)(this, ja)[ja]
+         return (0, Dx.e)(this, ux)[ux]
```

#### 302. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2956` → after: `L2929-L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2929-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2929-L2932) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2956)

```diff
-         0 !== ZZ && (ZZ === (0, Da.b)(this, ja)[ja] ? ((0, Da.b)(this, ja)[ja] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ZZ))
+         0 !== hh && (hh === (0, Dx.e)(this, ux)[ux] ? ((0, Dx.e)(this, ux)[ux] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = hh))
+       }
+       land() {
+         this.session.onResumed(), this.shell.onLanded()
```

#### 303. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2959` → after: `L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2935) · [Before (L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2959)

```diff
-         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Da.b)(this, ja)[ja] = 0, this.session.onConnectionLost(ZZ)
+         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Dx.e)(this, ux)[ux] = 0, this.session.onConnectionLost(hh)
```

#### 304. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2965` → after: `L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2941) · [Before (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2965)

```diff
-         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Da.b)(this, ja)[ja] = 0, this.session.end()
+         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Dx.e)(this, ux)[ux] = 0, this.session.end()
```

#### 305. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2967` → after: `L2943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2943) · [Before (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2967)

```diff
-       reconnect(ZZ) {
+       reconnect(hh, bh) {
```

#### 306. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2969` → after: `L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2945) · [Before (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2969)

```diff
-         if (null !== fZ && this.awaitingJoinRoom(fZ)) return fZ.result;
+         if (null !== Bh && this.awaitingJoinRoom(Bh, Bh.socket.joinDeadlineMs)) return Bh.result;
```

#### 307. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2974` → after: `L2950-L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2950-L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2950-L2951) · [Before (L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2974)

```diff
-             attachedAt: null
+             attachedAt: null,
+             joinDeadlineMs: Mx
```

#### 308. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2976-L2978` → after: `L2953-L2955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2953-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2953-L2955) · [Before (L2976-L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2976-L2978)

```diff
-           GZ = this.shell.reconnect(ZZ, QZ.signal, (() => {
-             sZ.attachedAt = this.now()
-           })).then((ZZ => {
+           Oh = this.shell.reconnect(hh, xh.signal, (hh => {
+             kh.attachedAt = this.now(), kh.joinDeadlineMs = hh ? Ex : Mx
+           }), bh).then((hh => {
```

#### 309. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2999-L3000` → after: `L2976-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2976-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2976-L2981) · [Before (L2999-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L2999-L3000)

```diff
-       awaitingJoinRoom(ZZ) {
-         const fZ = ZZ.socket.attachedAt;
+       awaitingJoinRoom(hh, bh) {
+         let {
+           socket: {
+             attachedAt: Bh
+           }
+         } = hh;
```

#### 310. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3005-L3006` → after: `L2986-L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2986-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2986-L2987) · [Before (L3005-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3005-L3006)

```diff
-           QZ = null !== fZ && this.awaitingJoinRoom(fZ);
-         this.abortAttempt(new Qf.m), QZ || this.shell.releaseSeat(ZZ)
+           Bh = null !== bh && this.awaitingJoinRoom(bh, Mx);
+         this.abortAttempt(new Bb.u), Bh || this.shell.releaseSeat(hh)
```

#### 311. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3012-L3013` → after: `L2993-L2994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2993-L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L2993-L2994) · [Before (L3012-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3012-L3013)

```diff
-           if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !fZ) return void this.session.onResumed();
-           (0, Da.b)(this, ja)[ja] = ZZ.conn, this.session.onResuming()
+           if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !bh) return void this.land();
+           (0, Dx.e)(this, ux)[ux] = hh.conn, this.session.onResuming()
```

#### 312. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3020` → after: `L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3001) · [Before (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3020)

```diff
-         this.onSilent = ZZ, this.now = fZ, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
+         this.onSilent = hh, this.now = bh, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => … [truncated]
```

#### 313. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3023-L3026` → after: `L3004-L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3004-L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3004-L3007) · [Before (L3023-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3023-L3026)

```diff
-             QZ = fZ - this.lastCheckAt <= 2e3;
-           this.lastCheckAt = fZ;
-           const aZ = "visible" === document.visibilityState;
-           !aZ || QZ && this.wasVisible || (this.resumedAt = fZ), this.wasVisible = aZ, aZ && null !== (ZZ = TQ.serverSilenceExcused) && void 0 !== ZZ && ZZ.call(TQ) ? this.lastHeardAt = fZ : aZ && fZ - this.lastHeardAt > 12e3 && fZ - this.resumedAt > 2e3 && this.onSilent()
+             Bh = bh - this.lastCheckAt <= 2e3,
+             xh = "visible" === document.visibilityState,
+             Vh = bh - Math.max(this.lastCheckAt, this.lastHeardAt);
+           this.ranMs += Math.min(Vh, 2e3), this.missed ||= !xh || !this.wasVisible || Vh > 5e3, this.lastCheckAt = bh, !xh || Bh && this.wasVisible || (this.resumedAt = bh), this.wasVisible = xh, xh && null !== (hh = eB.serverSilenceExcused) && void 0 !== hh && hh.call(eB) ? this … [truncated]
```

#### 314. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3030` → after: `L3011-L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3011-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3011-L3018) · [Before (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3030)

```diff
-         this.lastHeardAt = this.now()
+         const hh = this.now();
+         (null === this.heardSince || hh - this.lastHeardAt > 5e3) && (this.heardSince = hh), this.lastHeardAt = hh, this.ranMs = 0, this.missed = !1
+       }
+       get heardForMs() {
+         return null === this.heardSince ? 0 : this.lastHeardAt - this.heardSince
+       }
+       sawSilence() {
+         return !this.missed && this.ranMs >= 8e3
```

#### 315. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3036-L3043` → after: `L3024-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3024-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3024-L3031) · [Before (L3036-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3036-L3043)

```diff
-     var fs = QZ(44697);
-     var Qs = QZ(42326),
-       as = QZ(42321),
-       ss = QZ(3085),
-       Gs = QZ(2586),
-       ps = QZ(7143),
-       ys = QZ(42360),
-       rs = QZ(8618);
+     var BV = Bh(44633);
+     var xV = Bh(42270),
+       VV = Bh(42262),
+       kV = Bh(3065),
+       OV = Bh(2598),
+       vV = Bh(7205),
+       ZV = Bh(42302),
+       RV = Bh(8630);
```

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3050` → after: `L3038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3038) · [Before (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3050)

```diff
-       if (null !== QZ && "" !== QZ) return `game:${QZ}`;
+       if (null !== Bh && "" !== Bh) return `game:${Bh}`;
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3056` → after: `L3044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3044) · [Before (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3056)

```diff
-       if (aZ !== ss.r.CUSTOM) return `${aZ}@${sZ}`;
+       if (xh !== kV.n.CUSTOM) return `${xh}@${Vh}`;
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3059-L3076` → after: `L3047-L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3047-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3047-L3064) · [Before (L3059-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3059-L3076)

```diff
-         for (const [ZZ, fZ] of Object.entries(null !== pZ && void 0 !== pZ ? pZ : {})) GZ.push(`${ZZ}:${fZ.length}`);
-       return `${aZ}:${(0,Gs.o)(GZ.join())}`
-     }
-     var gs = QZ(7392),
-       Is = QZ(6689),
-       Cs = QZ(44703),
-       Ks = QZ(1224),
-       vs = QZ(6695),
-       us = QZ(116),
-       qs = QZ(6388),
-       zs = QZ(977),
-       hs = QZ(6341),
-       os = QZ(6380),
-       ns = QZ(6356),
-       cs = QZ(42725),
-       bs = QZ(7436),
- ... (2 more removed lines; see GitHub link above)
+         for (const [hh, bh] of Object.entries(null !== Oh && void 0 !== Oh ? Oh : {})) kh.push(`${hh}:${bh.length}`);
+       return `${xh}:${(0,OV.l)(kh.join())}`
+     }
+     var oV = Bh(7446),
+       WV = Bh(6768),
+       TV = Bh(44639),
+       HV = Bh(1181),
+       tV = Bh(6777),
+       fV = Bh(87),
+       XV = Bh(6463),
+       KV = Bh(944),
+       mV = Bh(6393),
+       wV = Bh(6452),
+       lV = Bh(6416),
+       CV = Bh(42699),
+       iV = Bh(7478),
+ ... (2 more added lines; see GitHub link above)
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3078-L3083` → after: `L3066-L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3066-L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3066-L3071) · [Before (L3078-L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3078-L3083)

```diff
-         [pa.x.LabLow]: Ws,
-         [pa.x.Default]: Ws,
-         [pa.x.High]: Ws,
-         [pa.x.LowPack]: pa.i.LowPack,
-         [pa.x.Phone]: pa.i.Phone,
-         [pa.x.PhoneLowPack]: pa.i.PhoneLowPack
+         [Vx.u.LabLow]: QV,
+         [Vx.u.Default]: QV,
+         [Vx.u.High]: QV,
+         [Vx.u.LowPack]: Vx.g.LowPack,
+         [Vx.u.Phone]: Vx.g.Phone,
+         [Vx.u.PhoneLowPack]: Vx.g.PhoneLowPack
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3097` → after: `L3085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3085) · [Before (L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3097)

```diff
-       if (!(null !== QZ && void 0 !== QZ ? QZ : fZ && !aZ)) return 0;
+       if (!(null !== Bh && void 0 !== Bh ? Bh : bh && !xh)) return 0;
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3099` → after: `L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3087) · [Before (L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3099)

```diff
-           return ZZ ? "low" === fZ ? pa.x.PhoneLowPack : pa.x.Phone : "low" === fZ ? pa.x.LowPack : "high" === fZ || "ultra" === fZ ? pa.x.High : pa.x.Default
+           return hh ? "low" === bh ? Vx.u.PhoneLowPack : Vx.u.Phone : "low" === bh ? Vx.u.LowPack : "high" === bh || "ultra" === bh ? Vx.u.High : Vx.u.Default
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3104` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3092) · [Before (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3104)

```diff
-         NZ = pa.x.LabLow, gZ = Ws
+         Rh = Vx.u.LabLow, nh = QV
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3106-L3107` → after: `L3094-L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3094-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3094-L3095) · [Before (L3106-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3106-L3107)

```diff
-       const IZ = (pZ ? pa.e : 0) | (rZ ? pa.d : 0);
-       return (gZ | NZ << pa.m | IZ) >>> 0
+       const oh = (Oh ? Vx.f : 0) | (Zh ? Vx.c : 0);
+       return (nh | Rh << Vx.i | oh) >>> 0
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3110-L3113` → after: `L3098-L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3098-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3098-L3101) · [Before (L3110-L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3110-L3113)

```diff
-       low: pa.x.LabLow,
-       default: pa.x.Default,
-       high: pa.x.High,
-       phone: pa.x.Phone
+       low: Vx.u.LabLow,
+       default: Vx.u.Default,
+       high: Vx.u.High,
+       phone: Vx.u.Phone
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3115-L3129` → after: `L3103-L3116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3103-L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3103-L3116) · [Before (L3115-L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3115-L3129)

```diff
-     var Ms = QZ(39738),
-       Xs = QZ(7156),
-       ds = QZ(42437),
-       Es = QZ(42431),
-       ts = QZ(42443);
-     const Hs = ya.rb.ChunkRequested | ya.rb.ChunkStored | ya.rb.MeshLanded | ya.rb.PlayerChunk | ya.rb.WorldgenQueued | ya.rb.WorldgenGenerated | ya.rb.PlaceWaitOut | ya.rb.PlacedLateNear | ya.rb.PlacedLateFar;
-     var Ps = QZ(6857),
-       Us = QZ(43238),
-       ks = QZ(4548),
-       Vs = QZ(2126),
-       Ds = QZ(2237),
-       Ys = QZ(1866),
-       Os = QZ(5822),
-       Fs = QZ(774),
-       Ts = QZ(859);
+     var IV = Bh(39667),
+       JV = Bh(7220),
+       SV = Bh(42381),
+       aV = Bh(42379),
+       NV = Bh(42383);
+     const gV = kx.jb.ChunkRequested | kx.jb.ChunkStored | kx.jb.MeshLanded | kx.jb.PlayerChunk | kx.jb.WorldgenQueued | kx.jb.WorldgenGenerated | kx.jb.PlaceWaitOut | kx.jb.PlacedLateNear | kx.jb.PlacedLateFar;
+     var FV = Bh(6935),
+       sV = Bh(43135),
+       qV = Bh(4843),
+       zV = Bh(2129),
+       cV = Bh(2226),
+       DV = Bh(1876),
+       jV = Bh(5993),
+       eV = Bh(757);
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3151` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3138) · [Before (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3151)

```diff
-     var aG = QZ(7364);
+     var hk = Bh(7411);
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3154` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3141) · [Before (L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3154)

```diff
-       const fZ = ZZ instanceof Element && ZZ !== document.body && ZZ !== document.documentElement && !(0, Ds.m)(ZZ) && !ZZ.closest("#root");
+       const bh = hh instanceof Element && hh !== document.body && hh !== document.documentElement && !(0, cV.n)(hh) && !hh.closest("#root");
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3156` → after: `L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3143) · [Before (L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3156)

```diff
-         editable: (0, aG.g)(ZZ),
+         editable: (0, hk.i)(hh),
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3160-L3161` → after: `L3147-L3148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3147-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3147-L3148) · [Before (L3160-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3160-L3161)

```diff
-     var GG = QZ(1241),
-       pG = QZ(6456);
+     var Bk = Bh(1197),
+       xk = Bh(6550);
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3164` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3151) · [Before (L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3164)

```diff
-       return ZZ instanceof HTMLIFrameElement && null !== ZZ.closest(`[${pG.g}]`)
+       return hh instanceof HTMLIFrameElement && null !== hh.closest(`[${xk.g}]`)
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3166-L3169` → after: `L3153-L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3153-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3153-L3156) · [Before (L3166-L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3166-L3169)

```diff
-     var rG = QZ(4556),
-       NG = QZ(8393),
-       gG = QZ(6863);
-     const IG = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
+     var kk = Bh(4848),
+       Ok = Bh(8408),
+       vk = Bh(6939);
+     const Zk = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3173` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3160) · [Before (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3173)

```diff
-           (0, oQ.z)() && "mouse" === ZZ.pointerType && ("pointercancel" === ZZ.type ? this.end(!1) : "pointerup" !== ZZ.type && 0 !== ZZ.buttons || this.end(!0))
+           (0, fB.r)() && "mouse" === hh.pointerType && ("pointercancel" === hh.type ? this.end(!1) : "pointerup" !== hh.type && 0 !== hh.buttons || this.end(!0))
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3181` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3168) · [Before (L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3181)

```diff
-         return fZ && (0, oQ.U)(!0), fZ
+         return bh && (0, fB.K)(!0), bh
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3184` → after: `L3171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3171) · [Before (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3184)

```diff
-         this.releaseAsk.cancel(), (0, oQ.z)() && ((0, oQ.U)(!1), ZZ && this.releaseAsk.start())
+         this.releaseAsk.cancel(), (0, fB.r)() && ((0, fB.K)(!1), hh && this.releaseAsk.start())
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3188-L3189` → after: `L3175-L3177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3175-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3175-L3177) · [Before (L3188-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3188-L3189)

```diff
-       vG = QZ(44716),
-       uG = QZ(7606);
+       Wk = Bh(44654),
+       Tk = Bh(6422),
+       Hk = Bh(7644);
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3206` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3194) · [Before (L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3206)

```diff
-         const GZ = sZ > uG.b,
+         const kh = Vh > Hk.c,
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3235` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3223) · [Before (L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3235)

```diff
-       return null !== (fZ = QZ[QZ.length >> 1]) && void 0 !== fZ ? fZ : Number.NaN
+       return null !== (bh = Bh[Bh.length >> 1]) && void 0 !== bh ? bh : Number.NaN
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3237` → after: `L3225-L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3225-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3225-L3251) · [Before (L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3237)

```diff
-     const oG = 1e3,
+     let Kk = null,
+       mk = !1;
+ 
+     function wk() {
+       mk = !1
+     }
+ 
+     function lk(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       mk && (0, Tk.d)(hh, bh)
+     }
+ 
+     function Ck(hh) {
+       lk("mfn_touch_page"), hh.target === Kk && lk("mfn_touch_canvas")
+     }
+     const ik = {
+ ... (11 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3253` → after: `L3267-L3270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3267-L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3267-L3270) · [Before (L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3253)

```diff
-       if ("mid_frames" !== fZ) return ZZ;
+       if (null === bh) return {
+         surface: hh,
+         mid: null
+       };
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3257-L3259` → after: `L3274-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3274-L3275) · [Before (L3257-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3257-L3259)

```diff
-       } = (0, ns.k)();
-       if (!sZ.has("transfer")) return console.info(`[mid frames] parts ${[...sZ].join(",")||"none"}: no transfer`), ZZ;
-       GZ && console.info(`[mid frames] parts ${[...sZ].join(",")}`);
+       } = (0, lV.i)();
+       "mid_frames" === bh && kh && console.info(`[mid frames] parts ${[...Vh].join(",")||"none"}${Vh.has("transfer")?"":": no transfer"}`);
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3265-L3266` → after: `L3281-L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3281-L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3281-L3300) · [Before (L3265-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3265-L3266)

```diff
-       }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
-       return null !== pZ ? (console.info(`[mid frames] none this session: ${pZ}`), ZZ) : ZZ.transferControlToOffscreen()
+       }() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
+       return null !== Oh ? (console.info(`[mid frames] none this session: ${Oh}`), {
+         surface: hh,
+         mid: {
+           arm: bh,
+           outcome: Oh
+         }
+       }) : "control" !== bh && Vh.has("transfer") ? {
+         surface: hh.transferControlToOffscreen(),
+         mid: {
+           arm: bh,
+           outcome: "mfc_handed_over"
+         }
+       } : {
+         surface: hh,
+         mid: {
+ ... (4 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3302` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3336) · [Before (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3302)

```diff
-         this.arm = ZZ, this.offscreen = fZ, this.host = QZ, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new WG, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
+         this.host = Bh, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Jk, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, nk.m)("midframes") ? {
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3305` → after: `L3339-L3344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3339-L3344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3339-L3344) · [Before (L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3305)

```diff
-         } : null, this.lagRaf = new SG(null === (aZ = this.lagSamples) || void 0 === aZ ? void 0 : aZ.raf), this.lagMid = new SG(null === (sZ = this.lagSamples) || void 0 === sZ ? void 0 : sZ.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new zG, t … [truncated]
+         } : null, this.lagRaf = new Sk(null === (xh = this.lagSamples) || void 0 === xh ? void 0 : xh.raf), this.lagMid = new Sk(null === (Vh = this.lagSamples) || void 0 === Vh ? void 0 : Vh.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new fk, t … [truncated]
+           Kk = hh, window.addEventListener("touchstart", Ck, {
+             capture: !0,
+             passive: !0
+           }), document.addEventListener("visibilitychange", wk)
+         }(bh);
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3309` → after: `L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3348) · [Before (L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3309)

```diff
-         } = (0, ns.k)();
+         } = (0, lV.i)();
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3325` → after: `L3364-L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3364-L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3364-L3365) · [Before (L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3325)

```diff
-             }
+             },
+             page: (0, Tk.i)()
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3348` → after: `L3388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3388) · [Before (L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3348)

```diff
-         null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ZZ - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ZZ
+         null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (hh - this.lastRafMs <= 5e3 && lk("mfn_play_ms", hh - this.lastRafMs), this.intervals.push(hh - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs … [truncated]
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3351-L3355` → after: `L3391-L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3391-L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3391-L3397) · [Before (L3351-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3351-L3355)

```diff
-         const aZ = performance.now();
-         "drawn" === fZ && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, aZ, !0));
-         const sZ = this.host.inGame(),
-           GZ = this.fallBackWatch.frame(ZZ, fZ, sZ && !document.hidden);
-         if (null !== GZ && this.fallBack(GZ), this.hold.set(this.holds(sZ, aZ)), aZ - this.since >= 6e4 && this.report(aZ), !this.drawsMids) return;
+         const xh = performance.now(),
+           Vh = this.host.inGame();
+         ! function(hh) {
+           mk = hh && null !== Kk
+         }(Vh && !document.hidden), "drawn" === bh && (this.rafDrawn++, lk("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, xh, !0));
+         const kh = this.fallBackWatch.frame(hh, bh, Vh && !document.hidden);
+         if (null !== kh && this.fallBack(kh), this.hold.set(this.holds(Vh, xh)), xh - this.since >= 6e4 && this.report(xh), !this.drawsMids) return void(this.offscreen && this.fellBack && lk("mfn_skip_fell_back"));
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3373` → after: `L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3415) · [Before (L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3373)

```diff
-             }), (0, uZ.J)({
+             }), (0, th.W)({
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3380` → after: `L3422-L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3422-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3422-L3424) · [Before (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3380)

```diff
-         this.clearTimer(), this.hold.set(!1), cG = !1, this.report(performance.now())
+         this.clearTimer(), this.hold.set(!1), pk = !1, Kk = null, mk = !1, window.removeEventListener("touchstart", Ck, {
+           capture: !0
+         }), document.removeEventListener("visibilitychange", wk), this.report(performance.now())
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3392-L3393` → after: `L3436-L3437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3436-L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3436-L3437) · [Before (L3392-L3393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3392-L3393)

```diff
-           case pa.jc.Drawn:
-             this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
+           case Vx.bc.Drawn:
+             this.midDrawn++, lk("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3395-L3396` → after: `L3439-L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3439-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3439-L3440) · [Before (L3395-L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3395-L3396)

```diff
-           case pa.jc.Paced:
-             this.midPaced++, this.count("midPaced");
+           case Vx.bc.Paced:
+             this.midPaced++, lk("mfn_skip_gpu_paced"), this.count("midPaced");
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3398` → after: `L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3442) · [Before (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3398)

```diff
-           case pa.jc.NotDrawn:
+           case Vx.bc.NotDrawn:
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3401` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3445) · [Before (L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3401)

```diff
-           case pa.jc.Refused:
+           case Vx.bc.Refused:
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3410` → after: `L3454-L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3454-L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3454-L3456) · [Before (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3410)

```diff
-         this.skips.set(ZZ, (null !== (fZ = this.skips.get(ZZ)) && void 0 !== fZ ? fZ : 0) + 1), null !== this.lagSamples && this.count(`skip_${ZZ}`)
+         this.skips.set(hh, (null !== (bh = this.skips.get(hh)) && void 0 !== bh ? bh : 0) + 1);
+         const Bh = ik[hh];
+         null !== Bh && lk(Bh), null !== this.lagSamples && this.count(`skip_${hh}`)
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3416` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3462) · [Before (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3416)

```diff
-         for (let QZ = 0; QZ < 32; QZ++) fZ & 1 << QZ && this.count(`refused_bit_${QZ}`)
+         for (let Bh = 0; Bh < 32; Bh++) bh & 1 << Bh && this.count(`refused_bit_${Bh}`)
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3420` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3466) · [Before (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3420)

```diff
-         null !== this.lagSamples && null !== JG && (JG[ZZ] = (null !== (fZ = JG[ZZ]) && void 0 !== fZ ? fZ : 0) + 1)
+         null !== this.lagSamples && null !== Lk && (Lk[hh] = (null !== (bh = Lk[hh]) && void 0 !== bh ? bh : 0) + 1)
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3444` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3490) · [Before (L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3444)

```diff
-         for (const [pZ, yZ] of this.skips) GZ[`skip_${pZ}`] = yZ;
+         for (const [Oh, vh] of this.skips) kh[`skip_${Oh}`] = vh;
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3453` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3499) · [Before (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3453)

```diff
-           return 0 === fZ.length ? null : null !== (QZ = fZ[Math.min(fZ.length - 1, Math.ceil(ZZ * fZ.length) - 1)]) && void 0 !== QZ ? QZ : null
+           return 0 === bh.length ? null : null !== (Bh = bh[Math.min(bh.length - 1, Math.ceil(hh * bh.length) - 1)]) && void 0 !== Bh ? Bh : null
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3462` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3508) · [Before (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3462)

```diff
-     const MG = new Set([pa.Ub.KeyDown, pa.Ub.MouseMove, pa.Ub.MouseDown, pa.Ub.Wheel, pa.Ub.TouchStart, pa.Ub.TouchMove]);
+     const gk = new Set([Vx.Kb.KeyDown, Vx.Kb.MouseMove, Vx.Kb.MouseDown, Vx.Kb.Wheel, Vx.Kb.TouchStart, Vx.Kb.TouchMove]);
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3465` → after: `L3511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3511) · [Before (L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3465)

```diff
-       return (ZZ.shiftKey ? pa.nc.Shift : 0) | (ZZ.ctrlKey ? pa.nc.Ctrl : 0) | (ZZ.altKey ? pa.nc.Alt : 0) | (ZZ.metaKey ? pa.nc.Meta : 0) | ("repeat" in ZZ && ZZ.repeat ? pa.nc.Repeat : 0) | (ZZ.isTrusted ? 0 : pa.nc.Untrusted | function(ZZ) {
+       return (hh.shiftKey ? Vx.ec.Shift : 0) | (hh.ctrlKey ? Vx.ec.Ctrl : 0) | (hh.altKey ? Vx.ec.Alt : 0) | (hh.metaKey ? Vx.ec.Meta : 0) | ("repeat" in hh && hh.repeat ? Vx.ec.Repeat : 0) | (hh.isTrusted ? 0 : Vx.ec.Untrusted | function(hh) {
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3471` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3517) · [Before (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3471)

```diff
-           return (fZ ? pa.nc.UntrustedEditable : 0) | (QZ ? pa.nc.UntrustedOutsideView : 0)
+           return (bh ? Vx.ec.UntrustedEditable : 0) | (Bh ? Vx.ec.UntrustedOutsideView : 0)
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3479` → after: `L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3525) · [Before (L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3479)

```diff
-       return "touchOnly" !== (0, Fs.c)() && "function" === typeof ZZ.requestPointerLock && !(0, Ys.h)(navigator.userAgent)
+       return "touchOnly" !== (0, eV.b)() && "function" === typeof hh.requestPointerLock && !(0, DV.g)(navigator.userAgent)
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3483` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3529) · [Before (L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3483)

```diff
-       return 0 === ZZ.button ? ZZ.altKey ? NG.l["Alt+Left Click"] : NG.l.Mouse1 : 1 === ZZ.button ? NG.l.Mouse2 : NG.l.Mouse3
+       return 0 === hh.button ? hh.altKey ? Ok.k["Alt+Left Click"] : Ok.k.Mouse1 : 1 === hh.button ? Ok.k.Mouse2 : Ok.k.Mouse3
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3526` → after: `L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3572) · [Before (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3526)

```diff
-           for (const yZ of pG.c) window.addEventListener(yZ, pZ, fZ);
+           for (const vh of xk.e) window.addEventListener(vh, Oh, bh);
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3531` → after: `L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3577) · [Before (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3531)

```diff
-               fZ = (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isActive) && performance.now() - aZ > pG.i;
+               bh = (null === hh || void 0 === hh ? void 0 : hh.isActive) && performance.now() - xh > xk.h;
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3546` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3592) · [Before (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3546)

```diff
-             (0, Ds.o)(ZZ) || QZ(ZZ)
+             (0, cV.r)(hh) || Bh(hh)
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3553-L3554` → after: `L3599-L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3599-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3599-L3600) · [Before (L3553-L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3553-L3554)

```diff
-           sZ.push((0, GG.c)(ZZ, (ZZ => {
-             (0, Ds.o)(ZZ) || fZ(ZZ)
+           Vh.push((0, Bk.d)(hh, (hh => {
+             (0, cV.r)(hh) || bh(hh)
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3561` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3607) · [Before (L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3561)

```diff
-         rZ = (ZZ, QZ, aZ, sZ, GZ) => (!(0, rG.e)() || !MG.has(ZZ)) && (fZ(ZZ, QZ, aZ, sZ, GZ), !0),
+         Zh = (hh, Bh, xh, Vh, kh) => (!(0, kk.d)() || !gk.has(hh)) && (bh(hh, Bh, xh, Vh, kh), !0),
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3565` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3611) · [Before (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3565)

```diff
-           ZZ.ctrlKey && QZ.ctrlCombosAreGames() && !(0, ma.d)(ZZ.target) && !(0, Os.d)(ZZ) && ZZ.preventDefault()
+           hh.ctrlKey && Bh.ctrlCombosAreGames() && !(0, rx.c)(hh.target) && !(0, jV.f)(hh) && hh.preventDefault()
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3568` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3614) · [Before (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3568)

```diff
-           QZ.inspect(ZZ, aZ, !1), fZ(pa.Ub.KeyUp, aZ, 0, 0, (0, ks.o)(sZ, ZZ.timeStamp)), QZ.keyReleased(aZ)
+           Bh.inspect(hh, xh, !1), bh(Vx.Kb.KeyUp, xh, 0, 0, (0, qV.o)(Vh, hh.timeStamp)), Bh.keyReleased(xh)
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3578` → after: `L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3624) · [Before (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3578)

```diff
-             for (const [fZ, QZ] of uZ) uZ.delete(fZ), vZ(ZZ, fZ, QZ) || (KZ.delete(fZ), CZ(ZZ, NG.l[fZ], XG(ZZ)))
+             for (const [bh, Bh] of th) th.delete(bh), Hh(hh, bh, Bh) || (Th.delete(bh), Wh(hh, Ok.k[bh], Fk(hh)))
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3588` → after: `L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3634) · [Before (L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3588)

```diff
-         cZ = JZ && (0, Ys.h)(navigator.userAgent);
+         Ch = lh && (0, DV.g)(navigator.userAgent);
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3593` → after: `L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3639) · [Before (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3593)

```diff
-           rZ(pa.Ub.MouseMove, pa.oc.Point, fZ, QZ, aZ)
+           Zh(Vx.Kb.MouseMove, Vx.hc.Point, bh, Bh, xh)
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3596` → after: `L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3642) · [Before (L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3596)

```diff
-           QZ.viewShown() && (0, oQ.bb)()
+           Bh.viewShown() && (0, fB.S)()
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3601` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3647) · [Before (L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3601)

```diff
-         LZ && (LZ = !1, QZ.viewShown() && (0, oQ._)())
+         ph && (ph = !1, Bh.viewShown() && (0, fB.R)())
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3606` → after: `L3652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3652) · [Before (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3606)

```diff
-         "Escape" === ZZ.key ? (0, oQ.q)() : ZZ.repeat || (0, ma.d)(ZZ.target) || (LZ = !0, clearTimeout(eZ), eZ = window.setTimeout(MZ, 0))
+         "Escape" === hh.key ? (0, fB.h)() : hh.repeat || (0, rx.c)(hh.target) || (ph = !0, clearTimeout(dh), dh = window.setTimeout(Ih, 0))
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3609` → after: `L3655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3655) · [Before (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3609)

```diff
-         const fZ = NG.l[ZZ.code];
+         const bh = Ok.k[hh.code];
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3611-L3612` → after: `L3657-L3658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3657-L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3657-L3658) · [Before (L3611-L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3611-L3612)

```diff
-         const aZ = (0, ma.d)(ZZ.target);
-         aZ || !QZ.prevents(fZ) && !iG.has(ZZ.code) || ZZ.preventDefault(), ZZ.repeat || QZ.inspect(ZZ, fZ, !0), rZ(pa.Ub.KeyDown, fZ, 0, 0, (0, ks.o)(XG(ZZ), ZZ.timeStamp)) && KZ.set(ZZ.code, fZ), aZ || QZ.keyPressed(fZ)
+         const xh = (0, rx.c)(hh.target);
+         xh || !Bh.prevents(bh) && !ck.has(hh.code) || hh.preventDefault(), hh.repeat || Bh.inspect(hh, bh, !0), Zh(Vx.Kb.KeyDown, bh, 0, 0, (0, qV.o)(Fk(hh), hh.timeStamp)) && Th.set(hh.code, bh), xh || Bh.keyPressed(bh)
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3617-L3618` → after: `L3663-L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3663-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3663-L3664) · [Before (L3617-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3617-L3618)

```diff
-         "Escape" === ZZ.key && (0, oQ.s)(), IZ(ZZ), KZ.delete(ZZ.code), uZ.delete(ZZ.code), zZ(ZZ);
-         const fZ = NG.l[ZZ.code];
+         "Escape" === hh.key && (0, fB.i)(), oh(hh), Th.delete(hh.code), th.delete(hh.code), Xh(hh);
+         const bh = Ok.k[hh.code];
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3624` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3624)

```diff
-         document.fullscreenElement && (0, oQ.A)() && !NZ() && Jf(ZZ), (0, oQ.x)()
+         document.fullscreenElement && (0, fB.s)() && !Rh() && lb(hh), (0, fB.o)()
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3629` → after: `L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3675) · [Before (L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3629)

```diff
-         "mouse" === bZ && AZ() ? WZ(ZZ, ZZ.movementX, ZZ.movementY) : NZ() ? (bG(ZZ.timeStamp, !0), rZ(pa.Ub.MouseMove, pa.oc.Stamped, ZZ.movementX, ZZ.movementY, (0, ks.o)(0, ZZ.timeStamp))) : rZ(pa.Ub.MouseMove, 0, ZZ.movementX, ZZ.movementY, 0)
+         "mouse" === ih && Yh() ? Qh(hh, hh.movementX, hh.movementY) : Rh() ? (dk(hh.timeStamp, !0), Zh(Vx.Kb.MouseMove, Vx.hc.Stamped, hh.movementX, hh.movementY, (0, qV.o)(0, hh.timeStamp))) : Zh(Vx.Kb.MouseMove, 0, hh.movementX, hh.movementY, 0)
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3663-L3664` → after: `L3709-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3709-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3709-L3710) · [Before (L3663-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3663-L3664)

```diff
-           const GZ = aZ <= 2 ? null !== (sZ = OZ[aZ]) && void 0 !== sZ ? sZ : EG(ZZ) : void 0;
-           void 0 !== GZ && QZ.inspect(ZZ, GZ, !1), fZ(pa.Ub.MouseUp, aZ, ZZ.clientX, ZZ.clientY, (0, ks.o)(XG(ZZ), ZZ.timeStamp)), void 0 !== GZ && QZ.keyReleased(GZ)
+           const kh = xh <= 2 ? null !== (Vh = eh[xh]) && void 0 !== Vh ? Vh : qk(hh) : void 0;
+           void 0 !== kh && Bh.inspect(hh, kh, !1), bh(Vx.Kb.MouseUp, xh, hh.clientX, hh.clientY, (0, qV.o)(Fk(hh), hh.timeStamp)), void 0 !== kh && Bh.keyReleased(kh)
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3668` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3714) · [Before (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3668)

```diff
-           if (QZ && (FZ = aZ && 0 !== (ZZ.buttons & tG(fZ)) ? FZ | 1 << fZ : FZ & ~(1 << fZ)), !aZ) return; - 1 === fZ && 0 !== ZZ.buttons && (TZ = !0);
+           if (Bh && (Gh = xh && 0 !== (hh.buttons & zk(bh)) ? Gh | 1 << bh : Gh & ~(1 << bh)), !xh) return; - 1 === bh && 0 !== hh.buttons && (yh = !0);
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3679` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725) · [Before (L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3679)

```diff
-           if ((0, rG.e)()) return;
+           if ((0, kk.d)()) return;
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3682` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3728) · [Before (L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3682)

```diff
-           if (!NZ() && (0, oQ.W)() && (0, oQ.i)() && (xZ = !0, !lZ)) return void(DZ |= aZ);
+           if (!Rh() && (0, fB.O)() && (0, fB.e)() && (Ah = !0, !Uh)) return void(Dh |= xh);
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3685` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3731) · [Before (L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3685)

```diff
-           void 0 !== sZ && (OZ[ZZ.button] = sZ, QZ.inspect(ZZ, sZ, !0)), AZ() && WZ(ZZ, 0, 0), fZ(pa.Ub.MouseDown, ZZ.button, ZZ.clientX, ZZ.clientY, (0, ks.o)(XG(ZZ), ZZ.timeStamp)), YZ |= aZ, void 0 !== sZ && QZ.keyPressed(sZ)
+           void 0 !== Vh && (eh[hh.button] = Vh, Bh.inspect(hh, Vh, !0)), Yh() && Qh(hh, 0, 0), bh(Vx.Kb.MouseDown, hh.button, hh.clientX, hh.clientY, (0, qV.o)(Fk(hh), hh.timeStamp)), jh |= xh, void 0 !== Vh && Bh.keyPressed(Vh)
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3703` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3749) · [Before (L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3703)

```diff
-         (NZ() || (0, oQ.y)() && (0, Fa.v)()) && (ZZ.ctrlKey || gZ && !document.fullscreenElement) && ZZ.preventDefault()
+         (Rh() || (0, fB.q)() && (0, Gx.E)()) && (hh.ctrlKey || nh && !document.fullscreenElement) && hh.preventDefault()
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3706` → after: `L3752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3706)

```diff
-         BZ(ZZ), zZ(ZZ), mZ(ZZ, -1, !1), rZ(pa.Ub.Wheel, ZZ.deltaMode, ZZ.deltaX, ZZ.deltaY, 0)
+         uh(hh), Xh(hh), rh(hh, -1, !1), Zh(Vx.Kb.Wheel, hh.deltaMode, hh.deltaX, hh.deltaY, 0)
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3718` → after: `L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3764) · [Before (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3718)

```diff
-       ff((0, oQ.y)()), sZ.push((0, oQ.H)(ff)), sZ.push((() => {
+       bb((0, fB.q)()), Vh.push((0, fB.y)(bb)), Vh.push((() => {
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3732` → after: `L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3778) · [Before (L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3732)

```diff
-           bG(QZ.timeStamp, ZZ === pa.Ub.TouchMove);
+           dk(Bh.timeStamp, hh === Vx.Kb.TouchMove);
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3734` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3780) · [Before (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3734)

```diff
-           ZZ !== pa.Ub.TouchStart && ZZ !== pa.Ub.TouchMove || ((ZZ, QZ) => {
+           hh !== Vx.Kb.TouchStart && hh !== Vx.Kb.TouchMove || ((hh, Bh) => {
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3740` → after: `L3786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3786) · [Before (L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3740)

```diff
-                 ZZ || (pf.delete(sZ), fZ(pa.Ub.TouchCancel, sZ, 0, 0, QZ))
+                 hh || (Ob.delete(Vh), bh(Vx.Kb.TouchCancel, Vh, 0, 0, Bh))
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3746-L3747` → after: `L3793-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3793-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3793-L3794) · [Before (L3746-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3746-L3747)

```diff
-             if (ZZ === pa.Ub.TouchStart && sf(QZ) && af.add(QZ.identifier), af.has(QZ.identifier)) {
-               ZZ !== pa.Ub.TouchEnd && ZZ !== pa.Ub.TouchCancel || af.delete(QZ.identifier);
+             if (hh === Vx.Kb.TouchStart && Vb(Bh) && xb.add(Bh.identifier), xb.has(Bh.identifier)) {
+               hh !== Vx.Kb.TouchEnd && hh !== Vx.Kb.TouchCancel || xb.delete(Bh.identifier), kh = !0;
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3752` → after: `L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3799) · [Before (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752)

```diff
-             ZZ === pa.Ub.TouchStart ? pZ && pf.add(GZ) : ZZ !== pa.Ub.TouchMove && pf.delete(GZ)
+             kh ||= vh, hh === Vx.Kb.TouchStart ? vh && Ob.add(Oh) : hh !== Vx.Kb.TouchMove && Ob.delete(Oh)
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3755` → after: `L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3805) · [Before (L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3755)

```diff
-         rf = yf(pa.Ub.TouchStart);
+         Zb = vb(Vx.Kb.TouchStart);
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3757` → after: `L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3807) · [Before (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3757)

```diff
-         ZZ.preventDefault(), (0, rG.e)() || (QZ.touchStarting(), rf(ZZ))
+         hh.preventDefault(), (0, kk.d)() || (Bh.touchStarting(), Zb(hh))
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3760` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3810) · [Before (L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3760)

```diff
-       }), GZ(ZZ, "touchmove", yf(pa.Ub.TouchMove), yZ), GZ(ZZ, "touchend", yf(pa.Ub.TouchEnd), yZ), GZ(ZZ, "touchcancel", yf(pa.Ub.TouchCancel), yZ);
+       }), kh(hh, "touchmove", vb(Vx.Kb.TouchMove), vh), kh(hh, "touchend", vb(Vx.Kb.TouchEnd), vh), kh(hh, "touchcancel", vb(Vx.Kb.TouchCancel), vh);
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3771` → after: `L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3821) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3771)

```diff
-         "pen" === ZZ.pointerType && 0 === ZZ.button && (0, oQ.y)() && (0, Fa.v)() ? (ZZ.preventDefault(), (0, rG.e)() || (Qf.set(ZZ.pointerId, {
+         "pen" === hh.pointerType && 0 === hh.button && (0, fB.q)() && (0, Gx.E)() ? (hh.preventDefault(), (0, kk.d)() || (Bb.set(hh.pointerId, {
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3775` → after: `L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3825) · [Before (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3775)

```diff
-         }), QZ.touchStarting(), gf(pa.Ub.TouchStart, ZZ))) : VZ(ZZ) && (kZ("mousedown", ZZ), wZ(ZZ))
+         }), Bh.touchStarting(), nb(Vx.Kb.TouchStart, hh))) : ch(hh) && (zh("mousedown", hh), Mh(hh))
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3779` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3829) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3779)

```diff
-         if (fZ.isTrusted && (HZ = null), If.onPointer(fZ), bZ = (ZZ => cZ && "touch" === ZZ.pointerType && 0 === ZZ.buttons)(fZ) ? "mouse" : fZ.pointerType, Qf.has(fZ.pointerId) && gf(pa.Ub.TouchMove, fZ), "mouse" !== bZ && AZ() && WZ(fZ, 0, 0), "mouse" !== fZ.pointerType) return … [truncated]
+         if (bh.isTrusted && (Fh = null), ob.onPointer(bh), ih = (hh => Ch && "touch" === hh.pointerType && 0 === hh.buttons)(bh) ? "mouse" : bh.pointerType, Bb.has(bh.pointerId) && nb(Vx.Kb.TouchMove, bh), "mouse" !== ih && Yh() && Qh(bh, 0, 0), "mouse" !== bh.pointerType) return … [truncated]
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3793` → after: `L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3843) · [Before (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3793)

```diff
-         ZZ.isTrusted && (HZ = null), If.onPointer(ZZ), "mouse" === ZZ.pointerType && UZ(ZZ), Qf.delete(ZZ.pointerId) ? gf(pa.Ub.TouchEnd, ZZ) : VZ(ZZ) && (kZ("mouseup", ZZ), jZ(ZZ))
+         hh.isTrusted && (Fh = null), ob.onPointer(hh), "mouse" === hh.pointerType && qh(hh), Bb.delete(hh.pointerId) ? nb(Vx.Kb.TouchEnd, hh) : ch(hh) && (zh("mouseup", hh), Eh(hh))
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3795` → after: `L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3845) · [Before (L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3795)

```diff
-         If.onPointer(ZZ), Qf.delete(ZZ.pointerId) && gf(pa.Ub.TouchCancel, ZZ)
+         ob.onPointer(hh), Bb.delete(hh.pointerId) && nb(Vx.Kb.TouchCancel, hh)
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3805` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3855) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3805)

```diff
-           null !== ZZ && (Kf = !0, fZ(pa.Ub.Resize, 0, ZZ.cssWidth, ZZ.cssHeight, (0, ks.h)(ZZ.renderScale))), nZ(), QZ.resized(), 0 === Cf && (Cf = requestAnimationFrame(vf))
+           null !== hh && (Tb = !0, bh(Vx.Kb.Resize, 0, hh.cssWidth, hh.cssHeight, (0, qV.j)(hh.renderScale))), wh(), Bh.resized(), 0 === Wb && (Wb = requestAnimationFrame(Hb))
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3810` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3860) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3810)

```diff
-         ZZ.isTrusted && (fZ(pa.Ub.Focus, 0, 0, 0, 0), QZ.viewShown() && (0, oQ.bb)())
+         hh.isTrusted && (bh(Vx.Kb.Focus, 0, 0, 0, 0), Bh.viewShown() && (0, fB.S)())
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3815` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865) · [Before (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3815)

```diff
-           (0, oQ.w)(), If.end(!1), DZ = 0
+           (0, fB.k)(), ob.end(!1), Dh = 0
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3821` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3871) · [Before (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3821)

```diff
-         of = 0;
+         mb = 0;
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3823` → after: `L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3873) · [Before (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3823)

```diff
-         qf(), (0, oQ.m)();
+         fb(), (0, fB.g)();
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3829` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3879) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3829)

```diff
-           for (const [QZ, aZ] of Qf) fZ(pa.Ub.TouchCancel, Nf(QZ), aZ.x, aZ.y, (0, ks.o)(0, ZZ));
+           for (const [Bh, xh] of Bb) bh(Vx.Kb.TouchCancel, Rb(Bh), xh.x, xh.y, (0, qV.o)(0, hh));
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3831` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3881) · [Before (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3831)

```diff
-         })(aZ.timeStamp), fZ(pa.Ub.Blur, pa.H.KeepTouches, 0, 0, 0)), gZ && aZ.isTrusted && (QG((() => (0, Fa.v)() && QZ.viewShown()), (() => {
+         })(xh.timeStamp), bh(Vx.Kb.Blur, Vx.C.KeepTouches, 0, 0, 0)), nh && xh.isTrusted && (uV((() => (0, Gx.E)() && Bh.viewShown()), (() => {
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3835` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3885) · [Before (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3835)

```diff
-         })), clearTimeout(of), of = window.setTimeout((() => {
+         })), clearTimeout(mb), mb = window.setTimeout((() => {
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3841` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3891) · [Before (L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3841)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, Fa.v)() && QZ.viewShown() && ZZ.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, Gx.E)() && Bh.viewShown() && hh.focus({
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3847-L3848` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3897-L3898) · [Before (L3847-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3847-L3848)

```diff
-       }), sZ.push((0, Fa.l)((() => {
-         aZ.tookItself() && (0, Fa.v)() && QZ.viewShown() && ZZ.focus({
+       }), Vh.push((0, Gx.n)((() => {
+         xh.tookItself() && (0, Gx.E)() && Bh.viewShown() && hh.focus({
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3852` → after: `L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3902) · [Before (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3852)

```diff
-         clearTimeout(hf), clearTimeout(of), clearTimeout(ws)
+         clearTimeout(Kb), clearTimeout(mb), clearTimeout(UV)
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3854` → after: `L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3904) · [Before (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3854)

```diff
-         fZ.isTrusted && !document.hasFocus() && (0, Fa.v)() && QZ.viewShown() && (window.focus(), ZZ.focus({
+         bh.isTrusted && !document.hasFocus() && (0, Gx.E)() && Bh.viewShown() && (window.focus(), hh.focus({
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3858` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3908) · [Before (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3858)

```diff
-         document.hidden ? (fZ(pa.Ub.Blur, 0, 0, 0, 0), zf()) : document.hasFocus() && fZ(pa.Ub.Focus, 0, 0, 0, 0)
+         document.hidden ? (bh(Vx.Kb.Blur, 0, 0, 0, 0), Xb()) : document.hasFocus() && bh(Vx.Kb.Focus, 0, 0, 0, 0)
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3861-L3862` → after: `L3911-L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3911-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3911-L3912) · [Before (L3861-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3861-L3862)

```diff
-       }), sZ.push((0, rG.j)((() => {
-         qf(), fZ(pa.Ub.Blur, pa.H.Release, 0, 0, 0), QZ.keysReleased(), qZ(), YZ = 0, zf(), fZ(pa.Ub.Joystick, 0, 0, 0, 0), document.hasFocus() && fZ(pa.Ub.Focus, 0, 0, 0, 0)
+       }), Vh.push((0, kk.f)((() => {
+         fb(), bh(Vx.Kb.Blur, Vx.C.Release, 0, 0, 0), Bh.keysReleased(), fh(), jh = 0, Xb(), bh(Vx.Kb.Joystick, 0, 0, 0, 0), document.hasFocus() && bh(Vx.Kb.Focus, 0, 0, 0, 0)
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3864` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3914) · [Before (L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3864)

```diff
-       const nf = () => JZ && !(0, oQ.y)() ? pa.Tc.Lockless : pa.Tc.Released,
+       const wb = () => lh && !(0, fB.q)() ? Vx.Ec.Lockless : Vx.Ec.Released,
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3866` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3916) · [Before (L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3866)

```diff
-           NZ() && (lZ = !1, xZ = !1), fZ(pa.Ub.PointerLock, NZ() ? pa.Tc.Locked : nf(), 0, 0, 0), (0, oQ.V)(NZ(), null === ZZ || void 0 === ZZ ? void 0 : ZZ.timeStamp)
+           Rh() && (Uh = !1, Ah = !1), bh(Vx.Kb.PointerLock, Rh() ? Vx.Ec.Locked : wb(), 0, 0, 0), (0, fB.N)(Rh(), null === hh || void 0 === hh ? void 0 : hh.timeStamp)
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3871` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3921) · [Before (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3871)

```diff
-         lZ ||= xZ, xZ = !1, (0, oQ.D)()
+         Uh ||= Ah, Ah = !1, (0, fB.w)()
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3874-L3876` → after: `L3924-L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3924-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3924-L3926) · [Before (L3874-L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3874-L3876)

```diff
-       }), JZ && sZ.push((0, oQ.H)((() => {
-         fZ(pa.Ub.PointerLock, nf(), 0, 0, 0)
-       }))), uf(), fZ(document.hasFocus() ? pa.Ub.Focus : pa.Ub.Blur, 0, 0, 0, 0), Jf(), () => {
+       }), lh && Vh.push((0, fB.y)((() => {
+         bh(Vx.Kb.PointerLock, wb(), 0, 0, 0)
+       }))), tb(), bh(document.hasFocus() ? Vx.Kb.Focus : Vx.Kb.Blur, 0, 0, 0, 0), lb(), () => {
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3880-L3884` → after: `L3930-L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3930-L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3930-L3934) · [Before (L3880-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3880-L3884)

```diff
-     var YG = QZ(6503),
-       OG = QZ(7369),
-       FG = QZ(39718),
-       TG = QZ(61);
-     const RG = new Map(NG.d.map(((ZZ, fZ) => [ZZ, fZ]))),
+     var rk = Bh(6600),
+       Uk = Bh(7420),
+       Ak = Bh(39642),
+       Mk = Bh(47);
+     const Ek = new Map(Ok.b.map(((hh, bh) => [hh, bh]))),
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3889` → after: `L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3939) · [Before (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3889)

```diff
-       return `${TG.d}${ZZ}`
+       return `${Mk.b}${hh}`
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3896` → after: `L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3946) · [Before (L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3896)

```diff
-         const ZZ = "string" === typeof QZ ? NG.l[QZ] : void 0;
+         const hh = "string" === typeof Bh ? Ok.k[Bh] : void 0;
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3904` → after: `L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3954) · [Before (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3904)

```diff
-         for (const [ZZ, fZ] of Object.entries(NG.h)) this.keys.set(ZZ, fZ);
+         for (const [hh, bh] of Object.entries(Ok.e)) this.keys.set(hh, bh);
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3919` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3969) · [Before (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3919)

```diff
-             GZ = Array.isArray(sZ) ? jG(sZ) : NG.h[QZ];
+             kh = Array.isArray(Vh) ? xO(Vh) : Ok.e[Bh];
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3926-L3927` → after: `L3976-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3976-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3976-L3977) · [Before (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3926-L3927)

```diff
-           QZ(pa.Ub.Binding, 0, 0, 0, aZ | pa.E.Clear << 8);
-           for (const GZ of [...fZ, ...null !== (sZ = NG.j[ZZ]) && void 0 !== sZ ? sZ : []]) {
+           Bh(Vx.Kb.Binding, 0, 0, 0, xh | Vx.z.Clear << 8);
+           for (const kh of [...bh, ...null !== (Vh = Ok.h[hh]) && void 0 !== Vh ? Vh : []]) {
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3929` → after: `L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3979) · [Before (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3929)

```diff
-             QZ(pa.Ub.Binding, GZ, 0, 0, aZ | pa.E.Add << 8)
+             Bh(Vx.Kb.Binding, kh, 0, 0, xh | Vx.z.Add << 8)
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3936-L3937` → after: `L3986-L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3986-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3986-L3987) · [Before (L3936-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3936-L3937)

```diff
-         for (const aZ of NG.p)
-           for (const fZ of null !== (ZZ = this.keys.get(NG.d[aZ])) && void 0 !== ZZ ? ZZ : []) {
+         for (const xh of Ok.m)
+           for (const bh of null !== (hh = this.keys.get(Ok.b[xh])) && void 0 !== hh ? hh : []) {
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3943` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3993) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3943)

```diff
-           for (const ZZ of null !== (fZ = this.keys.get(aZ)) && void 0 !== fZ ? fZ : []) {
+           for (const hh of null !== (bh = this.keys.get(xh)) && void 0 !== bh ? bh : []) {
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3953` → after: `L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4003) · [Before (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3953)

```diff
-             for (const fZ of null !== (QZ = this.keys.get(ZZ)) && void 0 !== QZ ? QZ : []) {
+             for (const bh of null !== (Bh = this.keys.get(hh)) && void 0 !== Bh ? Bh : []) {
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3960-L3961` → after: `L4010-L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4010-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4010-L4011) · [Before (L3960-L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3960-L3961)

```diff
-     var Zp = QZ(8389),
-       fp = QZ(42878);
+     var kO = Bh(8399),
+       OO = Bh(42815);
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3969` → after: `L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4019) · [Before (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3969)

```diff
-         return QZ ? `${ZZ} ${QZ}` : String(ZZ)
+         return Bh ? `${hh} ${Bh}` : String(hh)
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3975` → after: `L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4025) · [Before (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3975)

```diff
-       ZZ === pa.xb.InputAction && aZ === pa.Nb && Gp.push(fZ.getUint32(QZ, !0))
+       hh === Vx.lb.InputAction && xh === Vx.Gb && nO.push(bh.getUint32(Bh, !0))
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3977-L3978` → after: `L4027-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4027-L4028) · [Before (L3977-L3978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3977-L3978)

```diff
-     var yp = QZ(44718),
-       rp = QZ(42347);
+     var WO = Bh(44657),
+       TO = Bh(42294);
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3981-L3984` → after: `L4031-L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4031-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4031-L4036) · [Before (L3981-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3981-L3984)

```diff
-     var Ip = QZ(7038);
-     var Cp = QZ(42477),
-       Kp = QZ(44724),
-       vp = QZ(9);
+     var fO = Bh(7075);
+     var XO = Bh(42419),
+       KO = Bh(42358),
+       mO = Bh(42364),
+       wO = Bh(44665),
+       lO = Bh(6);
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3987` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4039) · [Before (L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmPlay.js#L3987)

```diff
-       const QZ = vp.fb.encode(fZ);
+       const Bh = lO.mb.encode(bh);
```
