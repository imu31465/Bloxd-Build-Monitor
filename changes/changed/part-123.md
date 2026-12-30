# Changed — Bundle Modifications Report (Part 123 / 135)

- **Updated at**: `2026-12-30T20:51 JST`
- **Part**: `123 / 135` (**419** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 122](part-122.md) · [Part 124 →](part-124.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1285 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 15. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L206-L207` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L206-L207) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L206-L207)

```diff
-     var Sw = xw(42650),
-       Cw = xw(1271);
+     var Lm = Um(42915),
+       Fm = Um(1203);
```

#### 16. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L219)

```diff
-         this.frames = 0, this.looked = 0, this.idle = 0, this.Wk = 0, this.pastLimit = 0, this.lockSkips = 0, this.aD = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+         this.frames = 0, this.looked = 0, this.idle = 0, this.Fy = 0, this.pastLimit = 0, this.lockSkips = 0, this.ak = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L222)

```diff
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Wk > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Fy > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 18. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L231)

```diff
-         return this.Wk > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.Fy > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 19. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L237)

```diff
-         this.topicOn = (0, Kw.m)("look"), this.remote = (0, Kw.p)(), this.tally = new Dw, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(dw) {
+         this.topicOn = (0, xm.q)("look"), this.remote = (0, xm.s)(), this.tally = new km, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Hm) {
```

#### 20. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L239) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L239)

```diff
-           if (Sw.o.step(dw, xw), !ww.topicOn) return;
+           if (Lm.m.step(Hm, Um), !mm.topicOn) return;
```

#### 21. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L252)

```diff
-             case Sw.l.idle:
+             case Lm.i.idle:
```

#### 22. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L254-L257` → after: `L254-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L254-L257) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L254-L257)

```diff
-             case Sw.l.aD:
-               return void tw.aD++;
-             case Sw.l.Yk:
-               return tw.lockSkips++, void(0 === ow && 0 === vw || ww.outlier(`lock skip dropped raw (${bw(ow)}, ${bw(vw)}) at ${mw(sw)} ms`))
+             case Lm.i.ak:
+               return void lm.ak++;
+             case Lm.i.Iy:
+               return lm.lockSkips++, void(0 === Am && 0 === Dm || mm.outlier(`lock skip dropped raw (${bm(Am)}, ${bm(Dm)}) at ${am(dm)} ms`))
```

#### 23. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L261-L262` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L261-L262) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L261-L262)

```diff
-             nw = `raw (${bw(ow)}, ${bw(vw)}) over ${mw(Kw)} ms, limit ${bw(Yw)}, filter v (${Hw.toFixed(3)}, ${Dw.toFixed(3)}) px/ms, at ${mw(sw)} ms`;
-           Cw === Sw.l.Wk ? (tw.Wk++, ww.outlier(`spike put right: ${nw} -> turned (${bw(Ow)}, ${bw(Ww)})`)) : Mw ? (tw.pastLimit++, ww.outlier(`kept past limit: ${nw}`)) : Kw > 50 && (tw.longFrames++, ww.remote || ww.outlier(`long frame: ${nw}, turned in full`))
+             Nm = `raw (${bm(Am)}, ${bm(Dm)}) over ${am(xm)} ms, limit ${bm(Rm)}, filter v (${hm.toFixed(3)}, ${km.toFixed(3)}) px/ms, at ${am(dm)} ms`;
+           Fm === Lm.i.Fy ? (lm.Fy++, mm.outlier(`spike put right: ${Nm} -> turned (${bm(Bm)}, ${bm(Pm)})`)) : Im ? (lm.pastLimit++, mm.outlier(`kept past limit: ${Nm}`)) : xm > 50 && (lm.longFrames++, mm.remote || mm.outlier(`long frame: ${Nm}, turned in full`))
```

#### 24. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L268)

```diff
-           if (Sw.o.mouseMove(ww, xw), !this.topicOn) return;
+           if (Lm.m.mouseMove(mm, Um), !this.topicOn) return;
```

#### 25. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L274)

```diff
-           sw.events++, sw.pointers.set(this.pointerType, (null !== (dw = sw.pointers.get(this.pointerType)) && void 0 !== dw ? dw : 0) + 1);
+           dm.events++, dm.pointers.set(this.pointerType, (null !== (Hm = dm.pointers.get(this.pointerType)) && void 0 !== Hm ? Hm : 0) + 1);
```

#### 26. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L276)

```diff
-           sw.eventMax = Math.max(sw.eventMax, vw), vw > 0 && ("touch" !== this.pointerType || this.pointerMoved) && sw.pointerMoves++, vw >= 200 && (sw.bigEvents++, this.eventOutlier(`big mousemove (${Kw}, ${ow}) at ${mw(ww.timeStamp)} ms, lock ${xw?"held":"free"}`))
+           dm.eventMax = Math.max(dm.eventMax, Dm), Dm > 0 && ("touch" !== this.pointerType || this.pointerMoved) && dm.pointerMoves++, Dm >= 200 && (dm.bigEvents++, this.eventOutlier(`big mousemove (${xm}, ${Am}) at ${am(mm.timeStamp)} ms, lock ${Um?"held":"free"}`))
```

#### 27. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L279)

```diff
-           ww ? Sw.o.lockGained() : Sw.o.change(Sw.b.lockLost), this.topicOn && (0, Kw.h)("look", `pointer lock ${ww?`gained (${ww.tagName.toLowerCase()})`:"lost"} at ${mw(performance.now())} ms`)
+           mm ? Lm.m.lockGained() : Lm.m.change(Lm.c.lockLost), this.topicOn && (0, xm.j)("look", `pointer lock ${mm?`gained (${mm.tagName.toLowerCase()})`:"lost"} at ${am(performance.now())} ms`)
```

#### 28. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L281)

```diff
-           Sw.o.change(Sw.b.lockError), this.topicOn && (0, Kw.h)("look", `pointer lock request failed at ${mw(performance.now())} ms`)
+           Lm.m.change(Lm.c.lockError), this.topicOn && (0, xm.j)("look", `pointer lock request failed at ${am(performance.now())} ms`)
```

#### 29. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L283)

```diff
-           Sw.o.change("hidden" === document.visibilityState ? Sw.b.hidden : Sw.b.visible), this.topicOn && (0, Kw.h)("look", `page ${document.visibilityState} at ${mw(performance.now())} ms`)
+           Lm.m.change("hidden" === document.visibilityState ? Lm.c.hidden : Lm.c.visible), this.topicOn && (0, xm.j)("look", `page ${document.visibilityState} at ${am(performance.now())} ms`)
```

#### 30. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L285)

```diff
-           Sw.o.change(Sw.b.focus)
+           Lm.m.change(Lm.c.focus)
```

#### 31. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L287)

```diff
-           Sw.o.change(Sw.b.blur)
+           Lm.m.change(Lm.c.blur)
```

#### 32. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L298-L299` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L298-L299) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L298-L299)

```diff
-             xw = [`${ww.frames} frames (${ww.looked} looked, ${ww.idle} idle${"wasm"===Sw.o.client?`, ${ww.aD} carried`:""})`, `dt avg ${mw(dw)} min ${mw(ww.dtMin)} max ${mw(ww.dtMax)}, ${ww.longFrames} long`, `${ww.events} mousemoves (max ${bw(ww.eventMax)} px, ${ww.bigEvents} b … [truncated]
-           ww.dropped > 0 && xw.push(`${ww.dropped} doubled spike copies dropped`), ww.cameraSets > 0 && xw.push(`${ww.cameraSets} camera sets`), ww.cameraSetsLost > 0 && xw.push(`${ww.cameraSetsLost} camera set records lost`), ww.lost > 0 && xw.push(`${ww.lost} records lost`), ww … [truncated]
+             Um = [`${mm.frames} frames (${mm.looked} looked, ${mm.idle} idle${"wasm"===Lm.m.client?`, ${mm.ak} carried`:""})`, `dt avg ${am(Hm)} min ${am(mm.dtMin)} max ${am(mm.dtMax)}, ${mm.longFrames} long`, `${mm.events} mousemoves (max ${bm(mm.eventMax)} px, ${mm.bigEvents} b … [truncated]
+           mm.dropped > 0 && Um.push(`${mm.dropped} doubled spike copies dropped`), mm.cameraSets > 0 && Um.push(`${mm.cameraSets} camera sets`), mm.cameraSetsLost > 0 && Um.push(`${mm.cameraSetsLost} camera set records lost`), mm.lost > 0 && Um.push(`${mm.lost} records lost`), mm … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L301)

```diff
-           ww.events > 0 && sw.push(`moves by pointer: ${Array.from(ww.pointers,(ww=>{let[dw,xw]=ww;return`${dw} ${xw}`})).join(", ")}`), "wasm" === Sw.o.client && sw.push(`menu ${ww.menuFrames}, frozen ${ww.frozenFrames}, lockless ${ww.locklessFrames} frames`, `moves dropped: unp … [truncated]
+           mm.events > 0 && dm.push(`moves by pointer: ${Array.from(mm.pointers,(mm=>{let[Hm,Um]=mm;return`${Hm} ${Um}`})).join(", ")}`), "wasm" === Lm.m.client && dm.push(`menu ${mm.menuFrames}, frozen ${mm.frozenFrames}, lockless ${mm.locklessFrames} frames`, `moves dropped: unp … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L305)

```diff
-         if (Sw.o.start(ww, null !== document.pointerLockElement), this.takes = dw, this.topicOn) {
+         if (Lm.m.start(mm, null !== document.pointerLockElement), this.takes = Hm, this.topicOn) {
```

#### 35. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L309)

```diff
-           (0, Kw.h)("look", `start: ${ww} client, dpr ${window.devicePixelRatio}, screen ${dw.width}x${dw.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+           (0, xm.j)("look", `start: ${mm} client, dpr ${window.devicePixelRatio}, screen ${Hm.width}x${Hm.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
```

#### 36. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L312)

```diff
-           if (this.started = !0, (0, Cw.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror" … [truncated]
+           if (this.started = !0, (0, Fm.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror" … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L317)

```diff
-           this.topicOn && !this.remote && (0, Kw.g)("look", (() => Sw.o.dumpText()))
+           this.topicOn && !this.remote && (0, xm.h)("look", (() => Lm.m.dumpText()))
```

#### 38. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L322)

```diff
-         dw.outliers >= 20 ? dw.suppressed++ : (dw.outliers++, (0, Kw.h)("look", ww))
+         Hm.outliers >= 20 ? Hm.suppressed++ : (Hm.outliers++, (0, xm.j)("look", mm))
```

#### 39. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L326)

```diff
-         dw.eventLines >= 10 ? dw.suppressed++ : (dw.eventLines++, (0, Kw.h)("look", ww))
+         Hm.eventLines >= 10 ? Hm.suppressed++ : (Hm.eventLines++, (0, xm.j)("look", mm))
```

#### 40. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L332-L333` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L332-L333) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L332-L333)

```diff
-           this.counted(Sw.b.stepsLost, ww[0]), this.counted(Sw.b.droppedCopies, ww[1]);
-           for (let dw = Hw; dw + Sw.f <= ww.length; dw += Sw.f) this.record(ww, dw)
+           this.counted(Lm.c.stepsLost, mm[0]), this.counted(Lm.c.droppedCopies, mm[1]);
+           for (let Hm = hm; Hm + Lm.d <= mm.length; Hm += Lm.d) this.record(mm, Hm)
```

#### 41. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L336-L338` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L336-L338) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L336-L338)

```diff
-         if (dw.length >= sw.v) {
-           this.counted(Sw.b.cameraSetsLost, dw[0]);
-           for (let ww = sw.v; ww + sw.w <= dw.length; ww += sw.w) Sw.o.cameraSet(dw, ww), this.topicOn && (this.tally.cameraSets++, this.outlier(Ww(dw, ww)))
+         if (Hm.length >= dm.s) {
+           this.counted(Lm.c.cameraSetsLost, Hm[0]);
+           for (let mm = dm.s; mm + dm.v <= Hm.length; mm += dm.v) Lm.m.cameraSet(Hm, mm), this.topicOn && (this.tally.cameraSets++, this.outlier(Pm(Hm, mm)))
```

#### 42. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L343)

```diff
-         if (Sw.o.change(ww, dw), !this.topicOn) return;
+         if (Lm.m.change(mm, Hm), !this.topicOn) return;
```

#### 43. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L345)

```diff
-         ww === Sw.b.droppedCopies ? xw.dropped += dw : ww === Sw.b.stepsLost ? xw.lost += dw : xw.cameraSetsLost += dw
+         mm === Lm.c.droppedCopies ? Um.dropped += Hm : mm === Lm.c.stepsLost ? Um.lost += Hm : Um.cameraSetsLost += Hm
```

#### 44. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L368-L369` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L368-L369) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L368-L369)

```diff
-       } = await xw.e(38).then((() => xw(14146)));
-       await sw, Sw.o.save({
+       } = await Um.e(38).then((() => Um(14247)));
+       await dm, Lm.m.save({
```

#### 45. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L375)

```diff
-   39716: (ww, dw, xw) => {
+   39866: (mm, Hm, Um) => {
```

#### 46. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L377)

```diff
-       e: () => sw
+       b: () => dm
```

#### 47. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L381)

```diff
-   42973: (ww, dw, xw) => {
+   43242: (mm, Hm, Um) => {
```

#### 48. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L384)

```diff
-       f: () => sw
+       g: () => dm
```

#### 49. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L394)

```diff
-   39979: (ww, dw, xw) => {
+   40132: (mm, Hm, Um) => {
```

#### 50. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L396-L397` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L396-L397) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L396-L397)

```diff
-       b: () => ow,
-       e: () => Sw
+       e: () => Am,
+       h: () => Lm
```

#### 51. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L399-L400` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L399-L400) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L399-L400)

```diff
-     var sw = xw(2185),
-       Kw = xw(3805);
+     var dm = Um(2061),
+       xm = Um(3784);
```

#### 52. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L406)

```diff
-         yaw: Kw.c.store.yaw + (null !== (dw = sw.b[ww].previewYaw) && void 0 !== dw ? dw : 0)
+         yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
```

#### 53. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L505)

```diff
-         return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.lastShown()) && void 0 !== ww ? ww : null
+         return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.lastShown()) && void 0 !== mm ? mm : null
```

#### 54. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L511)

```diff
-         } : null !== (ww = null === (dw = (xw = this.opened).drawWaitState) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : {}
+         } : null !== (mm = null === (Hm = (Um = this.opened).drawWaitState) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : {}
```

#### 55. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L563)

```diff
-   44609: (ww, dw, xw) => {
+   44886: (mm, Hm, Um) => {
```

#### 56. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L570-L577` → after: `L570-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L570-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L570-L577) · [Before (L570-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L570-L577)

```diff
-     var sw = xw(456),
-       Kw = xw(946),
-       ow = xw(2083),
-       vw = xw(2606),
-       Ow = xw(2100),
-       Ww = xw(42750),
-       Sw = xw(1263),
-       Cw = xw(42738);
+     var dm = Um(454),
+       xm = Um(906),
+       Am = Um(1976),
+       Dm = Um(2483),
+       Bm = Um(1988),
+       Pm = Um(43027),
+       Lm = Um(1197),
+       Fm = Um(43023);
```

#### 57. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L588) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L588)

```diff
-           } = await xw.e(202).then((() => xw(11018)));
+           } = await Um.e(202).then((() => Um(11102)));
```

#### 58. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L593)

```diff
-           } = await Promise.resolve().then((() => xw(6419)));
+           } = await Promise.resolve().then((() => Um(6431)));
```

#### 59. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L606)

```diff
-           } = await xw.e(202).then((() => xw(11018)));
+           } = await Um.e(202).then((() => Um(11102)));
```

#### 60. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L611)

```diff
-           } = await Promise.resolve().then((() => xw(6419)));
+           } = await Promise.resolve().then((() => Um(6431)));
```

#### 61. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L625)

```diff
-         game: (0, ow.f)(dw, Kw.L, "other"),
+         game: (0, Am.g)(Hm, xm.H, "other"),
```

#### 62. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L627)

```diff
-         visitSessionId: (0, Sw.h)()
+         visitSessionId: (0, Lm.f)()
```

#### 63. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L631)

```diff
-   42795: (ww, dw, xw) => {
+   43067: (mm, Hm, Um) => {
```

#### 64. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L634)

```diff
-       f: () => ow
+       e: () => Am
```

#### 65. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L651)

```diff
-   13752: (ww, dw, xw) => {
+   13869: (mm, Hm, Um) => {
```

#### 66. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L654-L655` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L654-L655) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L654-L655)

```diff
-       e: () => vw,
-       h: () => Ow,
+       c: () => Dm,
+       f: () => Bm,
```

#### 67. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L681` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L681) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L681)

```diff
-   42757: (ww, dw, xw) => {
+   43038: (mm, Hm, Um) => {
```

#### 68. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L684-L686` → after: `L684-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L684-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L684-L686) · [Before (L684-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L684-L686)

```diff
-       h: () => vw,
-       j: () => Ww,
-       m: () => Sw
+       f: () => Dm,
+       g: () => Pm,
+       j: () => Lm
```

#### 69. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L721)

```diff
-   42755: (ww, dw, xw) => {
+   43031: (mm, Hm, Um) => {
```

#### 70. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L726)

```diff
-     var sw = xw(42757);
+     var dm = Um(43038);
```

#### 71. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L731)

```diff
-       const dw = (0, sw.h)(),
+       const Hm = (0, dm.f)(),
```

#### 72. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L742)

```diff
-   42730: (ww, dw, xw) => {
+   43020: (mm, Hm, Um) => {
```

#### 73. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L744-L745` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L744-L745) · [Before (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L744-L745)

```diff
-       e: () => vw,
-       f: () => ow
+       c: () => Dm,
+       d: () => Am
```

#### 74. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L751)

```diff
-       return !0 !== (null === ww || void 0 === ww ? void 0 : ww.saveData) && !/2g$/.test(null !== (dw = null === ww || void 0 === ww ? void 0 : ww.effectiveType) && void 0 !== dw ? dw : "")
+       return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== Hm ? Hm : "")
```

#### 75. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L764` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L764) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L764)

```diff
-   11139: (ww, dw, xw) => {
+   11249: (mm, Hm, Um) => {
```

#### 76. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L766-L767` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L766-L767) · [Before (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L766-L767)

```diff
-       d: () => ow,
-       g: () => Kw
+       b: () => Am,
+       d: () => xm
```

#### 77. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L779)

```diff
-   44611: (ww, dw, xw) => {
+   44890: (mm, Hm, Um) => {
```

#### 78. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L781-L782` → after: `L781-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L781-L782) · [Before (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L781-L782)

```diff
-       e: () => bw,
-       g: () => Cw
+       c: () => bm,
+       f: () => Fm
```

#### 79. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L784-L787` → after: `L784-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L784-L787) · [Before (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L784-L787)

```diff
-     var sw = xw(952),
-       Kw = xw(2536),
-       ow = xw(1600),
-       vw = xw(13707);
+     var dm = Um(911),
+       xm = Um(2400),
+       Am = Um(1493),
+       Dm = Um(13827);
```

#### 80. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L796-L797` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L796-L797) · [Before (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L796-L797)

```diff
-       } = ww, Kw = sw.b.duplicateLobbyNameError;
-       return (dw === Kw.code || dw === Ww) && (xw === Kw.text || xw === Kw.text + sw.l)
+       } = mm, xm = dm.d.duplicateLobbyNameError;
+       return (Hm === xm.code || Hm === Pm) && (Um === xm.text || Um === xm.text + dm.n)
```

#### 81. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L800)

```diff
-       let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kw.e;
+       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm.c;
```

#### 82. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L803)

```diff
-         (0, ow.p)(dw);
+         (0, Am.A)(Hm);
```

#### 83. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L812)

```diff
-     const Hw = new Set([sw.b.duplicateLobbyNameError.code, sw.b.lobbyCantBeCreated.code, sw.b.roomDisposedEarlyError.code, sw.b.roomDisposedLateError.code, sw.b.serverRoomLimitReached.code]);
+     const hm = new Set([dm.d.duplicateLobbyNameError.code, dm.d.lobbyCantBeCreated.code, dm.d.roomDisposedEarlyError.code, dm.d.roomDisposedLateError.code, dm.d.serverRoomLimitReached.code]);
```

#### 84. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L816` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L816) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L816)

```diff
-       const dw = (0, vw.i)(ww);
+       const Hm = (0, Dm.h)(mm);
```

#### 85. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L820) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L820)

```diff
-   44682: (ww, dw, xw) => {
+   44978: (mm, Hm, Um) => {
```

#### 86. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L822)

```diff
-       c: () => vw
+       e: () => Dm
```

#### 87. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L824-L825` → after: `L824-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L824-L825) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L824-L825)

```diff
-     var sw = xw(1005),
-       Kw = xw(106);
+     var dm = Um(936),
+       xm = Um(92);
```

#### 88. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L829` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L829) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L829)

```diff
-       return "undefined" !== typeof window && (ww = (0, Kw.isMobile)(), dw = (0, sw.e)(), ww && null !== dw && ow.has(dw));
+       return "undefined" !== typeof window && (mm = (0, xm.isMobile)(), Hm = (0, dm.d)(), mm && null !== Hm && Am.has(Hm));
```

#### 89. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L833)

```diff
-   13704: (ww, dw, xw) => {
+   13820: (mm, Hm, Um) => {
```

#### 90. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L835-L836` → after: `L835-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L835-L836) · [Before (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L835-L836)

```diff
-       d: () => Sw,
-       e: () => Ww
+       b: () => Lm,
+       c: () => Pm
```

#### 91. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L838)

```diff
-     var sw = xw(161);
+     var dm = Um(151);
```

#### 92. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L849) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L849)

```diff
-         if (null === (0, sw.td)(ww)) return !1;
+         if (null === (0, dm.id)(mm)) return !1;
```

#### 93. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L854) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L854)

```diff
-       }(dw) ? dw : ww
+       }(Hm) ? Hm : mm
```

#### 94. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L856-L857` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L856-L857) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L856-L857)

```diff
-     var ow = xw(1567),
-       vw = xw(1619);
+     var Am = Um(1471),
+       Dm = Um(1511);
```

#### 95. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L860)

```diff
-       return (0, ow.D)(vw.f.get().getCurrentLanguageCode(), ww.translationKey, ww.params)
+       return (0, Am.F)(Dm.f.get().getCurrentLanguageCode(), mm.translationKey, mm.params)
```

#### 96. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L865)

```diff
-       return "string" === typeof dw ? dw : Ow(dw)
+       return "string" === typeof Hm ? Hm : Bm(Hm)
```

#### 97. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L870)

```diff
-       return "string" === typeof dw ? dw : Ow({
+       return "string" === typeof Hm ? Hm : Bm({
```

#### 98. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L878)

```diff
-   42745: (ww, dw, xw) => {
+   43025: (mm, Hm, Um) => {
```

#### 99. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L881` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L881) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L881)

```diff
-       g: () => Tw
+       d: () => jm
```

#### 100. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L883-L906` → after: `L883-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L883-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L883-L906) · [Before (L883-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L883-L906)

```diff
-     var sw = xw(156),
-       Kw = xw(149),
-       ow = xw(1079),
-       vw = xw(3948),
-       Ow = xw(483),
-       Ww = xw(4742),
-       Sw = xw(161),
-       Cw = xw(499),
-       Hw = xw(2675),
-       bw = xw(1700),
-       mw = xw(7608),
-       Dw = xw(106),
-       Yw = xw(879),
-       tw = xw(2579),
-       Mw = xw(836),
-       nw = xw(42750),
- ... (8 more removed lines; see GitHub link above)
+     var dm = Um(144),
+       xm = Um(135),
+       Am = Um(998),
+       Dm = Um(3931),
+       Bm = Um(478),
+       Pm = Um(4691),
+       Lm = Um(151),
+       Fm = Um(492),
+       hm = Um(2544),
+       bm = Um(1612),
+       am = Um(7629),
+       km = Um(92),
+       Rm = Um(843),
+       lm = Um(2438),
+       Im = Um(801),
+       Nm = Um(43027),
+ ... (8 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L910)

```diff
-       return [...null !== (ww = navigator.languages) && void 0 !== ww ? ww : [null !== (dw = navigator.language) && void 0 !== dw ? dw : "none"], "En-Gb"]
+       return [...null !== (mm = navigator.languages) && void 0 !== mm ? mm : [null !== (Hm = navigator.language) && void 0 !== Hm ? Hm : "none"], "En-Gb"]
```

#### 102. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L914-L915` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L914-L915) · [Before (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L914-L915)

```diff
-       const iw = (0, sw.m)(dw) ? (0, sw.v)(dw) : null,
-         aw = ww.isLoggedIn() && void 0 !== (0, Kw.e)(ow.q, Yw.siteUsed) ? (0, Pw.g)() : null,
+       const Cm = (0, dm.i)(Hm) ? (0, dm.r)(Hm) : null,
+         nm = mm.isLoggedIn() && void 0 !== (0, xm.c)(Am.j, Rm.siteUsed) ? (0, Km.d)() : null,
```

#### 103. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L918` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L918) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L918)

```diff
-         } = (0, Ew.e)(),
+         } = (0, qm.b)(),
```

#### 104. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L924)

```diff
-             joinDiscord: !!Vw.k.getItem("DiscordPressed"),
+             joinDiscord: !!sm.f.getItem("DiscordPressed"),
```

#### 105. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L926)

```diff
-             ...(0, Nw.f)(ww.getMetricsCookies()),
+             ...(0, Mm.c)(mm.getMetricsCookies()),
```

#### 106. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L929)

```diff
-             [vw.b]: String(!(0, fw.e)())
+             [Dm.e]: String(!(0, cm.e)())
```

#### 107. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L937` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L937) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L937)

```diff
-             deviceType: (0, Mw.d)()
+             deviceType: (0, Im.c)()
```

#### 108. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L942)

```diff
-           version: Ow.e,
+           version: Bm.d,
```

#### 109. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L945-L946` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L945-L946) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L945-L946)

```diff
-           playSessionId: (0, nw.i)(dw),
-           visitSessionId: (0, Iw.h)(),
+           playSessionId: (0, Nm.h)(Hm),
+           visitSessionId: (0, pm.f)(),
```

#### 110. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L948-L950` → after: `L948-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L948-L950) · [Before (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L948-L950)

```diff
-           budgetBasis: (0, yw.g)(),
-           utcOffsetMinutes: (0, Ww.i)(),
-           inputClass: (0, Jw.b)(),
+           budgetBasis: (0, Qm.h)(),
+           utcOffsetMinutes: (0, Pm.f)(),
+           inputClass: (0, Xm.e)(),
```

#### 111. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L961-L962` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L961-L962) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L961-L962)

```diff
-       return null !== iw && (0, Sw.lc)(iw) ? (jw.lobbyName = (0, sw.j)(iw, (0, sw.s)(dw), xw), {
-         roomName: `classic_${Cw.c}`,
+       return null !== Cm && (0, Lm.rc)(Cm) ? (zm.lobbyName = (0, dm.h)(Cm, (0, dm.q)(Hm), Um), {
+         roomName: `classic_${Fm.i}`,
```

#### 112. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L970` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L970) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L970)

```diff
-   13607: (ww, dw, xw) => {
+   13717: (mm, Hm, Um) => {
```

#### 113. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L972-L973` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L972-L973) · [Before (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L972-L973)

```diff
-       b: () => ow,
-       e: () => Kw
+       e: () => Am,
+       f: () => xm
```

#### 114. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L985)

```diff
-   39794: (ww, dw, xw) => {
+   39942: (mm, Hm, Um) => {
```

#### 115. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L987-L989` → after: `L987-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L987-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L987-L989) · [Before (L987-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L987-L989)

```diff
-       c: () => Ow,
-       f: () => ow,
-       g: () => vw
+       b: () => Bm,
+       d: () => Am,
+       f: () => Dm
```

#### 116. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L991) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L991)

```diff
-     var sw = xw(39656);
+     var dm = Um(39817);
```

#### 117. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1001) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1001)

```diff
-       return null === Kw ? ww : {
+       return null === xm ? mm : {
```

#### 118. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1008)

```diff
-       const [dw, xw] = (0, sw.c)(ww);
+       const [Hm, Um] = (0, dm.d)(mm);
```

#### 119. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1012)

```diff
-   8507: (ww, dw, xw) => {
+   8555: (mm, Hm, Um) => {
```

#### 120. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1014-L1015` → after: `L1014-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1014-L1016) · [Before (L1014-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1014-L1015)

```diff
-       C: () => pw,
-       F: () => Tw,
+       A: () => tm,
+       E: () => jm,
+       H: () => Nm,
```

#### 121. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1017-L1019` → after: `L1018-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1018-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1018-L1020) · [Before (L1017-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1017-L1019)

```diff
-       L: () => vw,
-       P: () => Ow,
-       R: () => fw,
+       K: () => Bm,
+       O: () => cm,
+       c: () => qm,
```

#### 122. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1021-L1026` → after: `L1022-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1022-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1022-L1026) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1021-L1026)

```diff
-       h: () => Iw,
-       i: () => iw,
-       j: () => Uw,
-       n: () => Mw,
-       r: () => Pw,
-       s: () => Vw,
+       g: () => Cm,
+       k: () => Zm,
+       o: () => Im,
+       p: () => Km,
+       t: () => sm,
```

#### 123. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1030` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1030) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1030)

```diff
-     var sw = xw(8516);
+     var dm = Um(8564);
```

#### 124. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1039` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1039) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1039)

```diff
-       ow = null !== ww && void 0 !== ww ? ww : Kw
+       Am = null !== mm && void 0 !== mm ? mm : xm
```

#### 125. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1163` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1163) · [Before (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1163)

```diff
-   42985: (ww, dw, xw) => {
+   43265: (mm, Hm, Um) => {
```

#### 126. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1166` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1166) · [Before (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1166)

```diff
-       f: () => ow
+       g: () => Am
```

#### 127. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1168` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1168) · [Before (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1168)

```diff
-     var sw = xw(42305);
+     var dm = Um(42539);
```

#### 128. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1177-L1178` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1177-L1178) · [Before (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1177-L1178)

```diff
-       if (void 0 === (null === ww || void 0 === ww ? void 0 : ww.IG)) return null;
-       if ((0, sw.k)(ww)) return !1;
+       if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.xW)) return null;
+       if ((0, dm.i)(mm)) return !1;
```

#### 129. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1180` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1180) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1180)

```diff
-         return ww.IG()
+         return mm.xW()
```

#### 130. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1182` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1182) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1182)

```diff
-         return (0, sw.n)(ww, dw), !1
+         return (0, dm.j)(mm, Hm), !1
```

#### 131. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1186` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1186) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1186)

```diff
-   8535: (ww, dw, xw) => {
+   8588: (mm, Hm, Um) => {
```

#### 132. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1188) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1188)

```diff
-       d: () => Kw,
+       e: () => xm,
```

#### 133. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1190-L1192` → after: `L1190-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1190-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1190-L1192) · [Before (L1190-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1190-L1192)

```diff
-       h: () => vw,
-       l: () => sw,
-       m: () => Ow
+       j: () => Dm,
+       k: () => dm,
+       l: () => Bm
```

#### 134. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1467` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1467) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1467)

```diff
-   44528: (ww, dw, xw) => {
+   44808: (mm, Hm, Um) => {
```

#### 135. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1469-L1471` → after: `L1469-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1469-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1469-L1471) · [Before (L1469-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1469-L1471)

```diff
-       b: () => vw,
-       c: () => ow,
-       g: () => Kw
+       e: () => Dm,
+       f: () => Am,
+       j: () => xm
```

#### 136. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1488` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1488) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1488)

```diff
-   44332: (ww, dw, xw) => {
+   44627: (mm, Hm, Um) => {
```

#### 137. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1490` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1490) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1490)

```diff
-       b: () => vw
+       c: () => Dm
```

#### 138. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1492-L1493` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1492-L1493) · [Before (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1492-L1493)

```diff
-     var sw = xw(4964),
-       Kw = xw(4968);
+     var dm = Um(4938),
+       xm = Um(4943);
```

#### 139. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1501` → after: `L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1501) · [Before (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1501)

```diff
-       (0, Kw.s)(sw.i.PointerLock, sw.l.Releasing, 0, 0, 0), ww()
+       (0, xm.m)(dm.j.PointerLock, dm.l.Releasing, 0, 0, 0), mm()
```

#### 140. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1504` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1504) · [Before (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1504)

```diff
-   42862: (ww, dw, xw) => {
+   43141: (mm, Hm, Um) => {
```

#### 141. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1506-L1510` → after: `L1506-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1506-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1506-L1510) · [Before (L1506-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1506-L1510)

```diff
-       b: () => mw,
-       c: () => bw,
-       d: () => Yw,
-       g: () => Iw,
-       k: () => Hw
+       e: () => am,
+       h: () => bm,
+       k: () => Rm,
+       m: () => pm,
+       n: () => hm
```

#### 142. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1513-L1516` → after: `L1513-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1513-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1513-L1516) · [Before (L1513-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1513-L1516)

```diff
-       Kw = xw(4964),
-       ow = xw(4968),
-       vw = xw(4975),
-       Ow = xw(5132),
+       xm = Um(4938),
+       Am = Um(4943),
+       Dm = Um(4947),
+       Bm = Um(5096),
```

#### 143. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1523` → after: `L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1523) · [Before (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1523)

```diff
-       const xw = (0, ow.s)(Kw.i.Joystick, 0, ww, dw, 0);
+       const Um = (0, Am.m)(xm.j.Joystick, 0, mm, Hm, 0);
```

#### 144. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1555` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1555) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1555)

```diff
-       return document.documentElement.classList.contains(Ow.n)
+       return document.documentElement.classList.contains(Bm.o)
```

#### 145. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1619` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1619) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1619)

```diff
-         if (!dw) return void this.write(Kw.i.TouchZone, ww, 0, 0, 0);
+         if (!Hm) return void this.write(xm.j.TouchZone, mm, 0, 0, 0);
```

#### 146. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1624` → after: `L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1624) · [Before (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1624)

```diff
-         this.write(Kw.i.TouchZone, ww, ow.x - this.canvasLeft, ow.y - this.canvasTop, nw(xw.width, xw.height));
+         this.write(xm.j.TouchZone, mm, Am.x - this.canvasLeft, Am.y - this.canvasTop, Nm(Um.width, Um.height));
```

#### 147. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1626` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1626) · [Before (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1626)

```diff
-         this.write(Kw.i.TouchZone, 256 | ww, 0, 0, vw ? nw(vw.width, vw.height) : 0)
+         this.write(xm.j.TouchZone, 256 | mm, 0, 0, Dm ? Nm(Dm.width, Dm.height) : 0)
```

#### 148. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1630` → after: `L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1630) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1630)

```diff
-           xw = sw.c.get("worldPanelHud");
+           Um = dm.d.get("worldPanelHud");
```

#### 149. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1638-L1639` → after: `L1638-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1638-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1638-L1639) · [Before (L1638-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1638-L1639)

```diff
-     }(ow.s);
-     (0, Ww.q)(Ow.d, (() => {
+     }(Am.m);
+     (0, Pm.p)(Bm.f, (() => {
```

#### 150. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1643)

```diff
-   8301: (ww, dw, xw) => {
+   8343: (mm, Hm, Um) => {
```

#### 151. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1645-L1646` → after: `L1645-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1645-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1645-L1646) · [Before (L1645-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1645-L1646)

```diff
-       d: () => Ow,
-       f: () => vw,
+       e: () => Bm,
+       i: () => Dm,
```

#### 152. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1649-L1650` → after: `L1649-L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1649-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1649-L1650) · [Before (L1649-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1649-L1650)

```diff
-     var sw = xw(4964),
-       Kw = xw(4968);
+     var dm = Um(4938),
+       xm = Um(4943);
```

#### 153. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1661` → after: `L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1661) · [Before (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1661)

```diff
-           Kw !== dw && (dw = Kw, ww(sw.i.UiCapture, sw.v.Keyboard, 0, 0, Kw ? sw.v.Keyboard : 0))
+           xm !== Hm && (Hm = xm, mm(dm.j.UiCapture, dm.z.Keyboard, 0, 0, xm ? dm.z.Keyboard : 0))
```

#### 154. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1685` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1685) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1685)

```diff
-       Ww.set(sw, (null !== (xw = Ww.get(sw)) && void 0 !== xw ? xw : 0) & ~ww | dw & ww);
+       Pm.set(dm, (null !== (Um = Pm.get(dm)) && void 0 !== Um ? Um : 0) & ~mm | Hm & mm);
```

#### 155. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1688` → after: `L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1688) · [Before (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1688)

```diff
-       return (0, Kw.x)(ww, ow & ww)
+       return (0, xm.r)(mm, Am & mm)
```

#### 156. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1691` → after: `L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1691) · [Before (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1691)

```diff
-   44623: (ww, dw, xw) => {
+   44895: (mm, Hm, Um) => {
```

#### 157. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1696-L1703` → after: `L1696-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1696-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1696-L1703) · [Before (L1696-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1696-L1703)

```diff
-     var sw = xw(44628),
-       Kw = xw(2529),
-       ow = xw(952),
-       vw = xw(2488),
-       Ow = xw(2670),
-       Ww = xw(1584),
-       Sw = xw(879),
-       Cw = xw(1481);
+     var dm = Um(44899),
+       xm = Um(2388),
+       Am = Um(911),
+       Dm = Um(2347),
+       Bm = Um(2538),
+       Pm = Um(1478),
+       Lm = Um(843),
+       Fm = Um(1385);
```

#### 158. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1707)

```diff
-       } = await (0, Cw.postJsonWithMetricsCookiesAndJsonResponse)(`${Ww.clientSideServerUrls.indexUrl}/index/app-attestation`, dw, {
+       } = await (0, Fm.postJsonWithMetricsCookiesAndJsonResponse)(`${Pm.clientSideServerUrls.indexUrl}/index/app-attestation`, Hm, {
```

#### 159. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1725` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1725) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1725)

```diff
-         } = await (0, Ow.c)();
+         } = await (0, Bm.b)();
```

#### 160. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1730` → after: `L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1730) · [Before (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1730)

```diff
-         return dw instanceof Kw.e && "failed" === dw.code ? (console.warn("The app couldn't get an App Check token:", dw), ww.markAppAttestationTried()) : console.error("Failed to attest the app:", dw), !1
+         return Hm instanceof xm.c && "failed" === Hm.code ? (console.warn("The app couldn't get an App Check token:", Hm), mm.markAppAttestationTried()) : console.error("Failed to attest the app:", Hm), !1
```

#### 161. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1735` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1735) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1735)

```diff
-         return "object" === typeof ww && null !== ww && ww.code === ow.b.VpnIp.code
+         return "object" === typeof mm && null !== mm && mm.code === Am.d.VpnIp.code
```

#### 162. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1740-L1742` → after: `L1740-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1740-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1740-L1742) · [Before (L1740-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1740-L1742)

```diff
-     var Dw = xw(42745),
-       Yw = xw(42291),
-       tw = xw(42479);
+     var km = Um(43025),
+       Rm = Um(42521),
+       lm = Um(42729);
```

#### 163. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1749` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1749) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1749)

```diff
-         throw console.error("[bloxd-wasm-client] could not get a traffic code", Cw), new tw.u(Cw)
+         throw console.error("[bloxd-wasm-client] could not get a traffic code", Fm), new lm.z(Fm)
```

#### 164. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1755` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1755) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1755)

```diff
-         const dw = (0, Dw.g)(ww, ow, vw, Kw, (ww => {
+         const Hm = (0, km.d)(mm, Am, Dm, xm, (mm => {
```

#### 165. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1760` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1760) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1760)

```diff
-         const Ow = (0, Yw.P)();
+         const Bm = (0, Rm.T)();
```

#### 166. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1779` → after: `L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1779) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1779)

```diff
-   44806: (ww, dw, xw) => {
+   45091: (mm, Hm, Um) => {
```

#### 167. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1781) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1781)

```diff
-       c: () => Dw,
+       d: () => km,
```

#### 168. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1786-L1790` → after: `L1786-L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1786-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1786-L1790) · [Before (L1786-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1786-L1790)

```diff
-     var sw = xw(6545),
-       Kw = xw(39794),
-       ow = xw(6531),
-       vw = xw(44674),
-       Ow = xw(42522);
+     var dm = Um(6582),
+       xm = Um(39942),
+       Am = Um(6553),
+       Dm = Um(44969),
+       Bm = Um(42777);
```

#### 169. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1801` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1801) · [Before (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1801)

```diff
-       return null !== (ww = null === (dw = Ww) || void 0 === dw ? void 0 : dw.footprint()) && void 0 !== ww ? ww : null
+       return null !== (mm = null === (Hm = Pm) || void 0 === Hm ? void 0 : Hm.footprint()) && void 0 !== mm ? mm : null
```

#### 170. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1810` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1810) · [Before (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1810)

```diff
-       return Cw ??= new Ow.c((0, ow.n)(), {
+       return Fm ??= new Bm.d((0, Am.l)(), {
```

#### 171. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1812` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1812) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1812)

```diff
-           const ww = (0, sw.c)();
+           const mm = (0, dm.d)();
```

#### 172. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1826` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1826) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1826)

```diff
-           return null === ww || null === Sw ? null : Sw + (0, ow.l)() - ww
+           return null === mm || null === Lm ? null : Lm + (0, Am.k)() - mm
```

#### 173. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1830` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1830) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1830)

```diff
-           return null !== (ww = null === (dw = Ww) || void 0 === dw ? void 0 : dw.sheds()) && void 0 !== ww ? ww : 0
+           return null !== (mm = null === (Hm = Pm) || void 0 === Hm ? void 0 : Hm.sheds()) && void 0 !== mm ? mm : 0
```

#### 174. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1832` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1832) · [Before (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1832)

```diff
-         reachable: Kw.g
+         reachable: xm.f
```

#### 175. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1843` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1843) · [Before (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1843)

```diff
-         null !== ww && (0, vw.q)(ww)
+         null !== mm && (0, Dm.m)(mm)
```

#### 176. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1845` → after: `L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1845) · [Before (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1845)

```diff
-         console.info(`[bloxd-wasm-client] first-play ramp: ${ww}`)
+         console.info(`[bloxd-wasm-client] first-play ramp: ${mm}`)
```

#### 177. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1849` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1849) · [Before (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1849)

```diff
-   8763: (ww, dw, xw) => {
+   8830: (mm, Hm, Um) => {
```

#### 178. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1861-L1864` → after: `L1861-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1861-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1861-L1864) · [Before (L1861-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1861-L1864)

```diff
-         textureOverrides: null !== (dw = ww.textureOverrides) && void 0 !== dw ? dw : {},
-         modelOverrides: null !== (xw = ww.modelOverrides) && void 0 !== xw ? xw : {},
-         skyBoxes: null !== (sw = ww.skyBoxes) && void 0 !== sw ? sw : {},
-         customCss: null !== (Kw = ww.customCss) && void 0 !== Kw ? Kw : {
+         textureOverrides: null !== (Hm = mm.textureOverrides) && void 0 !== Hm ? Hm : {},
+         modelOverrides: null !== (Um = mm.modelOverrides) && void 0 !== Um ? Um : {},
+         skyBoxes: null !== (dm = mm.skyBoxes) && void 0 !== dm ? dm : {},
+         customCss: null !== (xm = mm.customCss) && void 0 !== xm ? xm : {
```

#### 179. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1868` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1868) · [Before (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1868)

```diff
-         animations: null !== (ow = ww.animations) && void 0 !== ow ? ow : {}
+         animations: null !== (Am = mm.animations) && void 0 !== Am ? Am : {}
```

#### 180. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1881-L1882` → after: `L1881-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1881-L1882) · [Before (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1881-L1882)

```diff
-       d: () => Kw,
-       e: () => sw
+       e: () => xm,
+       f: () => dm
```

#### 181. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1885` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1885) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1885)

```diff
-   44672: (ww, dw, xw) => {
+   44964: (mm, Hm, Um) => {
```

#### 182. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1887-L1888` → after: `L1887-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1887-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1887-L1888) · [Before (L1887-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1887-L1888)

```diff
-       e: () => Pw,
-       f: () => fw,
+       c: () => Km,
+       g: () => cm,
```

#### 183. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1891` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1891) · [Before (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1891)

```diff
-       r: () => Mw
+       q: () => Im
```

#### 184. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1893-L1901` → after: `L1893-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1893-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1893-L1901) · [Before (L1893-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1893-L1901)

```diff
-     var sw = xw(10241),
-       Kw = xw(1693),
-       ow = xw(2536),
-       vw = xw(1600),
-       Ow = xw(44611),
-       Ww = xw(10236),
-       Sw = xw(42489),
-       Cw = xw(42479),
-       Hw = xw(858);
+     var dm = Um(10313),
+       xm = Um(1603),
+       Am = Um(2400),
+       Dm = Um(1493),
+       Bm = Um(44890),
+       Pm = Um(10306),
+       Lm = Um(42741),
+       Fm = Um(42729),
+       hm = Um(825);
```

#### 185. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1925` → after: `L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1925) · [Before (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1925)

```diff
-       return `${sw?"https":"http"}://${Kw}${ow}/matchmake/${dw}/${encodeURIComponent(xw)}${vw?`?${vw}`:""}`
+       return `${dm?"https":"http"}://${xm}${Am}/matchmake/${Hm}/${encodeURIComponent(Um)}${Dm?`?${Dm}`:""}`
```

#### 186. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1930-L1931` → after: `L1930-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1930-L1931) · [Before (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1930-L1931)

```diff
-       const sw = null !== (xw = dw.protocol) && void 0 !== xw ? xw : "ws";
-       if ("ws" !== sw) throw new Error(`seat reservation asks for the ${sw} transport`);
+       const dm = null !== (Um = Hm.protocol) && void 0 !== Um ? Um : "ws";
+       if ("ws" !== dm) throw new Error(`seat reservation asks for the ${dm} transport`);
```

#### 187. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1939` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1939) · [Before (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1939)

```diff
-       return `${Kw?"wss":"ws"}://${dw.room.publicAddress||`${ow}${vw}`}/${dw.room.processId}/${dw.room.roomId}?${Ww.toString()}`
+       return `${xm?"wss":"ws"}://${Hm.room.publicAddress||`${Am}${Dm}`}/${Hm.room.processId}/${Hm.room.roomId}?${Pm.toString()}`
```

#### 188. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1944-L1947` → after: `L1944-L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1944-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1944-L1947) · [Before (L1944-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1944-L1947)

```diff
-       const Yw = null !== (Sw = bw.sleep) && void 0 !== Sw ? Sw : ow.e,
-         Mw = new vw.d(bw.signal),
-         nw = new Ww.e((() => {
-           (0, vw.i)(Mw.controller, new Ww.h("seat"))
+       const Rm = null !== (Lm = bm.sleep) && void 0 !== Lm ? Lm : Am.c,
+         Im = new Dm.e(bm.signal),
+         Nm = new Pm.c((() => {
+           (0, Dm.l)(Im.controller, new Pm.d("seat"))
```

#### 189. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1953` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1953) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1953)

```diff
-         const ow = await (0, Ow.g)((() => async function(ww, dw, xw, ow) {
+         const Am = await (0, Bm.f)((() => async function(mm, Hm, Um, Am) {
```

#### 190. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1962` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1962) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1962)

```diff
-             return (0, sw.k)(new URL(ww).hostname) ? "no_cookies" === Hw.c.seat_no_cookies_v1 ? {
+             return (0, dm.r)(new URL(mm).hostname) ? "no_cookies" === hm.d.seat_no_cookies_v1 ? {
```

#### 191. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1976` → after: `L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1976) · [Before (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1976)

```diff
-             if (sw > 0) await Sw(null !== (yw = Dw[sw - 1]) && void 0 !== yw ? yw : 1500, Ww);
+             if (dm > 0) await Lm(null !== (Qm = km[dm - 1]) && void 0 !== Qm ? Qm : 1500, Pm);
```

#### 192. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1978` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1978) · [Before (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1978)

```diff
-             (0, vw.p)(Ww), (0, Kw.bb)("wasm_seat_asked", performance.now(), nw);
+             (0, Dm.A)(Pm), (0, xm.eb)("wasm_seat_asked", performance.now(), Nm);
```

#### 193. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1982` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1982) · [Before (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1982)

```diff
-               (0, vw.p)(Ww), Pw = Vw(Ew);
+               (0, Dm.A)(Pm), Km = sm(qm);
```

#### 194. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1993-L1994` → after: `L1993-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1993-L1994) · [Before (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1993-L1994)

```diff
-               if (dw.ok && null !== xw && Jw(xw)) return (0, Kw.bb)("wasm_seat_answered", performance.now(), nw), xw;
-               Pw = new Cw.t(`seat request answered HTTP ${dw.status}${null===xw?" without JSON":" without a seat"}`, !1, void 0, dw.status)
+               if (Hm.ok && null !== Um && Xm(Um)) return (0, xm.eb)("wasm_seat_answered", performance.now(), Nm), Um;
+               Km = new Fm.x(`seat request answered HTTP ${Hm.status}${null===Um?" without JSON":" without a seat"}`, !1, void 0, Hm.status)
```

#### 195. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1997` → after: `L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L1997) · [Before (L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L1997)

```diff
-           throw null !== (Ow = Pw) && void 0 !== Ow ? Ow : new Cw.t("seat request made no attempt", !1)
+           throw null !== (Bm = Km) && void 0 !== Bm ? Bm : new Fm.x("seat request made no attempt", !1)
```

#### 196. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2010` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2010) · [Before (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2010)

```diff
-       return new Cw.t(ww instanceof Error ? ww.message : String(ww), !0, ww)
+       return new Fm.x(mm instanceof Error ? mm.message : String(mm), !0, mm)
```

#### 197. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2016` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2016) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2016)

```diff
-       } = sw, Ow = null !== (Kw = sw.fetch) && void 0 !== Kw ? Kw : fetch, Ww = await Ow(ww, {
+       } = dm, Bm = null !== (xm = dm.fetch) && void 0 !== xm ? xm : fetch, Pm = await Bm(mm, {
```

#### 198. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2033` → after: `L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2033) · [Before (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2033)

```diff
-             answer: "object" === typeof dw && null !== dw ? dw : null,
+             answer: "object" === typeof Hm && null !== Hm ? Hm : null,
```

#### 199. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2047` → after: `L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2047) · [Before (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2047)

```diff
-       return (0, vw.p)(ow), {
+       return (0, Dm.A)(Am), {
```

#### 200. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2056) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2056)

```diff
-       return new Cw.n(ww, "number" === typeof(null === dw || void 0 === dw ? void 0 : dw.code) ? dw.code : 0, (0, Sw.j)(ww).text)
+       return new Fm.l(mm, "number" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.code) ? Hm.code : 0, (0, Lm.p)(mm).text)
```

#### 201. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2072` → after: `L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2072) · [Before (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2072)

```diff
-       }), !0 === Kw.sharesQuestionConnection && (0, sw.k)(Yw(ww).host) ? "omit" : "include", Kw);
+       }), !0 === xm.sharesQuestionConnection && (0, dm.r)(Rm(mm).host) ? "omit" : "include", xm);
```

#### 202. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2076` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2076) · [Before (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2076)

```diff
-         throw new Pw(`the seat's reconnect was refused: ${null!==Ow&&void 0!==Ow?Ow:`HTTP ${ow.status}`}`, null !== ww && void 0 !== ww ? ww : ow.status, null !== ww)
+         throw new Km(`the seat's reconnect was refused: ${null!==Bm&&void 0!==Bm?Bm:`HTTP ${Am.status}`}`, null !== mm && void 0 !== mm ? mm : Am.status, null !== mm)
```

#### 203. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2098` → after: `L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2098) · [Before (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2098)

```diff
-   8761: (ww, dw, xw) => {
+   8826: (mm, Hm, Um) => {
```

#### 204. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2101) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2101)

```diff
-       f: () => Ow
+       g: () => Bm
```

#### 205. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2103-L2104` → after: `L2103-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2103-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2103-L2104) · [Before (L2103-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2103-L2104)

```diff
-     var sw = xw(3246),
-       Kw = xw(8763);
+     var dm = Um(3181),
+       xm = Um(8830);
```

#### 206. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2109` → after: `L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2109) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2109)

```diff
-         pack: ww.metaData.id === sw.c ? null : ww
+         pack: mm.metaData.id === dm.e ? null : mm
```

#### 207. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2114` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2114) · [Before (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2114)

```diff
-       return !(null === ow || !(0, Kw.e)(ow.pack, ww)) && (ow = null, !0)
+       return !(null === Am || !(0, xm.f)(Am.pack, mm)) && (Am = null, !0)
```

#### 208. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2117)

```diff
-   42149: (ww, dw, xw) => {
+   42386: (mm, Hm, Um) => {
```

#### 209. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2119` → after: `L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2119) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2119)

```diff
-       e: () => sw
+       c: () => dm
```

#### 210. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2128` → after: `L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2128) · [Before (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2128)

```diff
-   44824: (ww, dw, xw) => {
+   45107: (mm, Hm, Um) => {
```

#### 211. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2130` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2130) · [Before (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2130)

```diff
-       b: () => Kw,
+       e: () => xm,
```

#### 212. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2136` → after: `L2136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2136) · [Before (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2136)

```diff
-   44596: (ww, dw, xw) => {
+   44875: (mm, Hm, Um) => {
```

#### 213. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2147-L2151` → after: `L2147-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2147-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2147-L2151) · [Before (L2147-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2147-L2151)

```diff
-     var sw = xw(952),
-       Kw = xw(1612),
-       ow = xw(456),
-       vw = xw(44600),
-       Ow = xw(2826),
+     var dm = Um(911),
+       xm = Um(1506),
+       Am = Um(454),
+       Dm = Um(44879),
+       Bm = Um(2704),
```

#### 214. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2153-L2165` → after: `L2153-L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2153-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2153-L2165) · [Before (L2153-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2153-L2165)

```diff
-       Sw = xw(7602),
-       Cw = xw(7961),
-       Hw = xw(1838),
-       bw = xw(2543),
-       mw = xw(1847),
-       Dw = xw(10839),
-       Yw = xw(1693),
-       tw = xw(13752),
-       Mw = xw(946),
-       nw = xw(1696),
-       Vw = xw(7465),
-       Iw = xw(2703),
-       Nw = xw(6354);
+       Lm = Um(7614),
+       Fm = Um(7971),
+       hm = Um(1748),
+       bm = Um(2404),
+       am = Um(1762),
+       km = Um(10930),
+       Rm = Um(1603),
+       lm = Um(13869),
+       Im = Um(906),
+       Nm = Um(1607),
+       sm = Um(7469),
+       pm = Um(2573),
+       Mm = Um(6355);
```

#### 215. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2184` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2184) · [Before (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2184)

```diff
-       return null !== (dw = Mw.f.find((ww => ww === xw))) && void 0 !== dw ? dw : "other"
+       return null !== (Hm = Im.h.find((mm => mm === Um))) && void 0 !== Hm ? Hm : "other"
```

#### 216. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2202` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2202) · [Before (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2202)

```diff
-         loadMs: Math.round(Math.max(0, (null !== (dw = yw) && void 0 !== dw ? dw : xw) - xw)),
+         loadMs: Math.round(Math.max(0, (null !== (Hm = Qm) && void 0 !== Hm ? Hm : Um) - Um)),
```

#### 217. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2207` → after: `L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2207) · [Before (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2207)

```diff
-         deviceMemory: (0, Vw.j)()
+         deviceMemory: (0, sm.g)()
```

#### 218. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2216)

```diff
-       null !== yw && null !== pw && (0, Yw.bb)("wasm_loaded", yw, `${pw}:${(0,Vw.j)()}`)
+       null !== Qm && null !== tm && (0, Rm.eb)("wasm_loaded", Qm, `${tm}:${(0,sm.g)()}`)
```

#### 219. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2220` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2220) · [Before (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2220)

```diff
-         Iw.e.markAdmissionAwaited()
+         pm.c.markAdmissionAwaited()
```

#### 220. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2223` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2223) · [Before (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2223)

```diff
-         Iw.e.markJoinAdEnded()
+         pm.c.markJoinAdEnded()
```

#### 221. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2226` → after: `L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2226) · [Before (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2226)

```diff
-         Iw.e.markAdmitted()
+         pm.c.markAdmitted()
```

#### 222. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2229-L2250` → after: `L2229-L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2229-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2229-L2250) · [Before (L2229-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2229-L2250)

```diff
-     var Qw = xw(44609),
-       Rw = xw(486),
-       zw = xw(879),
-       ew = xw(30);
-     var Gw = xw(42750),
-       Fw = xw(2100),
-       Zw = xw(44611),
-       Xw = xw(13707),
-       Bw = xw(10236),
-       Lw = xw(43340),
-       gw = xw(44615),
-       wd = xw(42489),
-       dd = xw(42468),
-       xd = xw(7864),
-       sd = xw(42479),
-       Kd = xw(42485),
- ... (6 more removed lines; see GitHub link above)
+     var gm = Um(44886),
+       ym = Um(483),
+       Em = Um(843),
+       Vm = Um(25);
+     var Wm = Um(43027),
+       Om = Um(1988),
+       fm = Um(44890),
+       Gm = Um(13827),
+       wm = Um(10306),
+       Ym = Um(43633),
+       im = Um(44893),
+       mH = Um(42741),
+       HH = Um(42722),
+       UH = Um(7881),
+       dH = Um(42729),
+       xH = Um(42736),
+ ... (6 more added lines; see GitHub link above)
```

#### 223. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2252` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2252) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2252)

```diff
-       cO: () => (0, vd.e)(),
+       HB: () => (0, DH.e)(),
```

#### 224. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2257-L2260` → after: `L2257-L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2257-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2257-L2260) · [Before (L2257-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2257-L2260)

```diff
-       emitReplaced: () => (0, Ww.d)(),
-       confirmMesh: () => (0, Sd.e)(),
-       decodeReplaced: () => (0, Sd.d)(),
-       confirmMeshHitStack: () => (0, Sd.h)()
+       emitReplaced: () => (0, Pm.b)(),
+       confirmMesh: () => (0, LH.h)(),
+       decodeReplaced: () => (0, LH.e)(),
+       confirmMeshHitStack: () => (0, LH.l)()
```

#### 225. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2262-L2263` → after: `L2262-L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2262-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2262-L2263) · [Before (L2262-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2262-L2263)

```diff
-     var bd = xw(42491),
-       md = xw(44632);
+     var bH = Um(42747),
+       aH = Um(44901);
```

#### 226. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2265-L2270` → after: `L2265-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2265-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2265-L2270) · [Before (L2265-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2265-L2270)

```diff
-       Yd = xw(2831),
-       td = xw(2805),
-       cd = xw(2880),
-       Md = xw(1567),
-       nd = xw(1619),
-       Vd = xw(42263);
+       RH = Um(2711),
+       lH = Um(2672),
+       IH = Um(2764),
+       NH = Um(1471),
+       sH = Um(1511),
+       pH = Um(42488);
```

#### 227. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2279` → after: `L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2279) · [Before (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2279)

```diff
-           translate: (ww, dw) => (0, Md.C)(Id(), ww, dw),
+           translate: (mm, Hm) => (0, NH.B)(MH(), mm, Hm),
```

#### 228. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2281-L2282` → after: `L2281-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2281-L2282) · [Before (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2281-L2282)

```diff
-             const dw = (0, td.s)(ww, Dd.c.get("isTouchScreen"));
-             return null !== dw ? (0, Md.D)(Id(), dw.translationKey, dw.params) : (0, td.l)((0, td.o)(ww))
+             const Hm = (0, lH.t)(mm, kH.d.get("isTouchScreen"));
+             return null !== Hm ? (0, NH.F)(MH(), Hm.translationKey, Hm.params) : (0, lH.m)((0, lH.p)(mm))
```

#### 229. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2284` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2284) · [Before (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2284)

```diff
-           socialBadge: cd.i,
+           socialBadge: IH.h,
```

#### 230. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2286` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2286) · [Before (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2286)

```diff
-           loadsFontRest: (0, Vd.b)(Id())
+           loadsFontRest: (0, pH.e)(MH())
```

#### 231. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2292` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2292) · [Before (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2292)

```diff
-         (0, Md.p)(ww).then((() => {
+         (0, NH.o)(mm).then((() => {
```

#### 232. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2296` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2296) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2296)

```diff
-       let Kw = (0, cd.m)();
+       let xm = (0, IH.i)();
```

#### 233. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2298` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2298) · [Before (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2298)

```diff
-       const ow = [(0, nd.i)((() => {
+       const Am = [(0, sH.g)((() => {
```

#### 234. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2300-L2301` → after: `L2300-L2301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2300-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2300-L2301) · [Before (L2300-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2300-L2301)

```diff
-       })), (0, Ww.q)("customBindingsChanged", dw), (0, Ww.q)("appManagerUpdated|isTouchScreen", dw), (0, cd.c)((() => {
-         const ww = (0, cd.m)();
+       })), (0, Pm.p)("customBindingsChanged", Hm), (0, Pm.p)("appManagerUpdated|isTouchScreen", Hm), (0, IH.c)((() => {
+         const mm = (0, IH.i)();
```

#### 235. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2309-L2312` → after: `L2309-L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2309-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2309-L2312) · [Before (L2309-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2309-L2312)

```diff
-     var Pd = xw(1664),
-       yd = xw(1576),
-       Ed = xw(44332),
-       fd = xw(42558);
+     var QH = Um(1559),
+       qH = Um(1473),
+       cH = Um(44627),
+       vH = Um(42812);
```

#### 236. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2369` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2369) · [Before (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2369)

```diff
-         const [Kw, ow] = ww.split(":"), vw = null !== (dw = null === (xw = Jd[Kw]) || void 0 === xw ? void 0 : xw[ow]) && void 0 !== dw ? dw : ww;
+         const [xm, Am] = mm.split(":"), Dm = null !== (Hm = null === (Um = XH[xm]) || void 0 === Um ? void 0 : Um[Am]) && void 0 !== Hm ? Hm : mm;
```

#### 237. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2372` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2372) · [Before (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2372)

```diff
-           return null !== (xw = sw[dw]) && void 0 !== xw ? xw : ww
+           return null !== (Um = dm[Hm]) && void 0 !== Um ? Um : mm
```

#### 238. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2396-L2397` → after: `L2396-L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2396-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2396-L2397) · [Before (L2396-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2396-L2397)

```diff
-       (0, Ed.b)(), jd++;
-       const xw = `failureScreen-${jd}`,
+       (0, cH.c)(), nH++;
+       const Um = `failureScreen-${nH}`,
```

#### 239. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2399` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2399) · [Before (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2399)

```diff
-       sw.className = "GenericPopup", sw.style.cssText = "position:relative;z-index:100", sw.setAttribute("role", "alertdialog"), sw.setAttribute("aria-modal", "true"), sw.setAttribute("aria-labelledby", `${xw}-title`), sw.setAttribute("aria-describedby", `${xw}-help`);
+       dm.className = "GenericPopup", dm.style.cssText = "position:relative;z-index:100", dm.setAttribute("role", "alertdialog"), dm.setAttribute("aria-modal", "true"), dm.setAttribute("aria-labelledby", `${Um}-title`), dm.setAttribute("aria-describedby", `${Um}-help`);
```

#### 240. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2405` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2405) · [Before (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2405)

```diff
-       Ow.id = `${xw}-title`, Ow.textContent = Td(ww.title);
+       Bm.id = `${Um}-title`, Bm.textContent = jH(mm.title);
```

#### 241. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2407-L2408` → after: `L2407-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2407-L2408) · [Before (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2407-L2408)

```diff
-       Ww.id = `${xw}-help`;
-       const Sw = void 0 === ww.note ? "" : `\n${Td(ww.note)}`;
+       Pm.id = `${Um}-help`;
+       const Lm = void 0 === mm.note ? "" : `\n${jH(mm.note)}`;
```

#### 242. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2411` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2411) · [Before (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2411)

```diff
-         ww.href = fd.e, ww.target = "_blank", ww.rel = "noreferrer", ww.setAttribute("data-pad-mouse-only", "true"), ww.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", ww.textContent = Td("wasmScreens:reportOnDis … [truncated]
+         mm.href = vH.c, mm.target = "_blank", mm.rel = "noreferrer", mm.setAttribute("data-pad-mouse-only", "true"), mm.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", mm.textContent = jH("wasmScreens:reportOnDis … [truncated]
```

#### 243. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2416-L2417` → after: `L2416-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2416-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2416-L2417) · [Before (L2416-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2416-L2417)

```diff
-       Hw || (Kw.style.cssText = Ud.background, ow.style.cssText += `;${Ud.panel}`, vw.style.cssText = Ud.content, Ow.style.cssText = Ud.title, Ww.style.cssText += `;${Ud.help}`, Cw.style.cssText = Ud.buttons);
-       const bw = (0, Pd.p)({
+       hm || (xm.style.cssText = ZH.background, Am.style.cssText += `;${ZH.panel}`, Dm.style.cssText = ZH.content, Bm.style.cssText = ZH.title, Pm.style.cssText += `;${ZH.help}`, Fm.style.cssText = ZH.buttons);
+       const bm = (0, QH.o)({
```

#### 244. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2426` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2426) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2426)

```diff
-           Ww.style.setProperty("-webkit-mask-image", ww ? Ad : ""), Ww.style.setProperty("mask-image", ww ? Ad : "")
+           Pm.style.setProperty("-webkit-mask-image", mm ? CH : ""), Pm.style.setProperty("mask-image", mm ? CH : "")
```

#### 245. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2443-L2444` → after: `L2443-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2443-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2443-L2444) · [Before (L2443-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2443-L2444)

```diff
-           const xw = hd("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${dw?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, Cw);
-           xw.type = "button", xw.setAttribute(dw ? "data-pad-default-focus" : "data-pad-destructive", "true"), Hw || (xw.style.cssText = `${Ud.button};${dw?Ud.confirm:Ud.cancel}`), hd("div", "ButtonClip", xw), hd("div", "ButtonBody", xw).textContent = Td(ww), xw.addEventListener( … [truncated]
+           const Um = oH("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${Hm?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, Fm);
+           Um.type = "button", Um.setAttribute(Hm ? "data-pad-default-focus" : "data-pad-destructive", "true"), hm || (Um.style.cssText = `${ZH.button};${Hm?ZH.confirm:ZH.cancel}`), oH("div", "ButtonClip", Um), oH("div", "ButtonBody", Um).textContent = jH(mm), Um.addEventListener( … [truncated]
```

#### 246. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2451-L2457` → after: `L2451-L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2451-L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2451-L2457) · [Before (L2451-L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2451-L2457)

```diff
-     var ud = xw(13704),
-       rd = xw(483),
-       ld = xw(156),
-       kd = xw(2858),
-       Qd = xw(4179),
-       Rd = xw(44588),
-       zd = xw(4181);
+     var JH = Um(13820),
+       uH = Um(478),
+       TH = Um(144),
+       eH = Um(2734),
+       SH = Um(4159),
+       rH = Um(44873),
+       gH = Um(4164);
```

#### 247. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2461` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2461) · [Before (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2461)

```diff
-       const ww = () => (0, Qd.w)();
+       const mm = () => (0, SH.D)();
```

#### 248. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2463-L2465` → after: `L2463-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2463-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2463-L2465) · [Before (L2463-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2463-L2465)

```diff
-         memoryBytes: () => (0, Qd.p)().buffer.byteLength,
-         reserveUpFront: dw => ww().om(dw),
-         reserveAhead: dw => ww().Km(dw),
+         memoryBytes: () => (0, SH.s)().buffer.byteLength,
+         reserveUpFront: Hm => mm().fb(Hm),
+         reserveAhead: Hm => mm().Ob(Hm),
```

#### 249. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2467` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2467) · [Before (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2467)

```diff
-           ww().Om(dw)
+           mm().Gb(Hm)
```

#### 250. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2469) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2469)

```diff
-         lowWater: () => ed[ww().sm()] ?? "none",
+         lowWater: () => yH[mm().Wb()] ?? "none",
```

#### 251. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2471` → after: `L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2471) · [Before (L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2471)

```diff
-           const dw = new Uint32Array((0, Qd.p)().buffer, ww, 17),
+           const Hm = new Uint32Array((0, SH.s)().buffer, mm, 17),
```

#### 252. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2492-L2527` → after: `L2492-L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2492-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2492-L2527) · [Before (L2492-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2492-L2527)

```diff
-         }(ww().Wm()),
-         takeBallast: () => ww().Sm(),
-         takePressure: () => ww().Cm()
-       }
-     }
-     var Fd = xw(8244),
-       Zd = xw(6579);
-     var Xd = xw(44542),
-       Bd = xw(1700),
-       Ld = xw(2675),
-       gd = xw(6380),
-       wx = xw(2849),
-       dx = xw(42795),
-       xx = xw(42755),
-       sx = xw(42757),
-       Kx = xw(6855),
- ... (20 more removed lines; see GitHub link above)
+         }(mm().wb()),
+         takeBallast: () => mm().Yb(),
+         takePressure: () => mm().ib()
+       }
+     }
+     var VH = Um(8276),
+       WH = Um(6631);
+     var OH = Um(44822),
+       fH = Um(1612),
+       GH = Um(2544),
+       wH = Um(6383),
+       YH = Um(2727),
+       iH = Um(43067),
+       mU = Um(43031),
+       HU = Um(43038),
+       UU = Um(6894),
+ ... (20 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2530` → after: `L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2530) · [Before (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2530)

```diff
-     var Jx = xw(44646);
+     var cU = Um(44921);
```

#### 254. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2548` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2548) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2548)

```diff
-     var Tx = xw(7507);
+     var XU = Um(7516);
```

#### 255. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2561-L2564` → after: `L2561-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2561-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2561-L2564) · [Before (L2561-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2561-L2564)

```diff
-     var ix = xw(44648),
-       ax = xw(44570),
-       Ax = xw(42730),
-       jx = xw(858);
+     var jU = Um(44928),
+       ZU = Um(44857),
+       CU = Um(43020),
+       nU = Um(825);
```

#### 256. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2567-L2568` → after: `L2567-L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2567-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2567-L2568) · [Before (L2567-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2567-L2568)

```diff
-       return "any" === dw || "cores" === dw ? dw : null
-     }("undefined" === typeof window ? "" : window.location.search), ux = jx.c.wasm_fill_any_cores_v1, null !== qx ? "any" === qx : "any_cores" === ux);
+       return "any" === Hm || "cores" === Hm ? Hm : null
+     }("undefined" === typeof window ? "" : window.location.search), JU = nU.d.wasm_fill_any_cores_v1, null !== zU ? "any" === zU : "any_cores" === JU);
```

#### 257. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2581-L2582` → after: `L2581-L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2581-L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2581-L2582) · [Before (L2581-L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2581-L2582)

```diff
-           } = (0, ax.b)(), vw = function(ww, dw, xw) {
-             if (!(0, Ax.e)(hx)) return "gate";
+           } = (0, ZU.d)(), Dm = function(mm, Hm, Um) {
+             if (!(0, CU.c)(oU)) return "gate";
```

#### 258. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2591) · [Before (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2591)

```diff
-               result: null !== vw && void 0 !== vw ? vw : "filling"
+               result: null !== Dm && void 0 !== Dm ? Dm : "filling"
```

#### 259. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2593` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2593) · [Before (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2593)

```diff
-             console.info(`${rx} wasm cache fill: downloading ${Kw} module(s) for the HTTP cache, ${sw/1e3} s after playable`);
+             console.info(`${uU} wasm cache fill: downloading ${xm} module(s) for the HTTP cache, ${dm/1e3} s after playable`);
```

#### 260. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2595` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2595) · [Before (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2595)

```diff
-             return void(0, ax.e)().then((dw => {
+             return void(0, ZU.h)().then((Hm => {
```

#### 261. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2600` → after: `L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2600) · [Before (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2600)

```diff
-               const Kw = (0, ax.b)().due,
+               const xm = (0, ZU.d)().due,
```

#### 262. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2610` → after: `L2610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2610) · [Before (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2610)

```diff
-               }), console.info(`${rx} wasm cache fill ${vw}: ${xw} downloaded, ${sw} failed, ${Kw} still due, ${ow} ms`)
+               }), console.info(`${uU} wasm cache fill ${Dm}: ${Um} downloaded, ${dm} failed, ${xm} still due, ${Am} ms`)
```

#### 263. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2614` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2614) · [Before (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2614)

```diff
-             Ww = `${rx} wasm cache fill skipped: ${vw}, ${sw/1e3} s after playable, ${`${Kw} module(s) due, ${ow} filled before`}${void 0===Ow?"":"; checking again later"}`;
+             Pm = `${uU} wasm cache fill skipped: ${Dm}, ${dm/1e3} s after playable, ${`${xm} module(s) due, ${Am} filled before`}${void 0===Bm?"":"; checking again later"}`;
```

#### 264. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2620-L2621` → after: `L2620-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2620-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2620-L2621) · [Before (L2620-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2620-L2621)

```diff
-     var zx = xw(42393),
-       ex = xw(1173);
+     var gU = Um(42644),
+       yU = Um(1120);
```

#### 265. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2627-L2628` → after: `L2627-L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2627-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2627-L2628) · [Before (L2627-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2627-L2628)

```diff
-     var Fx = xw(8507),
-       Zx = xw(44651);
+     var VU = Um(8555),
+       WU = Um(44935);
```

#### 266. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2634` → after: `L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2634) · [Before (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2634)

```diff
-         (0, nx.C)()
+         (0, IU.O)()
```

#### 267. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2637` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2637) · [Before (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2637)

```diff
-         return (0, nx.Q)()
+         return (0, IU.Y)()
```

#### 268. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2642)

```diff
-           value: String((0, nx.s)())
+           value: String((0, IU.D)())
```

#### 269. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2661-L2662` → after: `L2661-L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2661-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2661-L2662) · [Before (L2661-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2661-L2662)

```diff
-           if (null !== (0, mw.e)().websocketUrl) try {
-             (0, Fx.P)().leaveGame(ww)
+           if (null !== (0, am.b)().websocketUrl) try {
+             (0, VU.K)().leaveGame(mm)
```

#### 270. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2664` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2664) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2664)

```diff
-             (0, mw.v)({
+             (0, am.u)({
```

#### 271. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2679` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2679) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2679)

```diff
-         return (0, Fx.s)(ww)
+         return (0, VU.t)(mm)
```

#### 272. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2682` → after: `L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2682) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2682)

```diff
-         return (0, Fx.r)(ww)
+         return (0, VU.p)(mm)
```

#### 273. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2691-L2693` → after: `L2691-L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2691-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2691-L2693) · [Before (L2691-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2691-L2693)

```diff
-     var gx = xw(42569),
-       ws = xw(1851),
-       ds = xw(44657);
+     var wU = Um(42829),
+       YU = Um(1764),
+       iU = Um(44940);
```

#### 274. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2741-L2753` → after: `L2741-L2753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2741-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2741-L2753) · [Before (L2741-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2741-L2753)

```diff
-       return Ks((await xw.e(9).then((() => xw(40154)))).averageColors)
-     }
-     var Os = xw(8524),
-       Ws = xw(8527),
-       Ss = xw(42417),
-       Cs = xw(6818),
-       Hs = xw(42560),
-       bs = xw(42375),
-       ms = xw(469),
-       Ds = xw(10522),
-       Ys = xw(460),
-       ts = xw(161),
-       cs = xw(42305);
+       return Ud((await Um.e(9).then((() => Um(40298)))).averageColors)
+     }
+     var Ad = Um(8570),
+       Dd = Um(8576),
+       Bd = Um(42680),
+       Pd = Um(6850),
+       Ld = Um(42820),
+       Fd = Um(42627),
+       hd = Um(462),
+       bd = Um(10602),
+       kd = Um(456),
+       Rd = Um(151),
+       ld = Um(42539);
```

#### 275. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2757-L2760` → after: `L2757-L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2757-L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2757-L2760) · [Before (L2757-L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2757-L2760)

```diff
-       mobTypes: ms.k,
-       vehicleTypes: Ds.d,
-       mobAiStates: ms.g,
-       playerPoses: Ys.n
+       mobTypes: hd.n,
+       vehicleTypes: bd.b,
+       mobAiStates: hd.j,
+       playerPoses: kd.q
```

#### 276. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2762-L2765` → after: `L2762-L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2762-L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2762-L2765) · [Before (L2762-L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2762-L2765)

```diff
-     var Is = xw(42294),
-       Ns = xw(42549),
-       Ps = xw(42312),
-       ys = xw(42334);
+     var pd = Um(42528),
+       Md = Um(42803),
+       Kd = Um(42546),
+       Qd = Um(42572);
```

#### 277. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2778` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2778) · [Before (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2778)

```diff
-         lossCause: void 0 === dw ? "none" : (0, Nx.n)(!1, dw.message, "destroyed" === dw.reason),
+         lossCause: void 0 === Hm ? "none" : (0, pU.r)(!1, Hm.message, "destroyed" === Hm.reason),
```

#### 278. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2787-L2790` → after: `L2787-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2787-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2787-L2790) · [Before (L2787-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2787-L2790)

```diff
-     var ps = xw(6561),
-       Ts = xw(42094),
-       Us = xw(42510);
-     const as = [15, 60, 300, 900, 1800],
+     var vd = Um(6606),
+       Xd = Um(42335),
+       td = Um(42764);
+     const jd = [15, 60, 300, 900, 1800],
```

#### 279. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2799` → after: `L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2799) · [Before (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2799)

```diff
-       return as.filter((dw => dw <= ww)).length
+       return jd.filter((Hm => Hm <= mm)).length
```

#### 280. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2808` → after: `L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2808) · [Before (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2808)

```diff
-       return null !== (dw = as[us(ww) - 1]) && void 0 !== dw ? dw : 0
+       return null !== (Hm = jd[od(mm) - 1]) && void 0 !== Hm ? Hm : 0
```

#### 281. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2814-L2822` → after: `L2814-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2814-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2814-L2822) · [Before (L2814-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2814-L2822)

```diff
-     var Qs = xw(42415),
-       Rs = xw(44660),
-       zs = xw(1315),
-       es = xw(11139),
-       Gs = xw(903),
-       Fs = xw(44662),
-       Zs = xw(44670),
-       Xs = xw(4219),
-       Bs = xw(1688);
+     var Td = Um(42671),
+       ed = Um(44945),
+       Sd = Um(1231),
+       rd = Um(11249),
+       gd = Um(876),
+       yd = Um(44949),
+       Ed = Um(44955),
+       Vd = Um(4208),
+       Wd = Um(1592);
```

#### 282. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2830` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2830) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2830)

```diff
-         }, this.controller = new Xs.h(((dw, xw) => ww.reconnect(dw, xw)), {
+         }, this.controller = new Vd.f(((Hm, Um) => mm.reconnect(Hm, Um)), {
```

#### 283. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2870` → after: `L2870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2870) · [Before (L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2870)

```diff
-         const dw = (0, Xs.G)(ww);
+         const Hm = (0, Vd.C)(mm);
```

#### 284. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2873)

```diff
-         xw && !this.frozen ? (0, Bs.B)(Ls, {
+         Um && !this.frozen ? (0, Wd.x)(Od, {
```

#### 285. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2875` → after: `L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2875) · [Before (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2875)

```diff
-         }) : !xw && this.frozen && (0, Bs.z)(Ls), this.frozen = xw, this.setListening("connected" !== ww), Ww.m.Mb(Xs.C, xw ? "frozen" : ww)
+         }) : !Um && this.frozen && (0, Wd.u)(Od), this.frozen = Um, this.setListening("connected" !== mm), Pm.l.Oh(Vd.x, Um ? "frozen" : mm)
```

#### 286. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2881-L2886` → after: `L2881-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2881-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2881-L2886) · [Before (L2881-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2881-L2886)

```diff
-     var wK = xw(8301),
-       dK = xw(4964);
-     const xK = dK.v.KeysDisabled | dK.v.LookFrozen | dK.v.ClicksSuppressed,
-       sK = Xs.k,
-       KK = 2 * Xs.k;
-     var oK = (0, Zs.d)("resumingConn");
+     var Gd = Um(8343),
+       wd = Um(4938);
+     const Yd = wd.z.KeysDisabled | wd.z.LookFrozen | wd.z.ClicksSuppressed,
+       mx = Vd.h,
+       Hx = 2 * Vd.h;
+     var Ux = (0, Ed.e)("resumingConn");
```

#### 287. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2903` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2903) · [Before (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2903)

```diff
-             ww.jT(dw), (0, wK.j)(xK, dw ? xK : 0, "reconnectFreeze")
+             mm.dJ(Hm), (0, Gd.j)(Yd, Hm ? Yd : 0, "reconnectFreeze")
```

#### 288. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2914` → after: `L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2914) · [Before (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2914)

```diff
-         return (0, Fs.e)(this, oK)[oK]
+         return (0, yd.c)(this, Ux)[Ux]
```

#### 289. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2929` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2929) · [Before (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2929)

```diff
-         0 !== ww && (ww === (0, Fs.e)(this, oK)[oK] ? ((0, Fs.e)(this, oK)[oK] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = ww))
+         0 !== mm && (mm === (0, yd.c)(this, Ux)[Ux] ? ((0, yd.c)(this, Ux)[Ux] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = mm))
```

#### 290. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2935` → after: `L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2935) · [Before (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2935)

```diff
-         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Fs.e)(this, oK)[oK] = 0, this.session.onConnectionLost(ww)
+         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, yd.c)(this, Ux)[Ux] = 0, this.session.onConnectionLost(mm)
```

#### 291. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2941` → after: `L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2941) · [Before (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2941)

```diff
-         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Fs.e)(this, oK)[oK] = 0, this.session.end()
+         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, yd.c)(this, Ux)[Ux] = 0, this.session.end()
```

#### 292. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2954` → after: `L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2954) · [Before (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2954)

```diff
-             ow.attachedAt = this.now(), ow.joinDeadlineMs = ww ? KK : sK
+             Am.attachedAt = this.now(), Am.joinDeadlineMs = mm ? Hx : mx
```

#### 293. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2987` → after: `L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2987) · [Before (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2987)

```diff
-         this.abortAttempt(new sd.r), xw || this.shell.releaseSeat(ww)
+         this.abortAttempt(new dH.t), Um || this.shell.releaseSeat(mm)
```

#### 294. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2994` → after: `L2994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L2994) · [Before (L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L2994)

```diff
-           (0, Fs.e)(this, oK)[oK] = ww.conn, this.session.onResuming()
+           (0, yd.c)(this, Ux)[Ux] = mm.conn, this.session.onResuming()
```

#### 295. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3007` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3007) · [Before (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3007)

```diff
-           this.ranMs += Math.min(Kw, 2e3), this.missed ||= !sw || !this.wasVisible || Kw > 5e3, this.lastCheckAt = dw, !sw || xw && this.wasVisible || (this.resumedAt = dw), this.wasVisible = sw, sw && null !== (ww = Gx.serverSilenceExcused) && void 0 !== ww && ww.call(Gx) ? this … [truncated]
+           this.ranMs += Math.min(xm, 2e3), this.missed ||= !dm || !this.wasVisible || xm > 5e3, this.lastCheckAt = Hm, !dm || Um && this.wasVisible || (this.resumedAt = Hm), this.wasVisible = dm, dm && null !== (mm = EU.serverSilenceExcused) && void 0 !== mm && mm.call(EU) ? this … [truncated]
```

#### 296. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3024-L3031` → after: `L3024-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3024-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3024-L3031) · [Before (L3024-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3024-L3031)

```diff
-     var WK = xw(44672);
-     var SK = xw(42360),
-       CK = xw(42354),
-       HK = xw(3246),
-       bK = xw(2792),
-       mK = xw(7323),
-       DK = xw(42380),
-       YK = xw(8761);
+     var Ax = Um(44964);
+     var Dx = Um(42595),
+       Bx = Um(42589),
+       Px = Um(3181),
+       Lx = Um(2658),
+       Fx = Um(7329),
+       hx = Um(42636),
+       bx = Um(8826);
```

#### 297. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3038` → after: `L3038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3038) · [Before (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3038)

```diff
-       if (null !== xw && "" !== xw) return `game:${xw}`;
+       if (null !== Um && "" !== Um) return `game:${Um}`;
```

#### 298. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3044` → after: `L3044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3044) · [Before (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3044)

```diff
-       if (sw !== HK.r.CUSTOM) return `${sw}@${Kw}`;
+       if (dm !== Px.n.CUSTOM) return `${dm}@${xm}`;
```

#### 299. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3047-L3064` → after: `L3047-L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3047-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3047-L3064) · [Before (L3047-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3047-L3064)

```diff
-         for (const [ww, dw] of Object.entries(null !== vw && void 0 !== vw ? vw : {})) ow.push(`${ww}:${dw.length}`);
-       return `${sw}:${(0,bK.r)(ow.join())}`
-     }
-     var cK = xw(7565),
-       MK = xw(6828),
-       nK = xw(44674),
-       VK = xw(1254),
-       IK = xw(6835),
-       NK = xw(106),
-       PK = xw(6545),
-       yK = xw(1019),
-       EK = xw(6495),
-       fK = xw(6539),
-       JK = xw(6513),
-       pK = xw(42738),
-       TK = xw(7606),
- ... (2 more removed lines; see GitHub link above)
+         for (const [mm, Hm] of Object.entries(null !== Dm && void 0 !== Dm ? Dm : {})) Am.push(`${mm}:${Hm.length}`);
+       return `${dm}:${(0,Lx.n)(Am.join())}`
+     }
+     var kx = Um(7589),
+       Rx = Um(6866),
+       lx = Um(44969),
+       Ix = Um(1191),
+       Nx = Um(6870),
+       sx = Um(92),
+       px = Um(6582),
+       Mx = Um(945),
+       Kx = Um(6519),
+       Qx = Um(6564),
+       qx = Um(6532),
+       cx = Um(43023),
+       vx = Um(7622),
+ ... (2 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3066-L3071` → after: `L3066-L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3066-L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3066-L3071) · [Before (L3066-L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3066-L3071)

```diff
-         [Os.y.LabLow]: iK,
-         [Os.y.Default]: iK,
-         [Os.y.High]: iK,
-         [Os.y.LowPack]: Os.j.LowPack,
-         [Os.y.Phone]: Os.j.Phone,
-         [Os.y.PhoneLowPack]: Os.j.PhoneLowPack
+         [Ad.r.LabLow]: tx,
+         [Ad.r.Default]: tx,
+         [Ad.r.High]: tx,
+         [Ad.r.LowPack]: Ad.g.LowPack,
+         [Ad.r.Phone]: Ad.g.Phone,
+         [Ad.r.PhoneLowPack]: Ad.g.PhoneLowPack
```

#### 301. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3085` → after: `L3085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3085) · [Before (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3085)

```diff
-       if (!(null !== xw && void 0 !== xw ? xw : dw && !sw)) return 0;
+       if (!(null !== Um && void 0 !== Um ? Um : Hm && !dm)) return 0;
```

#### 302. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3087` → after: `L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3087) · [Before (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3087)

```diff
-           return ww ? "low" === dw ? Os.y.PhoneLowPack : Os.y.Phone : "low" === dw ? Os.y.LowPack : "high" === dw || "ultra" === dw ? Os.y.High : Os.y.Default
+           return mm ? "low" === Hm ? Ad.r.PhoneLowPack : Ad.r.Phone : "low" === Hm ? Ad.r.LowPack : "high" === Hm || "ultra" === Hm ? Ad.r.High : Ad.r.Default
```

#### 303. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3092)

```diff
-         Sw = Os.y.LabLow, Cw = iK
+         Lm = Ad.r.LabLow, Fm = tx
```

#### 304. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3094-L3095` → after: `L3094-L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3094-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3094-L3095) · [Before (L3094-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3094-L3095)

```diff
-       const Hw = (vw ? Os.h : 0) | (Ww ? Os.d : 0);
-       return (Cw | Sw << Os.n | Hw) >>> 0
+       const hm = (Dm ? Ad.c : 0) | (Pm ? Ad.b : 0);
+       return (Fm | Lm << Ad.h | hm) >>> 0
```

#### 305. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3098-L3101` → after: `L3098-L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3098-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3098-L3101) · [Before (L3098-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3098-L3101)

```diff
-       low: Os.y.LabLow,
-       default: Os.y.Default,
-       high: Os.y.High,
-       phone: Os.y.Phone
+       low: Ad.r.LabLow,
+       default: Ad.r.Default,
+       high: Ad.r.High,
+       phone: Ad.r.Phone
```

#### 306. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3103-L3116` → after: `L3103-L3116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3103-L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3103-L3116) · [Before (L3103-L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3103-L3116)

```diff
-     var hK = xw(39794),
-       qK = xw(7331),
-       uK = xw(42455),
-       rK = xw(42453),
-       lK = xw(42464);
-     const kK = Ws.xb.ChunkRequested | Ws.xb.ChunkStored | Ws.xb.MeshLanded | Ws.xb.PlayerChunk | Ws.xb.WorldgenQueued | Ws.xb.WorldgenGenerated | Ws.xb.PlaceWaitOut | Ws.xb.PlacedLateNear | Ws.xb.PlacedLateFar;
-     var QK = xw(7026),
-       RK = xw(43179),
-       zK = xw(4968),
-       eK = xw(2303),
-       GK = xw(2428),
-       FK = xw(1169),
-       ZK = xw(6096),
-       XK = xw(836);
+     var nx = Um(39942),
+       ox = Um(7338),
+       zx = Um(42714),
+       Jx = Um(42708),
+       ux = Um(42717);
+     const Tx = Dd.vb.ChunkRequested | Dd.vb.ChunkStored | Dd.vb.MeshLanded | Dd.vb.PlayerChunk | Dd.vb.WorldgenQueued | Dd.vb.WorldgenGenerated | Dd.vb.PlaceWaitOut | Dd.vb.PlacedLateNear | Dd.vb.PlacedLateFar;
+     var ex = Um(7071),
+       Sx = Um(43469),
+       rx = Um(4943),
+       gx = Um(2179),
+       yx = Um(2297),
+       Ex = Um(1116),
+       Vx = Um(6100),
+       Wx = Um(801);
```

#### 307. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3134` → after: `L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3134) · [Before (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3134)

```diff
-           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Ko === ww && !(0, bw.f)()
+           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && mA === mm && !(0, bm.e)()
```

#### 308. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3138` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3138) · [Before (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3138)

```diff
-     var Oo = xw(7539);
+     var dA = Um(7555);
```

#### 309. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3141` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3141) · [Before (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3141)

```diff
-       const dw = ww instanceof Element && ww !== document.body && ww !== document.documentElement && !(0, GK.p)(ww) && !ww.closest("#root");
+       const Hm = mm instanceof Element && mm !== document.body && mm !== document.documentElement && !(0, yx.q)(mm) && !mm.closest("#root");
```

#### 310. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3143` → after: `L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3143) · [Before (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3143)

```diff
-         editable: (0, Oo.d)(ww),
+         editable: (0, dA.f)(mm),
```

#### 311. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3147-L3148` → after: `L3147-L3148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3147-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3147-L3148) · [Before (L3147-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3147-L3148)

```diff
-     var So = xw(1271),
-       Co = xw(6601);
+     var AA = Um(1203),
+       DA = Um(6657);
```

#### 312. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3151` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3151) · [Before (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3151)

```diff
-       return ww instanceof HTMLIFrameElement && null !== ww.closest(`[${Co.h}]`)
+       return mm instanceof HTMLIFrameElement && null !== mm.closest(`[${DA.h}]`)
```

#### 313. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3153-L3156` → after: `L3153-L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3153-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3153-L3156) · [Before (L3153-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3153-L3156)

```diff
-     var bo = xw(4975),
-       mo = xw(8535),
-       Do = xw(7032);
-     const Yo = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
+     var PA = Um(4947),
+       LA = Um(8588),
+       FA = Um(7074);
+     const hA = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
```

#### 314. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3160` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3160) · [Before (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3160)

```diff
-           (0, nx.r)() && "mouse" === ww.pointerType && ("pointercancel" === ww.type ? this.end(!1) : "pointerup" !== ww.type && 0 !== ww.buttons || this.end(!0))
+           (0, IU.z)() && "mouse" === mm.pointerType && ("pointercancel" === mm.type ? this.end(!1) : "pointerup" !== mm.type && 0 !== mm.buttons || this.end(!0))
```

#### 315. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3168` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3168) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3168)

```diff
-         return dw && (0, nx.J)(!0), dw
+         return Hm && (0, IU.V)(!0), Hm
```

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3171` → after: `L3171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3171) · [Before (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3171)

```diff
-         this.releaseAsk.cancel(), (0, nx.r)() && ((0, nx.J)(!1), ww && this.releaseAsk.start())
+         this.releaseAsk.cancel(), (0, IU.z)() && ((0, IU.V)(!1), mm && this.releaseAsk.start())
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3174-L3177` → after: `L3174-L3177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3174-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3174-L3177) · [Before (L3174-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3174-L3177)

```diff
-     var co = xw(2482),
-       Mo = xw(44686),
-       no = xw(6516),
-       Vo = xw(7791);
+     var aA = Um(2342),
+       kA = Um(44985),
+       RA = Um(6536),
+       lA = Um(7814);
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3194` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3194) · [Before (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3194)

```diff
-         const ow = Kw > Vo.e,
+         const Am = xm > lA.c,
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3223` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3223) · [Before (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3223)

```diff
-       return null !== (dw = xw[xw.length >> 1]) && void 0 !== dw ? dw : Number.NaN
+       return null !== (Hm = Um[Um.length >> 1]) && void 0 !== Hm ? Hm : Number.NaN
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3234` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3234) · [Before (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3234)

```diff
-       Eo && (0, no.c)(ww, dw)
+       MA && (0, RA.e)(mm, Hm)
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3274-L3275` → after: `L3274-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3274-L3275) · [Before (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3274-L3275)

```diff
-       } = (0, JK.g)();
-       "mid_frames" === dw && ow && console.info(`[mid frames] parts ${[...Kw].join(",")||"none"}${Kw.has("transfer")?"":": no transfer"}`);
+       } = (0, qx.m)();
+       "mid_frames" === Hm && Am && console.info(`[mid frames] parts ${[...xm].join(",")||"none"}${xm.has("transfer")?"":": no transfer"}`);
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3282` → after: `L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3282) · [Before (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3282)

```diff
-       return null !== vw ? (console.info(`[mid frames] none this session: ${vw}`), {
+       return null !== Dm ? (console.info(`[mid frames] none this session: ${Dm}`), {
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3336` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3336) · [Before (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3336)

```diff
-         this.host = xw, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new qo, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, co.m)("midframes") ? {
+         this.host = Um, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new nA, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, aA.q)("midframes") ? {
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3339` → after: `L3339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3339) · [Before (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3339)

```diff
-         } : null, this.lagRaf = new uo(null === (sw = this.lagSamples) || void 0 === sw ? void 0 : sw.raf), this.lagMid = new uo(null === (Kw = this.lagSamples) || void 0 === Kw ? void 0 : Kw.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new No, t … [truncated]
+         } : null, this.lagRaf = new oA(null === (dm = this.lagSamples) || void 0 === dm ? void 0 : dm.raf), this.lagMid = new oA(null === (xm = this.lagSamples) || void 0 === xm ? void 0 : xm.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new NA, t … [truncated]
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3348` → after: `L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3348) · [Before (L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3348)

```diff
-         } = (0, JK.g)();
+         } = (0, qx.m)();
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3365` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3365) · [Before (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3365)

```diff
-             page: (0, no.f)()
+             page: (0, RA.l)()
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3385` → after: `L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3385) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3385)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ww && !(0, Mo.g)(Uo, dw)
+         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && mm && !(0, kA.f)(vA, Hm)
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3427` → after: `L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3427) · [Before (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3427)

```diff
-         return ww ? document.hidden ? "hidden" : (0, Mo.g)(Uo, Kw) ? "projected" : dw >= Io && dw <= 20 ? "paced" === xw ? "gpu_paced" : Math.max(sw, this.midCostMs) > dw / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return mm ? document.hidden ? "hidden" : (0, kA.f)(vA, xm) ? "projected" : Hm >= IA && Hm <= 20 ? "paced" === Um ? "gpu_paced" : Math.max(dm, this.midCostMs) > Hm / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3431` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3431) · [Before (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3431)

```diff
-         if ((0, Mo.g)(Uo, performance.now())) return void this.skip("projected");
+         if ((0, kA.f)(vA, performance.now())) return void this.skip("projected");
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3436` → after: `L3436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3436) · [Before (L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3436)

```diff
-           case Os.ac.Drawn:
+           case Ad.Vb.Drawn:
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3439` → after: `L3439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3439) · [Before (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3439)

```diff
-           case Os.ac.Paced:
+           case Ad.Vb.Paced:
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3442` → after: `L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3442) · [Before (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3442)

```diff
-           case Os.ac.NotDrawn:
+           case Ad.Vb.NotDrawn:
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3445` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3445) · [Before (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3445)

```diff
-           case Os.ac.Refused:
+           case Ad.Vb.Refused:
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3454` → after: `L3454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3454) · [Before (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3454)

```diff
-         this.skips.set(ww, (null !== (dw = this.skips.get(ww)) && void 0 !== dw ? dw : 0) + 1);
+         this.skips.set(mm, (null !== (Hm = this.skips.get(mm)) && void 0 !== Hm ? Hm : 0) + 1);
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3456)

```diff
-         null !== xw && Jo(xw), null !== this.lagSamples && this.count(`skip_${ww}`)
+         null !== Um && QA(Um), null !== this.lagSamples && this.count(`skip_${mm}`)
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3462` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3462) · [Before (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3462)

```diff
-         for (let xw = 0; xw < 32; xw++) dw & 1 << xw && this.count(`refused_bit_${xw}`)
+         for (let Um = 0; Um < 32; Um++) Hm & 1 << Um && this.count(`refused_bit_${Um}`)
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3466` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3466) · [Before (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3466)

```diff
-         null !== this.lagSamples && null !== ao && (ao[ww] = (null !== (dw = ao[ww]) && void 0 !== dw ? dw : 0) + 1)
+         null !== this.lagSamples && null !== tA && (tA[mm] = (null !== (Hm = tA[mm]) && void 0 !== Hm ? Hm : 0) + 1)
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3490` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3490) · [Before (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3490)

```diff
-         for (const [vw, Ow] of this.skips) ow[`skip_${vw}`] = Ow;
+         for (const [Dm, Bm] of this.skips) Am[`skip_${Dm}`] = Bm;
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3499` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3499) · [Before (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3499)

```diff
-           return 0 === dw.length ? null : null !== (xw = dw[Math.min(dw.length - 1, Math.ceil(ww * dw.length) - 1)]) && void 0 !== xw ? xw : null
+           return 0 === Hm.length ? null : null !== (Um = Hm[Math.min(Hm.length - 1, Math.ceil(mm * Hm.length) - 1)]) && void 0 !== Um ? Um : null
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3508` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3508) · [Before (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3508)

```diff
-     const Qo = new Set([Os.Rb.KeyDown, Os.Rb.MouseMove, Os.Rb.MouseDown, Os.Rb.Wheel, Os.Rb.TouchStart, Os.Rb.TouchMove]);
+     const uA = new Set([Ad.Db.KeyDown, Ad.Db.MouseMove, Ad.Db.MouseDown, Ad.Db.Wheel, Ad.Db.TouchStart, Ad.Db.TouchMove]);
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3511` → after: `L3511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3511) · [Before (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3511)

```diff
-       return (ww.shiftKey ? Os.dc.Shift : 0) | (ww.ctrlKey ? Os.dc.Ctrl : 0) | (ww.altKey ? Os.dc.Alt : 0) | (ww.metaKey ? Os.dc.Meta : 0) | ("repeat" in ww && ww.repeat ? Os.dc.Repeat : 0) | (ww.isTrusted ? 0 : Os.dc.Untrusted | function(ww) {
+       return (mm.shiftKey ? Ad.Zb.Shift : 0) | (mm.ctrlKey ? Ad.Zb.Ctrl : 0) | (mm.altKey ? Ad.Zb.Alt : 0) | (mm.metaKey ? Ad.Zb.Meta : 0) | ("repeat" in mm && mm.repeat ? Ad.Zb.Repeat : 0) | (mm.isTrusted ? 0 : Ad.Zb.Untrusted | function(mm) {
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3517` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3517) · [Before (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3517)

```diff
-           return (dw ? Os.dc.UntrustedEditable : 0) | (xw ? Os.dc.UntrustedOutsideView : 0)
+           return (Hm ? Ad.Zb.UntrustedEditable : 0) | (Um ? Ad.Zb.UntrustedOutsideView : 0)
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3525` → after: `L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3525) · [Before (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3525)

```diff
-       return "touchOnly" !== (0, XK.d)() && "function" === typeof ww.requestPointerLock && !(0, FK.k)(navigator.userAgent)
+       return "touchOnly" !== (0, Wx.c)() && "function" === typeof mm.requestPointerLock && !(0, Ex.h)(navigator.userAgent)
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3529` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3529) · [Before (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3529)

```diff
-       return 0 === ww.button ? ww.altKey ? mo.l["Alt+Left Click"] : mo.l.Mouse1 : 1 === ww.button ? mo.l.Mouse2 : mo.l.Mouse3
+       return 0 === mm.button ? mm.altKey ? LA.k["Alt+Left Click"] : LA.k.Mouse1 : 1 === mm.button ? LA.k.Mouse2 : LA.k.Mouse3
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3577` → after: `L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3577) · [Before (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3577)

```diff
-               dw = (null === ww || void 0 === ww ? void 0 : ww.isActive) && performance.now() - sw > Co.i;
+               Hm = (null === mm || void 0 === mm ? void 0 : mm.isActive) && performance.now() - dm > DA.j;
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3599` → after: `L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3599) · [Before (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3599)

```diff
-           Kw.push((0, So.e)(ww, (ww => {
+           xm.push((0, AA.d)(mm, (mm => {
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3609` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3609) · [Before (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3609)

```diff
-         Cw = (0, Gs.e)(),
+         Fm = (0, gd.i)(),
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3611` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3611) · [Before (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3611)

```diff
-           ww.ctrlKey && xw.ctrlCombosAreGames() && !(0, wK.f)(ww.target) && !(0, ZK.f)(ww) && ww.preventDefault()
+           mm.ctrlKey && Um.ctrlCombosAreGames() && !(0, Gd.i)(mm.target) && !(0, Vx.d)(mm) && mm.preventDefault()
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3614)

```diff
-           xw.inspect(ww, sw, !1), dw(Os.Rb.KeyUp, sw, 0, 0, (0, zK.o)(Kw, ww.timeStamp)), xw.keyReleased(sw)
+           Um.inspect(mm, dm, !1), Hm(Ad.Db.KeyUp, dm, 0, 0, (0, rx.j)(xm, mm.timeStamp)), Um.keyReleased(dm)
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3624` → after: `L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3624) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3624)

```diff
-             for (const [dw, xw] of Yw) Yw.delete(dw), Dw(ww, dw, xw) || (mw.delete(dw), bw(ww, mo.l[dw], Ro(ww)))
+             for (const [Hm, Um] of Rm) Rm.delete(Hm), km(mm, Hm, Um) || (am.delete(Hm), bm(mm, LA.k[Hm], TA(mm)))
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3634` → after: `L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3634) · [Before (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3634)

```diff
-         Pw = Nw && (0, FK.k)(navigator.userAgent);
+         Km = Mm && (0, Ex.h)(navigator.userAgent);
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3639` → after: `L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3639) · [Before (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3639)

```diff
-           Ww(Os.Rb.MouseMove, Os.ec.Point, dw, xw, sw)
+           Pm(Ad.Db.MouseMove, Ad.bc.Point, Hm, Um, dm)
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3642` → after: `L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3642) · [Before (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3642)

```diff
-           xw.viewShown() && (0, nx.T)()
+           Um.viewShown() && (0, IU._)()
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3647` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3647) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3647)

```diff
-         pw && (pw = !1, xw.viewShown() && (0, nx.R)())
+         tm && (tm = !1, Um.viewShown() && (0, IU.Z)())
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3652` → after: `L3652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3652) · [Before (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3652)

```diff
-         "Escape" === ww.key ? (0, nx.k)() : ww.repeat || (0, wK.f)(ww.target) || (pw = !0, clearTimeout(Tw), Tw = window.setTimeout(Uw, 0))
+         "Escape" === mm.key ? (0, IU.p)() : mm.repeat || (0, Gd.i)(mm.target) || (tm = !0, clearTimeout(jm), jm = window.setTimeout(Zm, 0))
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3655` → after: `L3655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3655) · [Before (L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3655)

```diff
-         const dw = mo.l[ww.code];
+         const Hm = LA.k[mm.code];
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3657-L3658` → after: `L3657-L3658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3657-L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3657-L3658) · [Before (L3657-L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3657-L3658)

```diff
-         const sw = (0, wK.f)(ww.target);
-         sw || !xw.prevents(dw) && !Fo.has(ww.code) || ww.preventDefault(), ww.repeat || xw.inspect(ww, dw, !0), Ww(Os.Rb.KeyDown, dw, 0, 0, (0, zK.o)(Ro(ww), ww.timeStamp)) && mw.set(ww.code, dw), sw || xw.keyPressed(dw)
+         const dm = (0, Gd.i)(mm.target);
+         dm || !Um.prevents(Hm) && !gA.has(mm.code) || mm.preventDefault(), mm.repeat || Um.inspect(mm, Hm, !0), Pm(Ad.Db.KeyDown, Hm, 0, 0, (0, rx.j)(TA(mm), mm.timeStamp)) && am.set(mm.code, Hm), dm || Um.keyPressed(Hm)
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3663-L3664` → after: `L3663-L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3663-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3663-L3664) · [Before (L3663-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3663-L3664)

```diff
-         "Escape" === ww.key && (0, nx.m)(), Hw(ww), mw.delete(ww.code), Yw.delete(ww.code), Mw(ww);
-         const dw = mo.l[ww.code];
+         "Escape" === mm.key && (0, IU.r)(), hm(mm), am.delete(mm.code), Rm.delete(mm.code), Im(mm);
+         const Hm = LA.k[mm.code];
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3670` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670) · [Before (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670)

```diff
-         document.fullscreenElement && (0, nx.s)() && !Sw() && Nd(ww), (0, nx.p)()
+         document.fullscreenElement && (0, IU.D)() && !Lm() && KH(mm), (0, IU.x)()
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3675` → after: `L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3675) · [Before (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3675)

```diff
-         "mouse" === yw && Ew() ? fw(ww, ww.movementX, ww.movementY) : Sw() ? (jo(ww.timeStamp, !0), Ww(Os.Rb.MouseMove, Os.ec.Stamped, ww.movementX, ww.movementY, (0, zK.o)(0, ww.timeStamp))) : Ww(Os.Rb.MouseMove, 0, ww.movementX, ww.movementY, 0)
+         "mouse" === Qm && qm() ? cm(mm, mm.movementX, mm.movementY) : Lm() ? (ZA(mm.timeStamp, !0), Pm(Ad.Db.MouseMove, Ad.bc.Stamped, mm.movementX, mm.movementY, (0, rx.j)(0, mm.timeStamp))) : Pm(Ad.Db.MouseMove, 0, mm.movementX, mm.movementY, 0)
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3709-L3710` → after: `L3709-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3709-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3709-L3710) · [Before (L3709-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3709-L3710)

```diff
-           const ow = sw <= 2 ? null !== (Kw = zw[sw]) && void 0 !== Kw ? Kw : eo(ww) : void 0;
-           void 0 !== ow && xw.inspect(ww, ow, !1), dw(Os.Rb.MouseUp, sw, ww.clientX, ww.clientY, (0, zK.o)(Ro(ww), ww.timeStamp)), void 0 !== ow && xw.keyReleased(ow)
+           const Am = dm <= 2 ? null !== (xm = Em[dm]) && void 0 !== xm ? xm : SA(mm) : void 0;
+           void 0 !== Am && Um.inspect(mm, Am, !1), Hm(Ad.Db.MouseUp, dm, mm.clientX, mm.clientY, (0, rx.j)(TA(mm), mm.timeStamp)), void 0 !== Am && Um.keyReleased(Am)
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3714` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3714) · [Before (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3714)

```diff
-           if (xw && (ew = sw && 0 !== (ww.buttons & Go(dw)) ? ew | 1 << dw : ew & ~(1 << dw)), !sw) return; - 1 === dw && 0 !== ww.buttons && (Gw = !0);
+           if (Um && (Vm = dm && 0 !== (mm.buttons & rA(Hm)) ? Vm | 1 << Hm : Vm & ~(1 << Hm)), !dm) return; - 1 === Hm && 0 !== mm.buttons && (Wm = !0);
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3728` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3728) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3728)

```diff
-           if (!Sw() && (0, nx.P)() && (0, nx.c)() && (Bw = !0, !Xw)) return void(Qw |= sw);
+           if (!Lm() && (0, IU.X)() && (0, IU.f)() && (wm = !0, !Gm)) return void(gm |= dm);
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3731` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3731) · [Before (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3731)

```diff
-           void 0 !== Kw && (zw[ww.button] = Kw, xw.inspect(ww, Kw, !0)), Ew() && fw(ww, 0, 0), dw(Os.Rb.MouseDown, ww.button, ww.clientX, ww.clientY, (0, zK.o)(Ro(ww), ww.timeStamp)), Rw |= sw, void 0 !== Kw && xw.keyPressed(Kw)
+           void 0 !== xm && (Em[mm.button] = xm, Um.inspect(mm, xm, !0)), qm() && cm(mm, 0, 0), Hm(Ad.Db.MouseDown, mm.button, mm.clientX, mm.clientY, (0, rx.j)(TA(mm), mm.timeStamp)), ym |= dm, void 0 !== xm && Um.keyPressed(xm)
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3749` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3749) · [Before (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3749)

```diff
-         (Sw() || (0, nx.q)() && (0, Bs.F)()) && (ww.ctrlKey || Cw && !document.fullscreenElement) && ww.preventDefault()
+         (Lm() || (0, IU.y)() && (0, Wd.A)()) && (mm.ctrlKey || Fm && !document.fullscreenElement) && mm.preventDefault()
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3752` → after: `L3752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752) · [Before (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752)

```diff
-         wd(ww), Mw(ww), Zw(ww, -1, !1), Ww(Os.Rb.Wheel, ww.deltaMode, ww.deltaX, ww.deltaY, 0)
+         mH(mm), Im(mm), fm(mm, -1, !1), Pm(Ad.Db.Wheel, mm.deltaMode, mm.deltaX, mm.deltaY, 0)
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3764` → after: `L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3764) · [Before (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3764)

```diff
-       xd((0, nx.q)()), Kw.push((0, nx.v)(xd)), Kw.push((() => {
+       UH((0, IU.y)()), xm.push((0, IU.G)(UH)), xm.push((() => {
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3778-L3780` → after: `L3778-L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3778-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3778-L3780) · [Before (L3778-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3778-L3780)

```diff
-           jo(xw.timeStamp, ww === Os.Rb.TouchMove);
-           const sw = (0, zK.o)(Ro(xw), xw.timeStamp);
-           ww !== Os.Rb.TouchStart && ww !== Os.Rb.TouchMove || ((ww, xw) => {
+           ZA(Um.timeStamp, mm === Ad.Db.TouchMove);
+           const dm = (0, rx.j)(TA(Um), Um.timeStamp);
+           mm !== Ad.Db.TouchStart && mm !== Ad.Db.TouchMove || ((mm, Um) => {
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3786` → after: `L3786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3786) · [Before (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3786)

```diff
-                 ww || (Od.delete(Kw), dw(Os.Rb.TouchCancel, Kw, 0, 0, xw))
+                 mm || (BH.delete(xm), Hm(Ad.Db.TouchCancel, xm, 0, 0, Um))
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3793-L3794` → after: `L3793-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3793-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3793-L3794) · [Before (L3793-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3793-L3794)

```diff
-             if (ww === Os.Rb.TouchStart && od(xw) && Kd.add(xw.identifier), Kd.has(xw.identifier)) {
-               ww !== Os.Rb.TouchEnd && ww !== Os.Rb.TouchCancel || Kd.delete(xw.identifier), ow = !0;
+             if (mm === Ad.Db.TouchStart && AH(Um) && xH.add(Um.identifier), xH.has(Um.identifier)) {
+               mm !== Ad.Db.TouchEnd && mm !== Ad.Db.TouchCancel || xH.delete(Um.identifier), Am = !0;
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3799` → after: `L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3799) · [Before (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3799)

```diff
-             ow ||= Ow, ww === Os.Rb.TouchStart ? Ow && Od.add(vw) : ww !== Os.Rb.TouchMove && Od.delete(vw)
+             Am ||= Bm, mm === Ad.Db.TouchStart ? Bm && BH.add(Dm) : mm !== Ad.Db.TouchMove && BH.delete(Dm)
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3802` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3802) · [Before (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3802)

```diff
-             ww === Os.Rb.TouchStart ? Jo("mfn_touch_game") : ww === Os.Rb.TouchMove && Jo("mfn_drag_game")
+             mm === Ad.Db.TouchStart ? QA("mfn_touch_game") : mm === Ad.Db.TouchMove && QA("mfn_drag_game")
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3805` → after: `L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3805) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3805)

```diff
-         Sd = Wd(Os.Rb.TouchStart);
+         LH = PH(Ad.Db.TouchStart);
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3810` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3810) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3810)

```diff
-       }), ow(ww, "touchmove", Wd(Os.Rb.TouchMove), Ow), ow(ww, "touchend", Wd(Os.Rb.TouchEnd), Ow), ow(ww, "touchcancel", Wd(Os.Rb.TouchCancel), Ow);
+       }), Am(mm, "touchmove", PH(Ad.Db.TouchMove), Bm), Am(mm, "touchend", PH(Ad.Db.TouchEnd), Bm), Am(mm, "touchcancel", PH(Ad.Db.TouchCancel), Bm);
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3813` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3813) · [Before (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3813)

```diff
-           Ww(ww, Cd(dw.pointerId), dw.clientX - nw, dw.clientY - Vw, (0, zK.o)(Ro(dw), dw.timeStamp))
+           Pm(mm, FH(Hm.pointerId), Hm.clientX - Nm, Hm.clientY - sm, (0, rx.j)(TA(Hm), Hm.timeStamp))
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3821` → after: `L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3821) · [Before (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3821)

```diff
-         "pen" === ww.pointerType && 0 === ww.button && (0, nx.q)() && (0, Bs.F)() ? (ww.preventDefault(), (0, bo.c)() || (sd.set(ww.pointerId, {
+         "pen" === mm.pointerType && 0 === mm.button && (0, IU.y)() && (0, Wd.A)() ? (mm.preventDefault(), (0, PA.c)() || (dH.set(mm.pointerId, {
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3825` → after: `L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3825) · [Before (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3825)

```diff
-         }), xw.touchStarting(), Hd(Os.Rb.TouchStart, ww))) : kw(ww) && (lw("mousedown", ww), Lw(ww))
+         }), Um.touchStarting(), hH(Ad.Db.TouchStart, mm))) : rm(mm) && (Sm("mousedown", mm), Ym(mm))
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3829) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3829)

```diff
-         if (dw.isTrusted && (qw = null), bd.onPointer(dw), yw = (ww => Pw && "touch" === ww.pointerType && 0 === ww.buttons)(dw) ? "mouse" : dw.pointerType, sd.has(dw.pointerId) && Hd(Os.Rb.TouchMove, dw), "mouse" !== yw && Ew() && fw(dw, 0, 0), "mouse" !== dw.pointerType) return … [truncated]
+         if (Hm.isTrusted && (um = null), bH.onPointer(Hm), Qm = (mm => Km && "touch" === mm.pointerType && 0 === mm.buttons)(Hm) ? "mouse" : Hm.pointerType, dH.has(Hm.pointerId) && hH(Ad.Db.TouchMove, Hm), "mouse" !== Qm && qm() && cm(Hm, 0, 0), "mouse" !== Hm.pointerType) return … [truncated]
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3843` → after: `L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3843) · [Before (L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3843)

```diff
-         ww.isTrusted && (qw = null), bd.onPointer(ww), "mouse" === ww.pointerType && rw(ww), sd.delete(ww.pointerId) ? Hd(Os.Rb.TouchEnd, ww) : kw(ww) && (lw("mouseup", ww), gw(ww))
+         mm.isTrusted && (um = null), bH.onPointer(mm), "mouse" === mm.pointerType && em(mm), dH.delete(mm.pointerId) ? hH(Ad.Db.TouchEnd, mm) : rm(mm) && (Sm("mouseup", mm), im(mm))
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3845` → after: `L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3845) · [Before (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3845)

```diff
-         bd.onPointer(ww), sd.delete(ww.pointerId) && Hd(Os.Rb.TouchCancel, ww)
+         bH.onPointer(mm), dH.delete(mm.pointerId) && hH(Ad.Db.TouchCancel, mm)
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3855` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3855) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3855)

```diff
-           null !== ww && (Dd = !0, dw(Os.Rb.Resize, 0, ww.cssWidth, ww.cssHeight, (0, zK.j)(ww.renderScale))), Iw(), xw.resized(), 0 === md && (md = requestAnimationFrame(Yd))
+           null !== mm && (kH = !0, Hm(Ad.Db.Resize, 0, mm.cssWidth, mm.cssHeight, (0, rx.f)(mm.renderScale))), pm(), Um.resized(), 0 === aH && (aH = requestAnimationFrame(RH))
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3860` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3860) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3860)

```diff
-         ww.isTrusted && (dw(Os.Rb.Focus, 0, 0, 0, 0), xw.viewShown() && (0, nx.T)())
+         mm.isTrusted && (Hm(Ad.Db.Focus, 0, 0, 0, 0), Um.viewShown() && (0, IU._)())
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3865` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865) · [Before (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865)

```diff
-           (0, nx.n)(), bd.end(!1), Qw = 0
+           (0, IU.v)(), bH.end(!1), gm = 0
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3873` → after: `L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3873) · [Before (L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3873)

```diff
-         cd(), (0, nx.g)();
+         IH(), (0, IU.l)();
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3879` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3879) · [Before (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3879)

```diff
-           for (const [xw, sw] of sd) dw(Os.Rb.TouchCancel, Cd(xw), sw.x, sw.y, (0, zK.o)(0, ww));
+           for (const [Um, dm] of dH) Hm(Ad.Db.TouchCancel, FH(Um), dm.x, dm.y, (0, rx.j)(0, mm));
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3881` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3881) · [Before (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3881)

```diff
-         })(sw.timeStamp), dw(Os.Rb.Blur, Os.G.KeepTouches, 0, 0, 0)), Cw && sw.isTrusted && (vo((() => (0, Bs.F)() && xw.viewShown()), (() => {
+         })(dm.timeStamp), Hm(Ad.Db.Blur, Ad.x.KeepTouches, 0, 0, 0)), Fm && dm.isTrusted && (UA((() => (0, Wd.A)() && Um.viewShown()), (() => {
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3891` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3891) · [Before (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3891)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, Bs.F)() && xw.viewShown() && ww.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, Wd.A)() && Um.viewShown() && mm.focus({
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3897-L3898` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3897-L3898) · [Before (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3897-L3898)

```diff
-       }), Kw.push((0, Bs.q)((() => {
-         sw.tookItself() && (0, Bs.F)() && xw.viewShown() && ww.focus({
+       }), xm.push((0, Wd.m)((() => {
+         dm.tookItself() && (0, Wd.A)() && Um.viewShown() && mm.focus({
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3904` → after: `L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3904) · [Before (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3904)

```diff
-         dw.isTrusted && !document.hasFocus() && (0, Bs.F)() && xw.viewShown() && (window.focus(), ww.focus({
+         Hm.isTrusted && !document.hasFocus() && (0, Wd.A)() && Um.viewShown() && (window.focus(), mm.focus({
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3908` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3908) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3908)

```diff
-         document.hidden ? (dw(Os.Rb.Blur, 0, 0, 0, 0), Md()) : document.hasFocus() && dw(Os.Rb.Focus, 0, 0, 0, 0)
+         document.hidden ? (Hm(Ad.Db.Blur, 0, 0, 0, 0), NH()) : document.hasFocus() && Hm(Ad.Db.Focus, 0, 0, 0, 0)
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3911-L3912` → after: `L3911-L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3911-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3911-L3912) · [Before (L3911-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3911-L3912)

```diff
-       }), Kw.push((0, bo.h)((() => {
-         cd(), dw(Os.Rb.Blur, Os.G.Release, 0, 0, 0), xw.keysReleased(), tw(), Rw = 0, Md(), dw(Os.Rb.Joystick, 0, 0, 0, 0), document.hasFocus() && dw(Os.Rb.Focus, 0, 0, 0, 0)
+       }), xm.push((0, PA.k)((() => {
+         IH(), Hm(Ad.Db.Blur, Ad.x.Release, 0, 0, 0), Um.keysReleased(), lm(), ym = 0, NH(), Hm(Ad.Db.Joystick, 0, 0, 0, 0), document.hasFocus() && Hm(Ad.Db.Focus, 0, 0, 0, 0)
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3914` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3914) · [Before (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3914)

```diff
-       const Id = () => Nw && !(0, nx.q)() ? Os.Fc.Lockless : Os.Fc.Released,
+       const MH = () => Mm && !(0, IU.y)() ? Ad.Bc.Lockless : Ad.Bc.Released,
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3916` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3916) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3916)

```diff
-           Sw() && (Xw = !1, Bw = !1), dw(Os.Rb.PointerLock, Sw() ? Os.Fc.Locked : Id(), 0, 0, 0), (0, nx.L)(Sw(), null === ww || void 0 === ww ? void 0 : ww.timeStamp)
+           Lm() && (Gm = !1, wm = !1), Hm(Ad.Db.PointerLock, Lm() ? Ad.Bc.Locked : MH(), 0, 0, 0), (0, IU.W)(Lm(), null === mm || void 0 === mm ? void 0 : mm.timeStamp)
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3921` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3921) · [Before (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3921)

```diff
-         Xw ||= Bw, Bw = !1, (0, nx.t)()
+         Gm ||= wm, wm = !1, (0, IU.F)()
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3924-L3926` → after: `L3924-L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3924-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3924-L3926) · [Before (L3924-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3924-L3926)

```diff
-       }), Nw && Kw.push((0, nx.v)((() => {
-         dw(Os.Rb.PointerLock, Id(), 0, 0, 0)
-       }))), td(), dw(document.hasFocus() ? Os.Rb.Focus : Os.Rb.Blur, 0, 0, 0, 0), Nd(), () => {
+       }), Mm && xm.push((0, IU.G)((() => {
+         Hm(Ad.Db.PointerLock, MH(), 0, 0, 0)
+       }))), lH(), Hm(document.hasFocus() ? Ad.Db.Focus : Ad.Db.Blur, 0, 0, 0, 0), KH(), () => {
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3930-L3934` → after: `L3930-L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3930-L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3930-L3934) · [Before (L3930-L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3930-L3934)

```diff
-     var dv = xw(6645),
-       xv = xw(7543),
-       sv = xw(39771),
-       Kv = xw(55);
-     const ov = new Map(mo.d.map(((ww, dw) => [ww, dw]))),
+     var GA = Um(6704),
+       wA = Um(7559),
+       YA = Um(39925),
+       iA = Um(36);
+     const mD = new Map(LA.e.map(((mm, Hm) => [mm, Hm]))),
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3939` → after: `L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3939) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3939)

```diff
-       return `${Kv.d}${ww}`
+       return `${iA.c}${mm}`
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3946` → after: `L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3946) · [Before (L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3946)

```diff
-         const ww = "string" === typeof xw ? mo.l[xw] : void 0;
+         const mm = "string" === typeof Um ? LA.k[Um] : void 0;
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3976-L3977` → after: `L3976-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3976-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3976-L3977) · [Before (L3976-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3976-L3977)

```diff
-           xw(Os.Rb.Binding, 0, 0, 0, sw | Os.D.Clear << 8);
-           for (const ow of [...dw, ...null !== (Kw = mo.h[ww]) && void 0 !== Kw ? Kw : []]) {
+           Um(Ad.Db.Binding, 0, 0, 0, dm | Ad.w.Clear << 8);
+           for (const Am of [...Hm, ...null !== (xm = LA.j[mm]) && void 0 !== xm ? xm : []]) {
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3979` → after: `L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3979) · [Before (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3979)

```diff
-             xw(Os.Rb.Binding, ow, 0, 0, sw | Os.D.Add << 8)
+             Um(Ad.Db.Binding, Am, 0, 0, dm | Ad.w.Add << 8)
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3986-L3987` → after: `L3986-L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3986-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3986-L3987) · [Before (L3986-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3986-L3987)

```diff
-         for (const sw of mo.m)
-           for (const dw of null !== (ww = this.keys.get(mo.d[sw])) && void 0 !== ww ? ww : []) {
+         for (const dm of LA.l)
+           for (const Hm of null !== (mm = this.keys.get(LA.e[dm])) && void 0 !== mm ? mm : []) {
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3993` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L3993) · [Before (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3993)

```diff
-           for (const ww of null !== (dw = this.keys.get(sw)) && void 0 !== dw ? dw : []) {
+           for (const mm of null !== (Hm = this.keys.get(dm)) && void 0 !== Hm ? Hm : []) {
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4003` → after: `L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4003) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4003)

```diff
-             for (const dw of null !== (xw = this.keys.get(ww)) && void 0 !== xw ? xw : []) {
+             for (const Hm of null !== (Um = this.keys.get(mm)) && void 0 !== Um ? Um : []) {
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4010-L4011` → after: `L4010-L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4010-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4010-L4011) · [Before (L4010-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4010-L4011)

```diff
-     var bv = xw(8531),
-       mv = xw(42862);
+     var BD = Um(8582),
+       PD = Um(43141);
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4019` → after: `L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4019) · [Before (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4019)

```diff
-         return xw ? `${ww} ${xw}` : String(ww)
+         return Um ? `${mm} ${Um}` : String(mm)
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4025` → after: `L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4025) · [Before (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4025)

```diff
-       ww === Os.nb.InputAction && sw === Os.Jb && cv.push(dw.getUint32(xw, !0))
+       mm === Ad.gb.InputAction && dm === Ad.yb && bD.push(Hm.getUint32(Um, !0))
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4027-L4028` → after: `L4027-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4027-L4028) · [Before (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4027-L4028)

```diff
-     var nv = xw(44695),
-       Vv = xw(42370);
+     var kD = Um(44994),
+       RD = Um(42618);
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4031-L4036` → after: `L4031-L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4031-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4031-L4036) · [Before (L4031-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4031-L4036)

```diff
-     var Pv = xw(7186);
-     var yv = xw(42496),
-       Ev = xw(42441),
-       fv = xw(42445),
-       Jv = xw(44704),
-       pv = xw(7);
+     var ND = Um(7201);
+     var sD = Um(42755),
+       pD = Um(42687),
+       MD = Um(42696),
+       KD = Um(45e3),
+       QD = Um(8);
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4039` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4039) · [Before (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4039)

```diff
-       const xw = pv.gb.encode(dw);
+       const Um = QD.qb.encode(Hm);
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4041` → after: `L4041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4041) · [Before (L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4041)

```diff
-         let xw = dw >= 0 ? 2 * dw : 2 * -dw - 1;
+         let Um = Hm >= 0 ? 2 * Hm : 2 * -Hm - 1;
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4049` → after: `L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4049) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4049)

```diff
-       const ww = [0, "w", "length", 2, 65, 1, "e", "resolv", "then", null, "postCo", "okies", 3, void 0, 98, 8, 16, "b", 4, "iFrIeD", 512, 25, "012345", "d", "c", "a", 15, 169, 166, 6, 5, 195, 1023, 63, 128, 12, 255, 212, 71, 235, 76, 32, 35, 24, 7, 18, 10, 19, 64, 65535, 223, 13 … [truncated]
+       const mm = ["length", 0, 1, 2, 3, 17, 8, 16, 31, "N9foHP", "Y", 512, "012345", 135, 145, "b", 104, 15, 4, 6, 32, 87, 5, 92, "e", "a", 29, 1023, 63, 128, 12, 186, 255, 120, 24, 7, 18, 10, 19, 64, 65535, "u", void 0, "resolv", "then", "postCo", "okies", !1, "Block ", "image " … [truncated]
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4052-L4056` → after: `L4052-L4184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4052-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4052-L4184) · [Before (L4052-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4052-L4056)

```diff
-       const sw = (ww[0], pv[ww[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         Kw = (ww[0], pv[ww[1]])("QkFCWUxPTg=="),
-         ow = (ww[0], pv[ww[1]])("QW5kZXNpdGU="),
-         vw = (ww[0], pv[ww[1]])("U21vb3RoIEdyYW5pdGU="),
-         Ow = (ww[0], pv[ww[1]])("RGlvcml0ZQ=="),
+       "YPHdk9" in Hm && function(...Hm) {
+         Fm(Hm[mm[0]] = mm[1], Hm[mm[25]] = function() {
+           var Hm, Um, dm = mm[1];
+ 
+           function xm(...Hm) {
+             return Hm[mm[0]] = mm[2], hm(Pm(km(Hm[mm[1]])))
+           }
+ 
+           function Am(mm, Hm) {
+             return hm(Lm(km(mm), km(Hm)))
+           }
+ 
+           function Dm(...Hm) {
+             return Hm[mm[0]] = mm[3], bm(Lm(km(Hm[mm[1]]), km(Hm[mm[2]])))
+           }
+ 
+ ... (117 more added lines; see GitHub link above)
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4058-L4059` → after: `L4186-L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4186-L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4186-L4187) · [Before (L4058-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4058-L4059)

```diff
-           "dB2Cud" in dw && function(...dw) {
-             dw[ww[2]] = ww[0]
+           "uxJMUR" in Hm && function(...Hm) {
+             Hm[mm[0]] = mm[1]
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4065-L4066` → after: `L4193-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4193-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4193-L4194) · [Before (L4065-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4065-L4066)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + ww[6]]: Sw
-           }] = await Promise.all([Promise[ww[7] + ww[6]]()[ww[8]]((() => xw(1584))), Promise[ww[7] + ww[6]]()[ww[8]]((() => xw(1481)))]), Cw = Ow.getHttpUrlFromWebSocketUrl(sw.endpoint), Hw = sw[ww[10] + ww[11]] === ww[9] ? ww[13] : await sw[ww[10] + ww[11]]();
+             ["postJsonWithMetricsCookiesAndCustomRespons" + mm[24]]: Lm
+           }] = await Promise.all([Promise[mm[43] + mm[24]]()[mm[44]]((() => Um(1478))), Promise[mm[43] + mm[24]]()[mm[44]]((() => Um(1385)))]), Fm = Bm.getHttpUrlFromWebSocketUrl(dm.endpoint), hm = null === dm[mm[45] + mm[46]] ? mm[42] : await dm[mm[45] + mm[46]]();
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4080` → after: `L4208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4208) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4080)

```diff
-             type: "nb",
+             type: "fh",
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4082` → after: `L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4210) · [Before (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4082)

```diff
-           }, ww[12])
+           }, mm[4])
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4087-L4103` → after: `L4215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4215) · [Before (L4087-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4087-L4103)

```diff
-       const Sw = (...xw) => (xw[ww[2]] = ww[3], "qpnpFl" in dw && function(...dw) {
-         dw[ww[2]] = ww[0];
-         const xw = require("path"),
-           {
-             version: sw
-           } = require("../../package"),
-           {
-             version: Kw
-           } = require("@redacted/enterprise-plugin/package"),
-           {
-             version: ow
-           } = require("@redacted/components/package"),
-           {
-             sdkVersion: vw
-           } = require("@redacted/enterprise-plugin");
-         require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), xw.resolve(__dirname, "../redacted.js")
- ... (1 more removed lines; see GitHub link above)
+       const Lm = (...Hm) => (Hm[mm[0]] = mm[3], Object.getOwnPropertyDescriptor(Hm[mm[1]], Hm[mm[2]]));
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4108-L4196` → after: `L4220-L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4220-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4220-L4225) · [Before (L4108-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4108-L4196)

```diff
-       iv = () => {
-         if ((ww[0], pv.G)(), Sw(navigator, sw) !== ww[13]) {
-           function xw() {
-             var dw = function(...dw) {
-               function xw(...dw) {
-                 return dw[ww[2]] = ww[3], Ow(ow(Ww(dw[ww[0]]), Ww(dw[ww[5]])))
-               }
- 
-               function Kw(...dw) {
-                 return dw[ww[2]] = ww[12],
-                   function(...dw) {
-                     var xw, sw, Kw, ow;
-                     for (Cw(dw[ww[2]] = ww[3], dw[ww[3]] = dw[ww[5]].length, dw[ww[12]] = Array()), dw[ww[31]] = Array(Math.ceil(dw[ww[0]].length / ww[3])), xw = ww[0]; xw < dw[ww[31]].length; xw++) dw[ww[31]][xw] = dw[ww[0]].charCodeAt(xw * ww[3]) << ww[15] | dw[ww[0]].charCodeA … [truncated]
-                     for (; dw[ww[31]].length > ww[0];) {
-                       for (Cw(ow = Array(), Kw = ww[0]), xw = ww[0]; xw < dw[ww[31]].length; xw++) Cw(Kw = (Kw << ww[16]) + dw[ww[31]][xw], sw = Math.floor(Kw / dw[ww[3]]), Kw -= sw * dw[ww[3]]), (ow.length > ww[0] || sw > ww[0]) && (ow[ow.length] = sw);
-                       Cw(dw[ww[12]][dw[ww[12]].length] = Kw, dw[ww[31]] = ow)
- ... (73 more removed lines; see GitHub link above)
+       vD = () => ((mm[1], QD.P)(), Lm(navigator, dm) !== mm[42] ? Am : Lm(window, xm) === mm[42] ? Dm : Bm), XD = async xm => {
+         try {
+           const dm = vD(),
+             {
+               retryTransientHttpFailures: Am
+             } = await Promise[mm[43] + mm[24]]()[mm[44]](((...dm) => (dm[mm[0]] = mm[1], "bm1DGu" in Hm && function(...Hm) {
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4198` → after: `L4227-L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4227-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4227-L4230) · [Before (L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4198)

```diff
-                 return dw[ww[2]] = ww[5], bw(dw[ww[0]], ww[3]) ^ bw(dw[ww[0]], ww[51]) ^ bw(dw[ww[0]], 22)
+                 Hm[mm[0]] = mm[2];
+                 const Um = {};
+                 for (let dm of Hm[mm[1]].replace(/[^w]/g, "").toLowerCase()) Um[dm] = Um[dm] + mm[2] || mm[2];
+                 return Um
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4201-L4202` → after: `L4233-L4238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4233-L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4233-L4238) · [Before (L4201-L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4201-L4202)

```diff
-               function Mw(...dw) {
-                 return dw[ww[2]] = ww[5], bw(dw[ww[0]], ww[29]) ^ bw(dw[ww[0]], 11) ^ bw(dw[ww[0]], ww[21])
+               function dm(Hm, Um) {
+                 const dm = buildCharMap(Hm),
+                   xm = buildCharMap(Um);
+                 for (let Am in dm)
+                   if (dm[Am] !== xm[Am]) return mm[47];
+                 return Object.keys(dm).length === Object.keys(xm).length || mm[47]
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4206` → after: `L4242-L4243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4242-L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4242-L4243) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4206)

```diff
-                 return dw[ww[2]] = ww[5], bw(dw[ww[0]], ww[44]) ^ bw(dw[ww[0]], ww[45]) ^ mw(dw[ww[0]], ww[12])
+                 Hm[mm[0]] = mm[2];
+                 return Am(Hm[mm[1]]) !== 1 / 0
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4210` → after: `L4247-L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4247-L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4247-L4252) · [Before (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4210)

```diff
-                 return bw(dw, 17) ^ bw(dw, ww[47]) ^ mw(dw, ww[46])
+                 if (!Hm) return -mm[2];
+                 const Um = Am(Hm.left),
+                   dm = Am(Hm.right),
+                   xm = Math.abs(Um - dm);
+                 if (Um === 1 / 0 || dm === 1 / 0 || xm > mm[2]) return 1 / 0;
+                 return Math.max(Um, dm) + mm[2]
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4212-L4251` → after: `L4254-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4254-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4254-L4258) · [Before (L4212-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4212-L4251)

```diff
- 
-               function Iw(...xw) {
-                 var sw, Kw, ow, vw, Ow, Ww, Sw, Hw, bw, mw, Iw, Pw;
-                 for (Cw(xw[ww[2]] = ww[3], xw[ww[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), xw[ww[17]] = new Array(ww[48])), Cw(xw[ww[0]][xw[ww[5]] >> ww[30]] |= ww[34] << ww[43] - xw[ww[5]] % ww[41], xw[ww[0 … [truncated]
-                   for (Cw(sw = xw[ww[3]][ww[0]], Kw = xw[ww[3]][ww[5]], ow = xw[ww[3]][ww[3]], vw = xw[ww[3]][ww[12]], Ow = xw[ww[3]][ww[18]], Ww = xw[ww[3]][ww[30]], Sw = xw[ww[3]][ww[29]], Hw = xw[ww[3]][ww[44]]), mw = ww[0]; mw < ww[48]; mw++) Cw(mw < ww[16] ? xw[ww[17]][mw] = … [truncated]
-                   Cw(xw[ww[3]][ww[0]] = Nw(sw, xw[ww[3]][ww[0]]), xw[ww[3]][ww[5]] = Nw(Kw, xw[ww[3]][ww[5]]), xw[ww[3]][ww[3]] = Nw(ow, xw[ww[3]][ww[3]]), xw[ww[3]][ww[12]] = Nw(vw, xw[ww[3]][ww[12]]), xw[ww[3]][ww[18]] = Nw(Ow, xw[ww[3]][ww[18]]), xw[ww[3]][ww[30]] = Nw(Ww, xw[ … [truncated]
-                 }
-                 return xw[ww[3]]
-               }
- 
-               function Nw(...dw) {
-                 return Cw(dw[ww[2]] = ww[3], dw[ww[50]] = (dw[ww[0]] & ww[49]) + (dw[ww[5]] & ww[49]), dw[ww[12]] = (dw[ww[0]] >> ww[16]) + (dw[ww[5]] >> ww[16]) + (dw[ww[50]] >> ww[16])), dw[ww[12]] << ww[16] | dw[ww[50]] & ww[49]
-               }
-               return Cw(dw[ww[2]] = ww[0], dw[-ww[21]] = ww[0], dw[ww[5]] = ""), dw[ww[24]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168007 … [truncated]
-                 hex: function(...dw) {
-                   return dw[ww[2]] = ww[5], vw(function(...dw) {
- ... (24 more removed lines; see GitHub link above)
+               Hm[mm[0]] = mm[1], window.__GLOBAL__HELPERS__ = {
+                 buildCharacterMap: Um,
+                 isAnagrams: dm,
+                 isBalanced: xm,
+                 getHeightBalanced: Am
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4253-L4263` → after: `L4260-L4261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4260-L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4260-L4261) · [Before (L4253-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4253-L4263)

```diff
-               return dw[ww[5]]
-             }, console.log(dw[ww[51]]))
-           }
-           "JgGy4v" in dw && Kw();
-           const vw = iv(),
-             {
-               retryTransientHttpFailures: Ow
-             } = await Promise[ww[7] + ww[6]]()[ww[8]]((() => xw(2602)));
-           await Ow(ww[57] + ww[58] + "post", ((...xw) => (xw[ww[2]] = ww[0], "EEq2wwA" in dw && function(...dw) {
-             dw[ww[2]] = ww[0]
-           }(), Ww(sw, "/images/" + vw + ".png", {
+             }(), Um(2479))));
+           await Am(mm[48] + mm[49] + "post", (() => Pm(xm, "/images/" + dm + ".png", {
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4265` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4263) · [Before (L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4265)

```diff
-           }, ww[0]))), 8e3)
+           }, mm[1])), 8e3)
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4267` → after: `L4265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4265) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4267)

```diff
-           console.error(ww[57] + ww[58] + "post failed:", ow)
+           console.error(mm[48] + mm[49] + "post failed:", dm)
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4271` → after: `L4269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4269) · [Before (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4271)

```diff
-     var Av = xw(44628);
+     var tD = Um(44899);
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4277-L4278` → after: `L4275-L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4275-L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4275-L4276) · [Before (L4277-L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4277-L4278)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
-         const vw = null !== (Kw = ow.fetch) && void 0 !== Kw ? Kw : fetch;
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
+         const Dm = null !== (xm = Am.fetch) && void 0 !== xm ? xm : fetch;
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4303` → after: `L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4301) · [Before (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4303)

```diff
-         (0, Wx.p)(ww);
+         (0, DU.A)(mm);
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4306` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4304) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4306)

```diff
-             this.abort((0, Wx.g)(ww))
+             this.abort((0, DU.i)(mm))
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4315` → after: `L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4313) · [Before (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4315)

```diff
-           if ((0, Wx.p)(ww), !dw) throw Kw;
+           if ((0, DU.A)(mm), !Hm) throw xm;
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4320` → after: `L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4318) · [Before (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4320)

```diff
-         if ((0, Wx.p)(ww), !(this.ageMs() > jv)) return this.use = "taken", sw;
+         if ((0, DU.A)(mm), !(this.ageMs() > jD)) return this.use = "taken", dm;
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4328` → after: `L4326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L4326) · [Before (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4328)

```diff
-           if (!(xw instanceof sd.n) || xw.code !== sw.b.duplicateLobbyNameError.code || 0 === Kw) throw xw;
+           if (!(Um instanceof dH.l) || Um.code !== dm.d.duplicateLobbyNameError.code || 0 === xm) throw Um;
```
