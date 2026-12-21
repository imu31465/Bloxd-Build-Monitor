# Changed — Bundle Modifications Report (Part 015 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `15 / 73` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 21. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8163-L8203` → after: `L202-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L202-L204) · [Before (L8163-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8163-L8203)

```diff
-     const Tk = 65536,
-       ck = 2 ** 32;
-     class yk extends wk {
-       constructor() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         if (super(), this.buffer = null, this._maxPos = 0, !kk || "object" !== typeof kk) throw new TypeError("BufferTarget options, when provided, must be an object.");
-         if (void 0 !== kk.onFinalize && "function" !== typeof kk.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
-         if (this._options = kk, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
-           this._buffer = new ArrayBuffer(Tk, {
-             maxByteLength: ck
-           })
-         } catch {
-           this._buffer = new ArrayBuffer(Tk), this._supportsResize = !1
-         } else this._buffer = new ArrayBuffer(Tk);
-         this._bytes = new Uint8Array(this._buffer)
-       }
- ... (25 more removed lines; see GitHub link above)
+ 
+     function DE(EE, mE) {
+       return `camera set by ${lE.get(EE[mE+1])}: heading ${`${UE(EE[mE+2])} -> ${UE(EE[mE+4])}`} deg, pitch ${`${UE(EE[mE+3])} -> ${UE(EE[mE+5])}`} deg, at ${EE[mE].toFixed(1)} ms`
```

#### 22. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8205-L8214` → after: `L206-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L206-L211) · [Before (L8205-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8205-L8214)

```diff
-     class Uk extends wk {
-       _start() {}
-       _write(kk, Rk) {
-         this._dispatchWrite(Rk, Rk + kk.byteLength)
-       }
-       async _flush() {}
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
+     var qE = XE(41596),
+       CE = XE(1255);
+     const IE = 2;
+ 
+     function cE(EE) {
+       return Number.isFinite(EE) ? String(Math.round(10 * EE) / 10) : String(EE)
```

#### 23. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8216-L8222` → after: `L213-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L213-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L213-L219) · [Before (L8216-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8216-L8222)

```diff
-     class Ak extends wk {
-       constructor(kk, Rk) {
-         super(), this._baseTarget = kk, this._offset = Rk
-       }
-       _start() {}
-       _write(kk, Rk) {
-         this._baseTarget._write(kk, this._offset + Rk), this._dispatchWrite(Rk, Rk + kk.byteLength)
+ 
+     function LE(EE) {
+       return Number.isFinite(EE) ? EE.toFixed(1) : String(EE)
+     }
+     class ME {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.BmE = 0, this.pastLimit = 0, this.lockSkips = 0, this.jL = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8224-L8225` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L221-L222) · [Before (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8224-L8225)

```diff
-       _flush() {
-         return this._baseTarget._flush()
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.BmE > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 25. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8227-L8228` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L224-L225) · [Before (L8227-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8227-L8228)

```diff
-       async _finalize() {
-         this._emit("finalized")
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
```

#### 26. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8230-L8232` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L227-L228) · [Before (L8230-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8230-L8232)

```diff
-       async _close() {}
-       _setMonotonicity(kk) {
-         super._setMonotonicity(kk), this._baseTarget._setMonotonicity(kk)
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
```

#### 27. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8234-L8238` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L230-L231) · [Before (L8234-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8234-L8238)

```diff
-     }
-     class Ck {
-       constructor(kk, Rk) {
-         if (this.rootPath = kk, this.getTarget = Rk, "string" !== typeof kk) throw new TypeError("rootPath must be a string.");
-         if ("function" !== typeof Rk) throw new TypeError("getTarget must be a function.")
+       hasEvent() {
+         return this.BmE > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 28. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8254-L8265` → after: `L235-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L235-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L235-L302) · [Before (L8254-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8254-L8265)

```diff
-       constructor(kk, Rk) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, kk._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = kk, kk._setMonotonicity(Rk), kk._writerAcquired = !0
-       }
-       start() {
-         (0, rk.O)(!this.started), this.target._start(), this.started = !0
-       }
-       write(kk) {
-         (0, rk.O)(this.started && !this.finalized), this.maybeTrackWrites(kk), this.target._write(kk, this.pos), this.pos += kk.byteLength
-       }
-       seek(kk) {
-         this.pos = kk
+       constructor() {
+         var EE = this;
+         this.topicOn = (0, OE.k)("look"), this.remote = (0, OE.m)(), this.tally = new ME, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(mE) {
+           let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (qE.i.step(mE, XE), !EE.topicOn) return;
+           const uE = mE[XE],
+             OE = mE[XE + 1],
+             pE = mE[XE + 2],
+             lE = mE[XE + 3],
+             UE = mE[XE + 4],
+             DE = mE[XE + 5],
+             CE = mE[XE + 6],
+             IE = mE[XE + 7],
+             ME = mE[XE + 8],
+             eE = mE[XE + 9],
+             AE = EE.tally;
+ ... (52 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8267-L8268` → after: `L304-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L304-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L304-L318) · [Before (L8267-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8267-L8268)

```diff
-       getPos() {
-         return this.pos
+       start(EE, mE) {
+         if (qE.i.start(EE, null !== document.pointerLockElement), this.takes = mE, this.topicOn) {
+           const {
+             screen: mE
+           } = window;
+           (0, OE.f)("look", `start: ${EE} client, dpr ${window.devicePixelRatio}, screen ${mE.width}x${mE.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, (0, CE.b)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror" … [truncated]
+             for (const EE of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(EE, this.onPointer, {
+               capture: !0,
+               passive: !0
+             });
+           this.topicOn && !this.remote && (0, OE.e)("look", (() => qE.i.dumpText()))
+         }
```

#### 30. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8270-L8271` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L320-L322) · [Before (L8270-L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8270-L8271)

```diff
-       async flush() {
-         return (0, rk.O)(this.started && !this.finalized), this.target._flush()
+       outlier(EE) {
+         const mE = this.tally;
+         mE.outliers >= 20 ? mE.suppressed++ : (mE.outliers++, (0, OE.f)("look", EE))
```

#### 31. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8273-L8274` → after: `L324-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L324-L326) · [Before (L8273-L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8273-L8274)

```diff
-       async finalize() {
-         (0, rk.O)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+       eventOutlier(EE) {
+         const mE = this.tally;
+         mE.eventLines >= 10 ? mE.suppressed++ : (mE.eventLines++, (0, OE.f)("look", EE))
```

#### 32. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8276-L8281` → after: `L328-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L328-L333) · [Before (L8276-L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8276-L8281)

```diff
-       maybeTrackWrites(kk) {
-         if (!this.trackedWrites) return;
-         let Rk = this.getPos();
-         if (Rk < this.trackedStart) {
-           if (Rk + kk.byteLength <= this.trackedStart) return;
-           kk = kk.subarray(this.trackedStart - Rk), Rk = 0
+       takeRecords() {
+         if (null === this.takes) return;
+         const EE = this.takes.look();
+         if (EE.length >= IE) {
+           this.counted(qE.b.stepsLost, EE[0]), this.counted(qE.b.droppedCopies, EE[1]);
+           for (let mE = IE; mE + qE.c <= EE.length; mE += qE.c) this.record(EE, mE)
```

#### 33. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8283-L8288` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L335-L338) · [Before (L8283-L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8283-L8288)

```diff
-         const jk = Rk + kk.byteLength - this.trackedStart;
-         let rk = this.trackedWrites.byteLength;
-         for (; rk < jk;) rk *= 2;
-         if (rk !== this.trackedWrites.byteLength) {
-           const kk = new Uint8Array(rk);
-           kk.set(this.trackedWrites, 0), this.trackedWrites = kk
+         const mE = this.takes.cameraSets();
+         if (mE.length >= uE.u) {
+           this.counted(qE.b.cameraSetsLost, mE[0]);
+           for (let EE = uE.u; EE + uE.w <= mE.length; EE += uE.w) qE.i.cameraSet(mE, EE), this.topicOn && (this.tally.cameraSets++, this.outlier(DE(mE, EE)))
```

#### 34. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8292-L8293` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L341-L348) · [Before (L8292-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8292-L8293)

```diff
-       startTrackingWrites() {
-         this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
+       droppedCopy() {
+         this.counted(qE.b.droppedCopies, 1)
+       }
+       counted(EE, mE) {
+         if (0 === mE) return;
+         if (qE.i.change(EE, mE), !this.topicOn) return;
+         const XE = this.tally;
+         EE === qE.b.droppedCopies ? XE.dropped += mE : EE === qE.b.stepsLost ? XE.lost += mE : XE.cameraSetsLost += mE
```

#### 35. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8295-L8302` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L350-L351) · [Before (L8295-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8295-L8302)

```diff
-       stopTrackingWrites() {
-         if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
-         const kk = {
-           data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
-           start: this.trackedStart,
-           end: this.trackedEnd
-         };
-         return this.trackedWrites = null, kk
+       endTake() {
+         this.takeRecords(), this.takes = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/311.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/311.js#L4-L6)

```diff
-   45691: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => Qk
+   41605: (EE, mE, XE) => {
+     XE.d(mE, {
+       showInterestPopup: () => DE
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L9` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/311.js#L8-L13) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/311.js#L8-L9)

```diff
-     var rk = jk(41346),
-       Yk = jk.n(rk);
+     XE(7108);
+     var uE = XE(86),
+       OE = XE(1850),
+       pE = XE(7116),
+       lE = XE(6751),
+       UE = XE(1412);
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L12-L31` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/311.js#L16-L30) · [Before (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/311.js#L12-L31)

```diff
-       return Yk()('/*! For license information please see replayMoments.worker.778b741d.worker.js.LICENSE.txt */\n(()=>{var kk={13:(kk,Rk,jk)=>{var rk=jk(19),Yk=jk(34);kk.exports={Protocol:rk.Service,assemble:rk.assembleProtocol},Yk.copyOwnProperties(rk,kk.exports)},19:(kk,Rk,jk) … [truncated]
-     }
-   },
-   41346: kk => {
-     kk.exports = function(kk, Rk, jk, rk) {
-       var Yk = self || window;
-       try {
-         try {
-           var Qk;
-           try {
-             Qk = new Yk.Blob([kk])
-           } catch (yk) {
-             (Qk = new(Yk.BlobBuilder || Yk.WebKitBlobBuilder || Yk.MozBlobBuilder || Yk.MSBlobBuilder)).append(kk), Qk = Qk.getBlob()
-           }
-           var wk = Yk.URL || Yk.webkitURL,
-             Tk = wk.createObjectURL(Qk),
- ... (4 more removed lines; see GitHub link above)
+       const EE = {
+         saved: !1
+       };
+       return OE.NotificationProvider.showCustomPopup({
+         body: mE => (0, UE.jsx)(qE, {
+           onSave: XE => {
+             EE.saved = !0, (0, lE.l)(XE), mE()
+           },
+           onSkip: mE
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           EE.saved || (0, lE.n)("popup")
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L33-L36` → after: `L32-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L32-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/311.js#L32-L46) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/311.js#L33-L36)

```diff
-       } catch (yk) {
-         if (!rk) throw Error("Inline worker is not supported");
-         return new Yk[Rk](rk, jk)
-       }
+       })
+     }
+ 
+     function qE(EE) {
+       let {
+         onSave: mE,
+         onSkip: XE
+       } = EE;
+       return (0, uE.useEffect)((() => {
+         (0, lE.h)()
+       }), []), (0, UE.jsx)(pE.d, {
+         onSave: mE,
+         onSkip: XE,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L4)

```diff
-   66035: (kk, Rk, jk) => {
+   41639: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L6-L7)

```diff
-       loadGlbAsset: () => pR,
-       loadGlbTree: () => aR
+       PartyStripFigures: () => TE
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L9-L11` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L8-L16) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L9-L11)

```diff
-     var rk = jk(43363),
-       Yk = jk(835),
-       Qk = jk(1545);
+     var uE = XE(86),
+       OE = XE(7212),
+       pE = XE(38912),
+       lE = XE(41642),
+       UE = XE(41655),
+       DE = XE(7205),
+       qE = XE(41116),
+       CE = XE(41125),
+       IE = XE(7210);
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L14` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L19) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L14)

```diff
-       return (0, Yk.isThroughDiscordProxy)() ? `https://${Qk.b.discordDomain}/${kk.href}` : kk.href
+       return (0, qE.b)(EE)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L16-L213` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L21-L35) · [Before (L16-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L16-L213)

```diff
-     const Tk = {
-       scriptUrl: wk(new jk.U(jk(66038))),
-       wasmBinaryUrl: wk(new jk.U(jk(66045)))
-     };
-     var ck = jk(3373),
-       yk = jk(41346),
-       Uk = jk.n(yk);
- 
-     function Ak() {
-       return Uk()('(()=>{class kk extends Error{}function Rk(Rk,jk){const rk=Rk._malloc(jk);if(0===rk)throw new kk(`Draco: the decoder\'s heap refused ${jk} bytes`);return rk}function jk(jk,rk,Yk,Qk){let wk=null,Tk=null,ck=null;try{wk=new jk.Decoder,Tk=new jk.DecoderBuffer,Tk.Ini … [truncated]
-     }
-     var Ck = jk(117),
-       Ek = jk(6883),
-       Gk = jk(1026);
-     const Lk = 2;
-     const Dk = 1e3;
- ... (182 more removed lines; see GitHub link above)
+     class LE {
+       constructor(EE, mE, XE) {
+         this.container = EE, this.onDone = XE, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.KI = () => {
+           this.frame++;
+           let EE = !1,
+             mE = 0;
+           if (this.keys.forEach(((XE, uE) => {
+               var OE;
+               if (void 0 !== IE.e.current().still(XE)) return;
+               mE++;
+               const pE = function(EE, mE, XE) {
+                 const uE = EE.getBoundingClientRect(),
+                   OE = uE.left + mE * uE.width / XE,
+                   pE = uE.left + (mE + 1) * uE.width / XE,
+                   lE = (OE + pE) / 2;
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L215-L244` → after: `L37-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L37-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L37-L48) · [Before (L215-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L215-L244)

```diff
-                 const ck = [];
-                 if (wk) {
-                   const jk = {
-                     vertices: kk.accessors[Rk.attributes.POSITION].count,
-                     indices: void 0 === Rk.indices ? 0 : kk.accessors[Rk.indices].count,
-                     components: {}
-                   };
-                   Tk = {
-                     bufferView: Bk(wk.bufferView),
-                     attributeIds: {},
-                     normalized: {},
-                     expected: jk
-                   };
-                   for (const [rk, Yk] of Zk.h) {
-                     const Qk = wk.attributes[rk];
-                     if (void 0 === Qk) continue;
- ... (14 more removed lines; see GitHub link above)
+                 for (const eE of EE.querySelectorAll("canvas")) {
+                   const EE = eE.getBoundingClientRect();
+                   "hidden" === eE.style.visibility || 0 === EE.width || lE < EE.left || lE >= EE.right || (null === UE || Math.abs(EE.left + EE.width / 2 - lE) < Math.abs(UE.rect.left + UE.rect.width / 2 - lE)) && (UE = {
+                     canvas: eE,
+                     rect: EE
+                   })
+                 }
+                 if (null === UE) return null;
+                 const {
+                   canvas: DE,
+                   rect: qE
+                 } = UE, CE = DE.width / qE.width, IE = Math.max(qE.top, uE.top), cE = Math.min(qE.bottom, uE.bottom), LE = Math.round((Math.max(qE.left, OE) - qE.left) * CE), ME = Math.round((IE - qE.top) * CE);
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L246-L252` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L50-L54) · [Before (L246-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L246-L252)

```diff
-                   index: jk,
-                   mode: null !== (Yk = Rk.mode) && void 0 !== Yk ? Yk : 4,
-                   attributes: ck,
-                   indices: wk || void 0 === Rk.indices ? null : dk(Rk.indices),
-                   position: void 0 === Rk.attributes.POSITION ? null : dk(Rk.attributes.POSITION),
-                   material: null !== (Qk = Rk.material) && void 0 !== Qk ? Qk : null,
-                   draco: Tk
+                   canvas: DE,
+                   x: LE,
+                   y: ME,
+                   width: Math.round((Math.min(qE.right, pE) - qE.left) * CE) - LE,
+                   height: Math.round((cE - qE.top) * CE) - ME
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L254-L429` → after: `L56-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L56-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L56-L82) · [Before (L254-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L254-L429)

```diff
-               }));
-               return {
-                 index: jk,
-                 name: Rk.name,
-                 primitives: rk,
-                 extras: Rk.extras
-               }
-             })),
-             qk = (null !== (Qk = kk.nodes) && void 0 !== Qk ? Qk : []).map(((kk, Rk) => {
-               var jk, rk;
-               return {
-                 index: Rk,
-                 name: kk.name,
-                 children: null !== (jk = kk.children) && void 0 !== jk ? jk : [],
-                 mesh: null !== (rk = kk.mesh) && void 0 !== rk ? rk : null,
-                 translation: kk.translation,
- ... (160 more removed lines; see GitHub link above)
+               }(this.container, uE, this.keys.length);
+               if (null === pE) return void this.shownSince.delete(uE);
+               const lE = null !== (OE = this.shownSince.get(uE)) && void 0 !== OE ? OE : this.frame;
+               if (this.shownSince.set(uE, lE), EE || this.frame - lE < 20) return;
+               EE = !0;
+               const UE = (0, CE.i)(pE);
+               null !== UE ? (IE.e.keep(XE, UE), mE--) : this.shownSince.set(uE, this.frame)
+             })), 0 === mE) return this.stop(), void this.onDone();
+           this.cancelFrame = cE(this.KI)
+         }, this.keys = (0, IE.d)(mE), this.endAfter(6e4), this.cancelFrame = cE(this.KI)
+       }
+       drawn() {
+         this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
+       }
+       stop() {
+         this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L432-L527` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L85-L90) · [Before (L432-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L432-L527)

```diff
-       const jk = Rk.attributes.map((kk => {
-         let {
-           kind: Rk,
-           data: jk,
-           size: rk,
-           byteOffset: Yk,
-           byteStride: Qk,
-           normalized: wk
-         } = kk;
-         return {
-           kind: Rk,
-           data: jk,
-           offset: Yk,
-           stride: Qk,
-           components: rk,
-           glType: 5120 + sk.indexOf(jk.constructor),
- ... (80 more removed lines; see GitHub link above)
+       const [XE, OE] = (0, uE.useState)(new Map), pE = (0, uE.useRef)(EE);
+       pE.current = EE;
+       const lE = JSON.stringify(EE.map((EE => EE.name)));
+       return (0, uE.useEffect)((() => {
+         const EE = pE.current.map((EE => EE.name)).filter((EE => "" !== EE));
+         if (!mE || 0 === EE.length) return;
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L530-L547` → after: `L93-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L93-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L93-L113) · [Before (L530-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L530-L547)

```diff
-             const rk = kk.nodes[Rk];
-             if (this.parents.has(rk)) throw new Zk.k(`/nodes/${Rk}: Invalid recursive node hierarchy`);
-             this.parents.set(rk, jk);
-             const wk = null === rk.mesh ? [] : kk.meshes[rk.mesh].primitives,
-               Tk = wk.map((kk => {
-                 const Rk = wk.length > 1;
-                 return {
-                   name: Rk ? `${hk(rk)}_primitive${kk.index}` : hk(rk),
-                   node: rk,
-                   primitive: kk,
-                   part: Rk,
-                   geometry: null
-                 }
-               }));
-             this.uses.set(rk, Tk);
-             const ck = null !== rk.mesh && Yk.has(rk.mesh);
- ... (2 more removed lines; see GitHub link above)
+             const uE = setTimeout((() => {
+               XE.delete(uE), mE()
+             }), EE);
+             XE.add(uE)
+           },
+           lE = EE => {
+             uE(2e4 + 2e4 * Math.random(), (() => {
+               const mE = pE.current.find((mE => mE.name === EE));
+               if (void 0 === mE) return;
+               if (document.hidden) return void lE(EE);
+               const XE = (0, AE.Lb)(function(EE) {
+                 const mE = (0, ME.j)(EE.cosmetics.emote);
+                 return mE.length > 0 ? mE : eE.h
+               }(mE));
+               OE((mE => new Map(mE).set(EE, XE))), uE((0, PE.e)(XE) + 250, (() => {
+                 OE((mE => {
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L549-L550` → after: `L115-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L115-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L115-L121) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L549-L550)

```diff
-         for (const wk of kk.rootNodes) Qk(wk, null);
-         this.primitives = kk.nodes.flatMap((kk => {
+         for (const mE of EE) lE(mE);
+         return () => {
+           for (const EE of XE) clearTimeout(EE);
+           OE(new Map)
+         }
+       }), [mE, lE]), (0, uE.useMemo)((() => {
+         if (0 !== XE.size) return EE.map((EE => {
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L552` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L123) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L552)

```diff
-           return null !== (Rk = this.own.get(kk)) && void 0 !== Rk ? Rk : []
+           return null !== (mE = XE.get(EE.name)) && void 0 !== mE ? mE : null
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L554-L711` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L125) · [Before (L554-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L554-L711)

```diff
-       }
-       decodeGeometries() {
-         const kk = new Map;
-         return Promise.all(this.primitives.map((async Rk => {
-           const {
-             primitive: jk
-           } = Rk, rk = jk.draco;
-           let Yk = rk ? kk.get(rk.bufferView.index) : Promise.resolve(Vk(jk));
-           Yk || (Yk = Jk(jk, this.decode).then((kk => uk(jk, kk))), kk.set(rk.bufferView.index, Yk)), Rk.geometry = await Yk
-         })))
-       }
-       parentOf(kk) {
-         var Rk;
-         return null !== (Rk = this.parents.get(kk)) && void 0 !== Rk ? Rk : null
-       }
-       meshesUnder(kk) {
- ... (142 more removed lines; see GitHub link above)
+       }), [EE, XE])
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L713-L763` → after: `L127-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L127-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L127-L154) · [Before (L713-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L713-L763)

```diff
-     class AR {
-       constructor(kk, Rk) {
-         this.OR = kk, this.decode = Rk, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(kk) {
-         let Rk = this.viewData.get(kk.index);
-         return Rk || (Rk = this.bufferData.then((() => kk.bytes)), this.viewData.set(kk.index, Rk)), Rk
-       }
-       viewBuffer(kk) {
-         let Rk = this.viewBuffers.get(kk.index);
-         return Rk || (Rk = this.viewBytes(kk).then((kk => new((0, wR.d)().GA)(this.OR.YB(), kk, !1))), this.viewBuffers.set(kk.index, Rk)), Rk
-       }
-       vertexBuffer(kk, Rk) {
-         const {
-           kind: jk,
-           data: rk
- ... (35 more removed lines; see GitHub link above)
+     var JE = XE(1412);
+     const TE = (0, uE.memo)((function(EE) {
+       let {
+         people: mE,
+         onShown: XE,
+         onStills: qE
+       } = EE;
+       const CE = (0, uE.useRef)(null),
+         IE = (0, uE.useRef)(XE);
+       IE.current = XE;
+       const cE = (0, uE.useRef)(!1),
+         ME = (0, uE.useRef)(null),
+         eE = mE.map((EE => Object.entries((0, OE.k)(EE.cosmetics)))),
+         AE = JSON.stringify(eE),
+         PE = (0, uE.useMemo)((() => {
+           const EE = eE.map(((EE, mE) => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L792-L810` → after: `L157-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L157-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L157-L184) · [Before (L792-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L792-L810)

```diff
-           ck.setVerticesBuffer(kk, Tk.vertexCount)
-         })));
-         return (0, cR.f)(Rk) && (jk.hasVertexAlpha = !0), Promise.all(wk).then((() => (ck.link(Tk), ck)))
-       }
-     }
-     var CR, ER = jk(44922),
-       GR = jk(43688),
-       LR = jk(45247),
-       DR = jk(44837),
-       bR = jk(44908),
-       BR = jk(3354),
-       IR = jk(44892);
- 
-     function dR(kk, Rk) {
-       kk.metadata = kk.metadata || {};
-       const jk = kk._internalMetadata = kk._internalMetadata || {},
- ... (3 more removed lines; see GitHub link above)
+         }), [AE]),
+         TE = void 0 !== qE,
+         yE = oE(mE, !TE),
+         bE = (0, uE.useMemo)((() => void 0 === yE ? PE : {
+           ...PE,
+           emotes: yE
+         }), [PE, yE]);
+       return (0, UE.c)(CE, pE.g, bE), (0, uE.useEffect)((() => {
+         var EE;
+         cE.current = !1, null === (EE = IE.current) || void 0 === EE || EE.call(IE, !1)
+       }), [PE]), (0, uE.useEffect)((() => {
+         if (!TE) return;
+         const EE = new LE(CE.current, mE, qE);
+         return cE.current && EE.drawn(), ME.current = EE, () => {
+           EE.stop(), ME.current = null
+         }
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L812-L816` → after: `L186-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L186-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L186-L201) · [Before (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L812-L816)

```diff
-     function lR(kk, Rk) {
-       if (Rk && Object.keys(Rk).length > 0) {
-         const jk = kk.metadata = kk.metadata || {};
-         (jk.lX = jk.lX || {}).extras = Rk
-       }
+     function pE(EE, mE, XE) {
+       const pE = (0, uE.useRef)(null),
+         {
+           width: lE,
+           height: UE
+         } = (0, OE.d)(EE);
+       (0, uE.useEffect)((() => {
+         const XE = mE(EE.current);
+         return pE.current = XE, () => {
+           XE.close(), pE.current = null
+         }
+       }), [EE, mE]), (0, uE.useEffect)((() => {
+         lE <= 0 || UE <= 0 || pE.current.resize(lE, UE)
+       }), [lE, UE]), (0, uE.useEffect)((() => {
+         pE.current.show(XE)
+       }), [XE])
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L820-L847` → after: `L214-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L214-L219) · [Before (L820-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L820-L847)

```diff
-       Rk.position = kk.translation ? GR.j.FromArray(kk.translation) : GR.j.Zero(), Rk.rotationQuaternion = kk.rotation ? GR.e.FromArray(kk.rotation) : GR.e.Identity(), Rk.XA = kk.scale ? GR.j.FromArray(kk.scale) : GR.j.One()
-     }
-     class qR {
-       constructor(kk, Rk) {
-         if (this.OR = kk, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Rk) {
-           const Rk = kk.YB(),
-             jk = kk.H6.add((() => {
-               this.dispose()
-             })),
-             rk = Rk.Trk.add((() => {
-               for (const kk of [...this.geometries, ...this.meshes, ...this.textures]) kk._rebuild()
-             }));
-           this.release = () => {
-             kk.H6.remove(jk), Rk.Trk.remove(rk)
-           }
-         }
- ... (12 more removed lines; see GitHub link above)
+       let [XE, uE, OE] = EE;
+       return [0, .5, 1].map((EE => ({
+         timeFraction: EE,
+         rotation: {
+           Ep: "catmull-rom-spline",
+           point: [XE, uE, OE + (.5 === EE ? mE : 0)]
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L849-L1027` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L221) · [Before (L849-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L849-L1027)

```diff
-       }
-       dispose() {
-         var kk;
-         for (const Rk of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const kk of Rk.slice()) kk.dispose();
-           Rk.length = 0
-         }
-         null === (kk = this.release) || void 0 === kk || kk.call(this), this.release = null
-       }
-     }
-     class nR {
-       constructor(kk, Rk, jk, rk, Yk, Qk, wk) {
-         this.asset = kk, this.OR = Rk, this.tree = jk, this.geometryData = Yk, this.materials = Qk, this.lite = wk, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = rk ? jk : null
-       }
-       create(kk) {
-         if (this.lite) return kk();
- ... (163 more removed lines; see GitHub link above)
+       })))
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1030-L1068` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L224-L251) · [Before (L1030-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L1030-L1068)

```diff
-     function KR() {
-       ER.i.dracoDecodes = Sk.decodes, ER.i.dracoWorkersStarted = Sk.workersStarted, ER.i.dracoMostWorkers = Sk.mostWorkers
-     }
-     async function aR(kk, Rk, jk, Yk, Qk) {
-       try {
-         return await async function(kk, Rk, jk, Yk, Qk, wk) {
-           var Tk;
-           let ck;
-           const yk = null === (Tk = (0, BR.g)()) || void 0 === Tk ? void 0 : Tk.JA,
-             Uk = null !== yk && void 0 !== yk && yk.JH && Rk === yk.e_() ? yk : null,
-             Ak = Qk && !Uk;
-           return await QR(kk, Rk, jk, Yk, rk.d, (kk => (ck = new qR(Rk, Ak), new nR(kk, Rk, ck, Ak, new AR(Rk, Yk), wk, Uk).load())), !Qk), ck
-         }(kk, Rk, jk, zk, Yk, Qk)
-       } finally {
-         KR()
-       }
- ... (23 more removed lines; see GitHub link above)
+     function lE(EE, mE, XE) {
+       return {
+         rO: 3200,
+         loop: !0,
+         dO: {
+           Root: {
+             timeline: [0, .5, 1].map((EE => ({
+               timeFraction: EE,
+               position: {
+                 Ep: "catmull-rom-spline",
+                 point: [0, .5 === EE ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((EE => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1082-L1087` → after: `L256-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L256-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/312.js#L256-L261) · [Before (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/312.js#L1082-L1087)

```diff
-   },
-   66038: (kk, Rk, jk) => {
-     kk.exports = jk.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
-   },
-   66045: (kk, Rk, jk) => {
-     kk.exports = jk.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
+     const UE = lE([0, 0, 0], [0, 0, 0], .07),
+       DE = (0, OE.d)((0, uE.b)(UE), "mobIdle"),
+       qE = lE([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       CE = lE([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       IE = (0, OE.d)((0, uE.b)(qE), "gunReady"),
+       cE = (0, OE.d)((0, uE.b)(CE), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   66049: (kk, Rk, jk) => {
+   53979: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/313.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/313.js#L6)

```diff
-       default: () => Qk
+       PostMatchWinners: () => LE
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L9` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/313.js#L8-L74) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/313.js#L8-L9)

```diff
-     var rk = jk(41346),
-       Yk = jk.n(rk);
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(38912),
+       UE = XE(41642),
+       DE = XE(41655),
+       qE = XE(2682),
+       CE = XE(41944),
+       IE = XE(41951),
+       cE = XE(1412);
+     const LE = (0, uE.memo)((function(EE) {
+       var mE, XE;
+       let {
+         view: OE
+       } = EE;
+       const LE = (0, qE.k)("players"),
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L11-L12` → after: `L76-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L76-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/313.js#L76-L91) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/313.js#L11-L12)

```diff
-     function Qk() {
-       return Yk()('/*! For license information please see dgk76.procGen.worker.5ce73ff7.worker.js.LICENSE.txt */\n(()=>{var kk={58:kk=>{const Rk="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,jk=()=>Rk.now(),rk=kk=>kk===1/0||(kk=> … [truncated]
+     function pE(EE, mE, XE) {
+       const pE = (0, uE.useRef)(null),
+         {
+           width: lE,
+           height: UE
+         } = (0, OE.d)(EE);
+       (0, uE.useEffect)((() => {
+         const XE = mE(EE.current);
+         return pE.current = XE, () => {
+           XE.close(), pE.current = null
+         }
+       }), [EE, mE]), (0, uE.useEffect)((() => {
+         lE <= 0 || UE <= 0 || pE.current.resize(lE, UE)
+       }), [lE, UE]), (0, uE.useEffect)((() => {
+         pE.current.show(XE)
+       }), [XE])
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L15-L24` → after: `L94-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L94-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/313.js#L94-L141) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/313.js#L15-L24)

```diff
-   41346: kk => {
-     kk.exports = function(kk, Rk, jk, rk) {
-       var Yk = self || window;
-       try {
-         try {
-           var Qk;
-           try {
-             Qk = new Yk.Blob([kk])
-           } catch (yk) {
-             (Qk = new(Yk.BlobBuilder || Yk.WebKitBlobBuilder || Yk.MozBlobBuilder || Yk.MSBlobBuilder)).append(kk), Qk = Qk.getBlob()
+   41642: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => cE,
+       e: () => IE,
+       i: () => DE
+     });
+     var uE = XE(41651),
+       OE = XE(41649);
+ 
+     function pE(EE, mE) {
+       let [XE, uE, OE] = EE;
+       return [0, .5, 1].map((EE => ({
+         timeFraction: EE,
+         rotation: {
+           Ep: "catmull-rom-spline",
+           point: [XE, uE, OE + (.5 === EE ? mE : 0)]
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   44281: (kk, Rk, jk) => {
+   41649: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L560-L564` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/314.js#L9-L17) · [Before (L560-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/314.js#L560-L564)

```diff
-     const rk = 1024,
-       Yk = 1024 * rk;
- 
-     function Qk(kk) {
-       return (kk / Yk).toFixed(1)
+     const uE = new WeakMap;
+ 
+     function OE(EE, mE) {
+       return uE.set(EE, mE), EE
+     }
+ 
+     function pE(EE) {
+       var mE;
+       return null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : null
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L567` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/314.js#L20) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/314.js#L567)

```diff
-   44262: (kk, Rk, jk) => {
+   41651: (EE, mE, XE) => {
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L569-L571` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/314.js#L22) · [Before (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/314.js#L569-L571)

```diff
-       c: () => Tk,
-       g: () => Yk,
-       k: () => wk
+       b: () => UE
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L573-L577` → after: `L24-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L24-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/314.js#L24-L125) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/314.js#L573-L577)

```diff
-     var rk = jk(44058);
-     const Yk = {
-       reason: "none",
-       blurToHideMs: NaN,
-       lockLossToHideMs: NaN
+     let uE = function(EE) {
+         return EE[EE.Linear = 0] = "Linear", EE[EE.CatmullRomSpline = 1] = "CatmullRomSpline", EE
+       }({}),
+       OE = function(EE) {
+         return EE[EE.NoLoop = 0] = "NoLoop", EE[EE.LoopOnLastFrame = 1] = "LoopOnLastFrame", EE[EE.HoldOnLastFrame = 2] = "HoldOnLastFrame", EE
+       }({});
+     var pE = XE(460),
+       lE = XE(2595);
+ 
+     function UE(EE) {
+       if ("rO" in EE) return hE.createAnimationScript(EE);
+       return new qE(EE).createAnimationScript()
+     }
+     class DE {
+       createAnimationScript(EE) {
+         const {
+ ... (86 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L585-L631` → after: `L128-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L128-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/314.js#L128-L316) · [Before (L585-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/314.js#L585-L631)

```diff
-       constructor() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Qk;
-         this.menus = kk, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = kk()
-       }
-       blurred(kk) {
-         this.blurAtMs = kk
-       }
-       focused(kk) {
-         this.focusAtMs = kk
-       }
-       lockChanged(kk, Rk, jk) {
-         this.lockLostAtMs = !kk && Rk ? jk : -1, kk && (this.menusSeen = this.menus())
-       }
-       shown(kk) {
-         this.lastShowMs = kk, this.menusSeen = this.menus()
-       }
- ... (31 more removed lines; see GitHub link above)
+       constructor(EE) {
+         this.animationSchema = EE
+       }
+       createAnimationScript() {
+         const {
+           animation_length: EE,
+           loop: mE,
+           bones: XE
+         } = this.animationSchema;
+         return {
+           rO: Math.round(1e3 * EE),
+           ZO: this.createLoopMode(null !== mE && void 0 !== mE && mE),
+           dO: this.createNodeSkeletonAnimationScript(null !== XE && void 0 !== XE ? XE : null)
+         }
+       }
+       createLoopMode(EE) {
+ ... (173 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/315.js#L4) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/315.js#L4-L13)

```diff
-   41422: (kk, Rk, jk) => {
-     function rk(kk, Rk, jk) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, Rk).getContext("2d", jk);
-       const rk = document.createElement("canvas");
-       return rk.width = kk, rk.height = Rk, rk.getContext("2d", jk)
-     }
- 
-     function Yk(kk, Rk) {
-       return kk.getContext("2d", Rk)
-     }
+   41670: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L15-L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/315.js#L6) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/315.js#L15-L21)

```diff
-       c: () => Yk,
-       e: () => rk
-     })
-   },
-   41685: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Tk
+       settleGuestBackupConflict: () => LE
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L23-L244` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/315.js#L8-L32) · [Before (L23-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/315.js#L23-L244)

```diff
-     const rk = 1 << 20,
-       Yk = 1 << 21,
-       Qk = 1024,
-       wk = 2048;
- 
-     function Tk(kk, Rk, jk) {
-       const Tk = kk + rk,
-         ck = Rk + Qk,
-         yk = jk + rk;
-       return Tk < 0 || Tk >= Yk || yk < 0 || yk >= Yk || ck < 0 || ck >= wk ? -1 : (Tk * Yk + yk) * wk + ck
-     }
-   },
-   41676: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk,
-       h: () => wk,
- ... (206 more removed lines; see GitHub link above)
+     var uE = XE(1225),
+       OE = XE(2578),
+       pE = XE(1663),
+       lE = XE(2528),
+       UE = XE(25),
+       DE = XE(2947),
+       qE = XE(1547),
+       CE = XE(1159),
+       IE = XE(1448),
+       cE = XE(2966);
+     async function LE() {
+       try {
+         await lE.b;
+         const mE = await IE.userContextManager.getCurrentUserContext(),
+           XE = CE.d.heldConflict();
+         if (null === XE) return;
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L246-L251` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/315.js#L34) · [Before (L246-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/315.js#L246-L251)

```diff
-           kk.crash(nk, ck)
-         } else try {
-           var Tk;
-           null === (Tk = Rk.mesh) || void 0 === Tk || Tk.take(jk, Yk, Qk)
-         } catch (ck) {
-           kk.crash(Xk, ck)
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", EE), void eE("held", XE)
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L253-L378` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/315.js#L36-L39) · [Before (L253-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/315.js#L253-L378)

```diff
-       }))
-     }
-     const Jk = 1048576;
- 
-     function Nk(kk, Rk) {
-       let jk = !1;
-       const rk = () => {
-         jk = !1, Rk()
-       };
-       return () => {
-         !jk && kk.cursor >= Jk && (jk = !0, queueMicrotask(rk))
-       }
-     }
-     const vk = new Set([bk, Bk, nk, Xk]);
- 
-     function fk(kk) {
- ... (110 more removed lines; see GitHub link above)
+         await async function(EE, mE) {
+           if ("reason" in mE) {
+             var XE;
+             return "hasProgress" === mE.reason && (null === (XE = CE.d.heldConflict()) || void 0 === XE ? void 0 : XE.pageAccountId) !== EE.pageAccountId ? void eE("held", EE) : (await CE.d.settle(), void eE("hasProgress" === mE.reason ? "II" : mE.reason, EE))
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L380-L913` → after: `L41-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/315.js#L41-L56) · [Before (L380-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/315.js#L380-L913)

```diff
-         }
-         this.coreReturnedMs = performance.now(), lk ??= null === (jk = this.gameHost) || void 0 === jk ? void 0 : jk.takeFault();
-         const nk = this.stopped || null !== Sk || void 0 !== lk;
-         this.rings.reset(nk ? wk.cursor : Lk, nk ? ck.cursor : Bk, nk ? yk.cursor : Ik);
-         const pk = null === Sk && void 0 === lk,
-           zk = pk && !this.stopped && Ck === rk.E.Fatal && 0 === this.core.bL(),
-           Fk = pk && !zk ? this.headerView() : null,
-           Hk = zk ? {
-             ...null !== (Zk = this.lastHeader) && void 0 !== Zk ? Zk : (0, rk.ue)(new Uint32Array(rk.bb)),
-             status: rk.E.Fatal,
-             lastError: rk.D.CoreBusy,
-             lastErrorDetail: 0
-           } : null === Fk ? null : (0, rk.ue)(Fk);
-         var Zk;
-         null !== Hk && (this.lastHeader = Hk);
-         const tk = null !== Hk && Ck !== rk.E.Fatal,
- ... (518 more removed lines; see GitHub link above)
+           if (!ME(await IE.userContextManager.getCurrentUserContext(), EE)) return void eE("held", EE);
+           const {
+             backup: uE
+           } = EE;
+           eE("yielded", EE);
+           const {
+             gameAccountReleased: OE
+           } = mE, pE = await (0, cE.g)(uE, {
+             leftKeepsGameAccount: !OE,
+             gameAccountReleased: OE
+           });
+           if (pE !== uE.accountId) return void console.error(`The app's guest backup gave the device ${uE.accountId}, but it signed in as ${pE}`);
+           (0, DE.f)(await IE.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(XE, uE)
+       } catch (EE) {
+         console.error("Failed to settle the app's guest backup's conflict:", EE)
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L918-L920` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/315.js#L61-L65) · [Before (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/315.js#L918-L920)

```diff
-       return Rk && function(kk) {
-         return Tk.test(kk)
-       }(kk) ? `${kk}_spot` : kk
+       let {
+         whamm: XE,
+         type: pE
+       } = EE;
+       return XE === mE.pageAccountId && null !== pE && (pE === uE.b.ANONYMOUS || (0, OE.c)(pE)) && !(0, UE.h)(UE.e.get("gameState"))
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L924-L971` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/315.js#L68-L79) · [Before (L924-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/315.js#L924-L971)

```diff
-     function ck(kk) {
-       if (void 0 === kk.builtIn) return "compiled";
-       const Rk = kk.plantless ? "builtin_plantless" : "builtin",
-         jk = (0, Yk.g)(kk.builtIn);
-       return 0 === jk ? Rk : `${Rk}_levers${jk}`
-     }
-   },
-   41354: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Tk,
-       g: () => Qk,
-       k: () => yk
-     });
-     var rk = jk(12);
-     const Yk = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
- ... (32 more removed lines; see GitHub link above)
+     function eE(EE, mE) {
+       let {
+         unread: XE,
+         pageAccountId: uE,
+         backup: OE
+       } = mE;
+       (0, pE.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: EE,
+         unread: XE ? "1" : "0",
+         page: uE,
+         backup: OE.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   41367: (kk, Rk, jk) => {
+   43686: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L10` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/316.js#L6-L9) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/316.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => Tk,
-       ITEM_SPRITES: () => Qk,
-       ITEM_SPRITES_WITHOUT_FILE: () => wk,
-       ITEM_SPRITE_RUNS: () => Yk,
-       MAX_SPRITE_ITEM_ID: () => rk
+       reportLowDroppedToClassic: () => LE,
+       reportShaderPackCouldntRun: () => IE,
+       reportShaderPackFailedInGame: () => cE,
+       reportShaderPackSession: () => ME
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L12-L16` → after: `L11-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L11-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/316.js#L11-L126) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/316.js#L12-L16)

```diff
-     const rk = 10404,
-       Yk = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Qk = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       wk = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Tk = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var uE = XE(739),
+       OE = XE(937),
+       pE = XE(2027),
+       lE = XE(2433),
+       UE = XE(2032),
+       DE = XE(41697),
+       qE = XE(1246),
+       CE = XE(5726);
+ 
+     function IE(EE) {
+       (0, lE.reportClientError)("matchmake_failed", EE, uE.o[uE.o.SHADER_PACK])
+     }
+ 
+     function cE() {
+       IE("shaderPack:failedToCompile"), CE.shaderPackPage.loadActivePreset().then((async EE => {
+         if (null !== EE && void 0 !== EE && EE.presetCopy) {
+ ... (100 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   41406: (kk, Rk, jk) => {
+   53619: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6` → after: `L6-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/317.js#L6-L136) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/317.js#L6)

```diff
-       rasterNametag: () => wk
+       CLASSIC_MAX_PLAYERS: () => fE.d,
+       DOCS_AGENT_PART_CHARS: () => Nm.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => Nm.h,
+       DOCS_LLMS_TXT_PATH: () => Nm.j,
+       DOCS_LLMS_TXT_URL: () => Nm.l,
+       DOCS_SLUG_PATTERN: () => Nm.n,
+       ROOT_LLMS_TXT_PATH: () => Nm.p,
+       allGamemodeSettings: () => uE.c,
+       arcadeModeStaticConfig: () => AE.c,
+       arenaStaticConfig: () => Um,
+       backroomsStaticConfig: () => lm.e,
+       battleBoxStaticConfig: () => Im,
+       bedwarsStaticConfig: () => sE.b,
+       bloxdAggregatorConfig: () => DE.e,
+       bloxdPreprodAggregatorConfig: () => qE.d,
+       bloxdStagingAggregatorConfig: () => CE.c,
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L8-L23` → after: `L138-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L138-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/317.js#L138-L247) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/317.js#L8-L23)

```diff
-     var rk = jk(41415),
-       Yk = jk(41420),
-       Qk = jk(41522);
-     async function wk(kk) {
-       var Rk;
-       await Qk.k.load();
-       const jk = {
-           name: kk.name,
-           info: null,
-           colour: null !== (Rk = kk.nameColour) && void 0 !== Rk ? Rk : "default",
-           ranks: kk.ranks,
-           effects: [],
-           health: null,
-           MT: null,
-           hideNameSeed: null,
-           player: !kk.isYou && void 0 === kk.relation
+     var uE = XE(148),
+       OE = XE(1334),
+       pE = XE(41713),
+       lE = XE(1353),
+       UE = XE(1377),
+       DE = XE(1351),
+       qE = XE(1325),
+       CE = XE(1342),
+       IE = XE(1320),
+       cE = XE(1312),
+       LE = XE(178),
+       ME = XE(204),
+       eE = XE(185),
+       AE = XE(188),
+       PE = XE(195),
+       oE = XE(202),
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L25-L35` → after: `L249-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L249-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/317.js#L249-L457) · [Before (L25-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/317.js#L25-L35)

```diff
-         wk = document.createElement("canvas");
-       wk.getContext("2d", {
-         willReadFrequently: !0
-       });
-       const [Tk, ck] = (0, Yk.d)((0, Yk.f)(rk.d.Nametag, jk), wk, !0);
-       return 0 === Tk || 0 === ck ? null : {
-         src: wk.toDataURL("image/png"),
-         width: Tk,
-         height: ck
-       }
-     }
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       Im = {
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+ ... (193 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L37-L44` → after: `L459-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/317.js#L459-L461) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/317.js#L37-L44)

```diff
-   41371: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       capturePreviewPicture: () => pk,
-       holdPreviewsLow: () => Qk.g,
-       openLiveFigure: () => ak,
-       pageRenderBackend: () => dk.K,
-       rasterNametag: () => Ik.rasterNametag,
-       yoursOnly: () => lk
+   41713: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => OE
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L46-L224` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/317.js#L463-L467) · [Before (L46-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/317.js#L46-L224)

```diff
-     var rk = jk(4904),
-       Yk = jk(39173),
-       Qk = jk(41380),
-       wk = jk(41384),
-       Tk = jk(5612),
-       ck = jk(6469);
-     var yk = jk(41393),
-       Uk = jk(41396);
-     const Ak = 16,
-       Ck = 40;
-     let Ek = null;
- 
-     function Gk(kk, Rk) {
-       let {
-         canvas: jk,
-         x: rk,
- ... (163 more removed lines; see GitHub link above)
+     var uE = XE(148);
+ 
+     function OE(EE) {
+       var mE, XE;
+       return null !== (mE = null === (XE = (0, uE.s)(EE)) || void 0 === XE ? void 0 : XE.defaultListedVariation) && void 0 !== mE ? mE : EE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L2)

```diff
- export const ids = [92, 318];
+ export const ids = [318];
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L4-L95) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   42577: (kk, Rk, jk) => {
+   41932: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => AE,
+       g: () => oE,
+       i: () => LE,
+       k: () => TE,
+       m: () => cE,
+       q: () => JE,
+       t: () => PE
+     });
+     var uE = XE(38813),
+       OE = XE(4274),
+       pE = XE(4277),
+       lE = XE(12529),
+       UE = XE(1979),
+       DE = XE(6676),
+ ... (76 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L7` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L98-L99) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L7)

```diff
-       h: () => wk,
+       e: () => jE,
+       f: () => zE,
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L11` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L101) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L9-L11)

```diff
-       m: () => Uk,
-       p: () => yk,
-       r: () => ck
+       n: () => hE
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L13-L18` → after: `L103-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L103-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L103-L286) · [Before (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L13-L18)

```diff
-     var rk = jk(76),
-       Yk = jk(961);
-     const Qk = {
-       frame: kk => {
-         const Rk = requestAnimationFrame((() => {
-           kk()
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(4989),
+       UE = XE(452),
+       DE = XE(4247),
+       qE = XE(6489),
+       CE = XE(33),
+       IE = XE(2656),
+       cE = XE(51),
+       LE = XE(2682),
+       ME = XE(25),
+       eE = XE(2603),
+       AE = XE(1912),
+       PE = XE(12713),
+       oE = XE(2625),
+ ... (168 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L21-L43` → after: `L289-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L289-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L289-L316) · [Before (L21-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L21-L43)

```diff
-           cancelAnimationFrame(Rk)
-         }
-       },
-       afterFrame: kk => {
-         const Rk = setTimeout(kk, 0);
-         return () => {
-           clearTimeout(Rk)
-         }
-       },
-       hidden: () => "hidden" === document.visibilityState
-     };
-     class wk {
-       constructor() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk.d,
-           Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk,
-           jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
- ... (7 more removed lines; see GitHub link above)
+           clearTimeout(EE), CE.n.unsubscribe(mE)
+         }
+       }), [mE]);
+       const TE = (0, uE.useRef)();
+       return (0, DE.h)("currencyAmounts", (EE => {
+         if (eE()) {
+           let XE = !1;
+           const uE = IE.d.get("shopInfo");
+           for (const OE in uE) {
+             for (const pE in uE[OE].items) {
+               var mE;
+               const lE = uE[OE].items[pE];
+               if (void 0 !== lE.currency && EE[lE.currency] && lE.cost <= EE[lE.currency].amount && (null === (mE = lE.hidden) || void 0 === mE || !mE)) {
+                 XE = !0;
+                 break
+               }
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L45-L133` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L318) · [Before (L45-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L45-L133)

```diff
-       }
-       show() {
-         this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
-       }
-       finish(kk) {
-         this.finishing = !0, this.allMounted.length = 0;
-         const Rk = () => {
-           this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? kk() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Rk))
-         };
-         this.shown || 0 === this.waiting.length || this.page.hidden() ? Rk() : this.page.afterFrame(Rk)
-       }
-       whenAllMounted(kk) {
-         return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (kk(), () => {}) : (this.allMounted.push(kk), () => {
-           const Rk = this.allMounted.indexOf(kk);
-           Rk >= 0 && this.allMounted.splice(Rk, 1)
-         })
- ... (73 more removed lines; see GitHub link above)
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L136` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L321) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L136)

```diff
-   41987: (kk, Rk, jk) => {
+   41920: (EE, mE, XE) => {
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L140-L141` → after: `L326-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L326-L329) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L140-L141)

```diff
-       g: () => ck,
-       h: () => yk
+       j: () => PE,
+       l: () => oE,
+       o: () => AE,
+       q: () => LE
```

#### 10. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L143-L144` → after: `L331-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L331-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L331-L453) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L143-L144)

```diff
-     let rk = 0;
-     const Yk = new Set;
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(41912),
+       UE = XE(33),
+       DE = XE(4221),
+       qE = XE(1617),
+       CE = XE(6448),
+       IE = XE(41924),
+       cE = XE(1412);
+ 
+     function LE(EE, mE) {
+       const XE = (0, uE.useRef)(null);
+       return (0, uE.useLayoutEffect)((() => (lE.h.set(EE, XE.current, mE), () => {
+         lE.h.set(EE, null)
+       })), [EE, mE]), XE
+ ... (107 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L147-L163` → after: `L456-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L456-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L456-L471) · [Before (L147-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L147-L163)

```diff
-       for (const kk of [...Yk]) kk()
-     }
- 
-     function wk(kk) {
-       let Rk = !0;
-       rk++, 1 === rk && Qk();
-       const jk = () => {
-         Rk && (Rk = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", jk), rk--, 0 === rk && Qk())
-       };
-       return null !== kk && void 0 !== kk && kk.aborted ? jk() : null === kk || void 0 === kk || kk.addEventListener("abort", jk, {
-         once: !0
-       }), jk
-     }
- 
-     function Tk(kk, Rk) {
-       const jk = wk(Rk);
- ... (1 more removed lines; see GitHub link above)
+       for (const EE of pE) EE()
+     }
+ 
+     function UE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       (0, uE.useEffect)((() => EE ? function() {
+         const EE = {
+           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
+         };
+         return OE.add(EE), lE(), () => {
+           OE.delete(EE) && lE()
+         }
+       }(mE) : void 0), [EE, mE]), (0, uE.useEffect)((() => {
+         EE && lE()
+       }), [EE, XE])
```

#### 12. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L167` → after: `L475-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L475-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L475-L491) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L167)

```diff
-       return rk > 0
+       const EE = [];
+       for (const {
+           element: XE
+         }
+         of OE) {
+         var mE;
+         if (null === XE) return {
+           anywhere: !0,
+           boxes: []
+         };
+         const uE = null === (mE = XE.current) || void 0 === mE ? void 0 : mE.getBoundingClientRect();
+         uE && uE.width > 0 && EE.push(uE)
+       }
+       return {
+         anywhere: !1,
+         boxes: EE
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L176` → after: `L500-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L500-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L500-L560) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L176)

```diff
-   42371: (kk, Rk, jk) => {
+   41924: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE
+     });
+     var uE = XE(86);
+     const OE = new Set;
+ 
+     function pE(EE) {
+       const mE = new Set(Array.from(EE.touches, (EE => EE.identifier)));
+       for (const XE of OE) {
+         for (const EE of XE.ids) mE.has(EE) || XE.ids.delete(EE);
+         if (0 === XE.ids.size) {
+           OE.delete(XE);
+           XE.pressesOnPointerDown && "touchstart" === EE.type && Array.from(EE.changedTouches).some((EE => EE.target instanceof Node && XE.element.contains(EE.target))) || XE.release()
+         }
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L179` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L563-L564) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L179)

```diff
-       g: () => Qk
+       e: () => OE,
+       f: () => pE
```

#### 15. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L181-L321` → after: `L566-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L566-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/318.js#L566-L602) · [Before (L181-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/318.js#L181-L321)

```diff
-     var rk = jk(41574);
-     let Yk = null;
- 
-     function Qk(kk) {
-       Yk = kk
-     }
- 
-     function wk() {
-       const kk = Yk;
-       if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.UW)) return null;
-       if ((0, rk.i)(kk)) return !1;
-       try {
-         return kk.UW()
-       } catch (Rk) {
-         return (0, rk.m)(kk, Rk), !1
-       }
- ... (125 more removed lines; see GitHub link above)
+     var uE = XE(86);
+ 
+     function OE(EE) {
+       return UE(EE, DE)
+     }
+ 
+     function pE(EE) {
+       return UE(EE, qE)
+     }
+ 
+     function lE(EE) {
+       return `${Math.floor(EE/60)}:${String(EE%60).padStart(2,"0")}`
+     }
+ 
+     function UE(EE, mE) {
+       const [, XE] = (0, uE.useState)(null);
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   41406: (kk, Rk, jk) => {
+   44117: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/319.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/319.js#L6)

```diff
-       rasterNametag: () => wk
+       LobbyManageView: () => Hm
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L11` → after: `L8-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/319.js#L8-L971) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/319.js#L8-L11)

```diff
-     var rk = jk(41415),
-       Yk = jk(41420),
-       Qk = jk(41522);
-     async function wk(kk) {
+     var uE = XE(86),
+       OE = XE(2018),
+       pE = XE(42306),
+       lE = XE(4269),
+       UE = XE(4271),
+       DE = XE(42139),
+       qE = XE(1392),
+       CE = XE.n(qE),
+       IE = XE(1530),
+       cE = XE(38879),
+       LE = XE(1897),
+       ME = XE(2001),
+       eE = XE(1190);
+     var AE = XE(2682),
+       PE = XE(5504),
+       oE = XE(1991),
+ ... (948 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L13-L27` → after: `L973-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L973-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/319.js#L973-L1003) · [Before (L13-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/319.js#L13-L27)

```diff
-       await Qk.k.load();
-       const jk = {
-           name: kk.name,
-           info: null,
-           colour: null !== (Rk = kk.nameColour) && void 0 !== Rk ? Rk : "default",
-           ranks: kk.ranks,
-           effects: [],
-           health: null,
-           MT: null,
-           hideNameSeed: null,
-           player: !kk.isYou && void 0 === kk.relation
-         },
-         wk = document.createElement("canvas");
-       wk.getContext("2d", {
-         willReadFrequently: !0
+       let {
+         rule: XE,
+         value: uE,
+         status: OE,
+         pending: pE,
+         hiddenNames: lE,
+         l_: UE,
+         onAction: DE
+       } = EE;
+       const {
+         t: qE
+       } = (0, IE.F)(), CE = EE => UE(XE, EE), cE = (EE, mE) => {
+         DE(XE, EE, mE)
+       }, LE = QE(qE, XE.label, lE), ME = XE.info ? QE(qE, XE.info, lE) : void 0, eE = XE.placeholder ? QE(qE, XE.placeholder, lE) : void 0, AE = (null !== (mE = XE.options) && void 0 !== mE ? mE : []).map((EE => ({
+         value: EE.value,
+         label: QE(qE, EE.label, lE)
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L29-L33` → after: `L1005-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1005-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/319.js#L1005-L1444) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/319.js#L29-L33)

```diff
-       const [Tk, ck] = (0, Yk.d)((0, Yk.f)(rk.d.Nametag, jk), wk, !0);
-       return 0 === Tk || 0 === ck ? null : {
-         src: wk.toDataURL("image/png"),
-         width: Tk,
-         height: ck
+       return "toggle" === XE.kind ? (0, RE.jsxs)(RE.Fragment, {
+         children: [(0, RE.jsx)(Om.d, {
+           label: LE,
+           checked: !0 === uE,
+           circleInfoText: ME,
+           disabled: pE,
+           onClick: CE
+         }), JE]
+       }) : "choice" === XE.kind && AE.length <= 3 ? (0, RE.jsxs)(RE.Fragment, {
+         children: [(0, RE.jsx)(Om.f, {
+           label: LE,
+           options: AE,
+           value: String(uE),
+           circleInfoText: ME,
+           onChange: CE
+         }), JE]
+ ... (424 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L37` → after: `L1477-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1477-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/319.js#L1477-L1597) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/319.js#L37)

```diff
-   41422: (kk, Rk, jk) => {
+   41775: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => CE,
+       f: () => DE
+     });
+     var uE = XE(2018),
+       OE = XE(2656),
+       pE = XE(2630);
+     const lE = 1e4;
+     let UE = 0;
+ 
+     function DE(EE) {
+       const mE = ++UE;
+       return new Promise((XE => {
+         const UE = mE => {
+             DE(), clearTimeout(qE), !1 === (null === mE || void 0 === mE ? void 0 : mE.ok) && (0, uE.reportAnalyticsClick)({
+ ... (105 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L39-L41` → after: `L1599-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1599-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/319.js#L1599-L1610) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/319.js#L39-L41)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, Rk).getContext("2d", jk);
-       const rk = document.createElement("canvas");
-       return rk.width = kk, rk.height = Rk, rk.getContext("2d", jk)
+       const uE = new Set([...EE.here, ...EE.away, ...EE.banned]),
+         OE = pE(mE, XE),
+         lE = mE => {
+           const XE = OE[mE].filter((EE => !uE.has(EE)));
+           for (const EE of XE) uE.add(EE);
+           return [...EE[mE], ...XE]
+         };
+       return {
+         here: lE("here"),
+         away: lE("away"),
+         banned: lE("banned")
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L45` → after: `L1614-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1614-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/319.js#L1614-L1630) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/319.js#L45)

```diff
-       return kk.getContext("2d", Rk)
+       const XE = EE.here.find((EE => EE.name === mE));
+       if (XE) return {
+         section: "here",
+         player: XE
+       };
+       const uE = EE.banned.find((EE => EE.name === mE));
+       if (uE) return {
+         section: "banned",
+         bannedAt: uE.at
+       };
+       const OE = EE.away.find((EE => EE.name === mE));
+       return OE ? {
+         section: "away",
+         player: OE
+       } : {
+         section: "gone"
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L50` → after: `L1723-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1723-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/319.js#L1723-L1815) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/319.js#L50)

```diff
-     })
+     });
+     var uE = XE(86);
+ 
+     function OE(EE) {
+       let {
+         pages: mE,
+         bodyRef: XE,
+         innerRef: OE,
+         tabsRef: pE,
+         mountedCount: lE,
+         lastMounted: UE,
+         placeFocused: DE
+       } = EE;
+       const qE = (0, uE.useRef)(new Map),
+         [CE, IE] = (0, uE.useState)(null),
+         cE = (0, uE.useRef)(CE),
+ ... (77 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L4-L6)

```diff
-   44357: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Tk
+   42859: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => kE
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L11` → after: `L8-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L8-L66) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L8-L11)

```diff
-     var rk = jk(38647),
-       Yk = jk(2627),
-       Qk = jk(5119);
-     const wk = 1e3;
+     XE(9537);
+     var uE = XE(86),
+       OE = XE(42865),
+       pE = XE(43151),
+       lE = XE(43273),
+       UE = XE(43296),
+       DE = XE(43302),
+       qE = XE(43391),
+       CE = XE(43396),
+       IE = XE(43404),
+       cE = XE(43438),
+       LE = (XE(43445), XE(441)),
+       ME = XE(939),
+       eE = XE(1530),
+       AE = XE(25),
+       PE = XE(5680),
+ ... (43 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L14-L27` → after: `L69-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L69-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L69-L447) · [Before (L14-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L14-L27)

```diff
-       let Rk;
-       const jk = () => {
-           clearTimeout(Rk);
-           const kk = (0, Qk.s)(),
-             jk = (0, rk.j)(kk);
-           null !== jk && (Rk = setTimeout(Tk, Math.min(jk - kk + wk, Yk.b)))
-         },
-         Tk = () => {
-           kk(), jk()
-         },
-         ck = (0, Qk.o)(Tk);
-       return jk(), () => {
-         clearTimeout(Rk), ck()
-       }
+       let {
+         heatmap: mE,
+         scale: XE,
+         fullyOpaqueFrom: BE,
+         bounds: xE,
+         fitBounds: NE,
+         schematic: FE,
+         controls: wE,
+         onStepTime: GE,
+         onShowAllTime: vE,
+         onTogglePlaying: nE,
+         getReadout: YE = null
+       } = EE;
+       const {
+         t: kE
+       } = (0, eE.F)(), {
+ ... (363 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L39-L45` → after: `L451-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L451-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L451-L464) · [Before (L39-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L39-L45)

```diff
-       const Rk = new Map;
-       for (const rk of kk) {
-         var jk;
-         if (rk) Rk.set(rk.currency, (null !== (jk = Rk.get(rk.currency)) && void 0 !== jk ? jk : 0) + rk.amount)
-       }
-       return [...Rk].map((kk => {
-         let [Rk, jk] = kk;
+       let {
+         heading: mE,
+         pitch: XE,
+         onViewFrom: OE,
+         onTurn: pE,
+         onFlip: lE
+       } = EE;
+       const {
+         t: UE
+       } = (0, eE.F)(), DE = (0, uE.useRef)(null), qE = Em({
+         heading: mE,
+         pitch: XE
+       }), CE = mm(mE), IE = qm(qE, CE), cE = GE + vE + 2, LE = wE.flatMap((EE => [1, -1].map((mE => {
+         const XE = Um(EE.direction, mE);
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L47-L48` → after: `L466-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L466-L471) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L47-L48)

```diff
-           currency: Rk,
-           amount: jk
+           ...EE,
+           sign: mE,
+           direction: XE,
+           endX: cE + Dm(XE, CE) * GE,
+           endY: cE - Dm(XE, IE) * GE,
+           depth: Dm(XE, qE)
```

#### 6. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L50` → after: `L473-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L473-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L473-L556) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L50)

```diff
-       }))
+       })))).sort(((EE, mE) => mE.depth - EE.depth));
+       return (0, hE.jsxs)("svg", {
+         className: "StudioHeatmap3DGizmo",
+         width: 2 * cE,
+         height: 2 * cE,
+         "aria-hidden": !0,
+         onPointerDown: EE => {
+           var mE, XE;
+           EE.currentTarget.setPointerCapture(EE.pointerId);
+           const uE = EE.target,
+             OE = uE.getAttribute("data-end");
+           DE.current = {
+             pointerId: EE.pointerId,
+             x: EE.clientX,
+             y: EE.clientY,
+             travel: 0,
+ ... (68 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L54-L74` → after: `L560-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L560-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L560-L582) · [Before (L54-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L54-L74)

```diff
-       let Rk = 0;
-       for (const jk of kk.achClaims) Rk += jk.achXp;
-       return {
-         keys: kk.achClaims.map((kk => {
-           let {
-             achKey: Rk
-           } = kk;
-           return Rk
-         })),
-         xp: Rk,
-         rewards: Yk(kk.achClaims.map((kk => {
-           let {
-             achReward: Rk
-           } = kk;
-           return Rk && {
-             currency: Rk.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       var mE, XE, uE;
+       const {
+         chunkGridOrigin: OE,
+         camera: pE
+       } = EE;
+       if (null === OE) return;
+       const lE = [pE.position.x, pE.position.y, pE.position.z],
+         UE = [0, 2].map((EE => Math.floor((lE[EE] + OE[EE]) / ME.f.hI))),
+         DE = EE.chunkGridCentre;
+       if (null !== DE && DE.every(((EE, mE) => EE === UE[mE]))) return;
+       const IE = null === (mE = null === (XE = EE.chunkGrid) || void 0 === XE ? void 0 : XE.isVisible) || void 0 === mE || mE;
+       null === (uE = EE.chunkGrid) || void 0 === uE || uE.dispose();
+       const [LE, eE] = [0, 2].map(((EE, mE) => {
+         const XE = [];
+         for (let uE = UE[mE] - fE; uE <= UE[mE] + fE + 1; uE++) XE.push(uE * ME.f.hI - OE[EE]);
+         return XE
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L77-L295` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L585-L590) · [Before (L77-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L77-L295)

```diff
-     function wk(kk, Rk) {
-       const jk = [kk.newLevel, Rk.newLevel].filter((kk => null !== kk));
-       return {
-         keys: [...kk.keys, ...Rk.keys],
-         xp: kk.xp + Rk.xp,
-         rewards: Yk([...kk.rewards, ...Rk.rewards]),
-         newLevel: 0 === jk.length ? null : Math.max(...jk)
-       }
-     }
-   },
-   44318: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Dk
-     });
-     var rk = jk(4484),
-       Yk = jk(4490),
- ... (203 more removed lines; see GitHub link above)
+     function dE(EE, mE, XE, uE) {
+       EE.cV("matrix", function(EE, mE) {
+         const XE = new Float32Array(16 * mE);
+         for (let uE = 0; uE < mE; uE++) {
+           const mE = 16 * uE;
+           XE[mE] = 1, XE[mE + 5] = 1, XE[mE + 10] = 1, XE[mE + 12] = EE[3 * uE], XE[mE + 13] = EE[3 * uE + 1], XE[mE + 14] = EE[3 * uE + 2], XE[mE + 15] = 1
```

#### 9. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L298` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L593) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L298)

```diff
-       }
+       }(mE, uE), 16, !0), EE.cV("color", XE, 4, !0), EE.isVisible = uE > 0
```

#### 10. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L304-L345` → after: `L597-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L597-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L597-L616) · [Before (L304-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L304-L345)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.f,
-         jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Gk.s)();
-       const rk = {
-           ...(0, wk.l)(),
-           unlocks: {
-             ...kk.unlocks
-           },
-           claims: {
-             ...kk.claims
-           },
-           counters: {
-             ...kk.counters
-           }
-         },
-         Yk = (0, Tk.b)(Rk, kk.releasedScopes),
-         ck = new Ek(rk, Rk, void 0, Yk),
- ... (26 more removed lines; see GitHub link above)
+       const {
+         camera: mE,
+         translucent: XE
+       } = EE, uE = [mE.position.x, mE.position.y, mE.position.z], OE = EE.translucentSortedFrom;
+       if (null !== OE && Math.hypot(uE[0] - OE[0], uE[1] - OE[1], uE[2] - OE[2]) < BE) return;
+       EE.translucentSortedFrom = uE;
+       const pE = new Float64Array(XE.count),
+         lE = new Uint32Array(XE.count);
+       for (let qE = 0; qE < XE.count; qE++) {
+         const EE = XE.UW[3 * qE] - uE[0],
+           mE = XE.UW[3 * qE + 1] - uE[1],
+           OE = XE.UW[3 * qE + 2] - uE[2];
+         pE[qE] = EE * EE + mE * mE + OE * OE, lE[qE] = qE
+       }
+       lE.sort(((EE, mE) => pE[mE] - pE[EE]));
+       const UE = new Float32Array(3 * XE.count),
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L347-L388` → after: `L618-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L618-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L618-L624) · [Before (L347-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L347-L388)

```diff
-   },
-   44349: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       AchievementClientState: () => Bk,
-       achievementClientState: () => lk
-     });
-     var rk = jk(163),
-       Yk = jk(29),
-       Qk = jk(38636),
-       wk = jk(42400),
-       Tk = jk(41835),
-       ck = jk(4484),
-       yk = jk(44340),
-       Uk = jk(44335),
-       Ak = jk(44351),
-       Ck = jk(44357),
- ... (26 more removed lines; see GitHub link above)
+ 
+     function tE(EE, mE) {
+       const XE = (XE, uE, OE) => new CE.d(0 === XE ? EE[0] : mE[0], 0 === uE ? EE[1] : mE[1], 0 === OE ? EE[2] : mE[2]),
+         uE = [];
+       for (const OE of [0, 1])
+         for (const EE of [0, 1]) uE.push([XE(0, OE, EE), XE(1, OE, EE)], [XE(OE, 0, EE), XE(OE, 1, EE)], [XE(OE, EE, 0), XE(OE, EE, 1)]);
+       return uE
```

#### 12. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L390-L549` → after: `L626-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L626-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L626-L652) · [Before (L390-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L390-L549)

```diff
-     class Bk {
-       constructor(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.f;
-         this.sender = kk, this.qA = Rk, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new bk, this.backfills = new bk, this.claimed = new bk, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(Ik())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(kk) {
-         return this.listeners.add(kk), this.stopWatchingClaimXp ??= (0, Ck.c)((() => {
-           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
-         })), () => {
-           var Rk;
-           (this.listeners.delete(kk), 0 === this.listeners.size) && (null === (Rk = this.stopWatchingClaimXp) || void 0 === Rk || Rk.call(this), this.stopWatchingClaimXp = null)
-         }
-       }
- ... (144 more removed lines; see GitHub link above)
+ 
+     function Em(EE) {
+       return [Math.sin(EE.heading) * Math.cos(EE.pitch), -Math.sin(EE.pitch), Math.cos(EE.heading) * Math.cos(EE.pitch)]
+     }
+ 
+     function mm(EE) {
+       return [Math.cos(EE), 0, -Math.sin(EE)]
+     }
+ 
+     function Xm(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: xE,
+         pitch: NE
+       };
+       const OE = [EE.max[0] - EE.min[0], EE.max[1] - EE.min[1], EE.max[2] - EE.min[2]],
+         pE = Em(uE),
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L551-L616` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L654-L657) · [Before (L551-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L551-L616)

```diff
-         }), this.notify()
-       }
-       applyUnlock(kk) {
-         const {
-           achKey: Rk
-         } = kk;
-         if (this.announced.has(Rk)) return;
-         this.announced.add(Rk);
-         const jk = {
-             ...this.snapshot.unlocks,
-             [Rk]: kk.achUnlockedAt
-           },
-           rk = (0, yk.d)(this.qA, Rk, this.snapshot.showcase),
-           Yk = this.withCreatorGameFirst(Rk, kk.achUnlockedAt),
-           Qk = kk.achWith,
-           wk = null === Qk ? this.snapshot.companions : {
- ... (50 more removed lines; see GitHub link above)
+       return {
+         position: lm([EE.min[0] + OE[0] / 2, EE.min[1] + OE[1] / 2, EE.min[2] + OE[2] / 2], Um(pE, -CE * FE)),
+         heading: uE.heading,
+         pitch: uE.pitch
```

#### 14. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L620` → after: `L661-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L661-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L661-L665) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L620)

```diff
-     function Ik() {
+     function um(EE, mE, XE) {
+       const uE = pm(EE),
+         OE = pm(XE),
+         pE = lm(EE.position, Um(mE, -1)),
+         lE = [0, 1, 2].reduce(((EE, mE) => lm(EE, Um(OE[mE], Dm(pE, uE[mE])))), [0, 0, 0]);
```

#### 15. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L622-L632` → after: `L667-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L667-L669) · [Before (L622-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L622-L632)

```diff
-         hasRecord: !1,
-         releasedScopes: Uk.e.releasedSets,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: (0, rk.h)(),
-         claims: (0, rk.h)(),
-         counters: (0, rk.h)(),
-         showcase: [],
-         creatorGames: [],
-         creatorSet: null,
-         companions: (0, rk.h)()
+         position: lm(mE, lE),
+         heading: XE.heading,
+         pitch: XE.pitch
```

#### 16. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L637-L639` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L674) · [Before (L637-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L637-L639)

```diff
-       const Rk = (0, rk.h)();
-       for (const jk in kk) Rk[jk] = kk[jk];
-       return Rk
+       return Um(lm(EE.min, EE.max), .5)
```

#### 17. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L690` → after: `L678-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L678-L680) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L690)

```diff
-       return (0, Yk.d)() || rk.g.includes(kk)
+       const mE = Em(EE),
+         XE = mm(EE.heading);
+       return [mE, XE, qm(mE, XE)]
```

#### 18. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L694-L695` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L684) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L694-L695)

```diff
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, Yk.d)() || (0, rk.e)(kk, Rk, jk)
+       return [EE[0] + mE[0], EE[1] + mE[1], EE[2] + mE[2]]
```

#### 19. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L699-L737` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L688) · [Before (L699-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L699-L737)

```diff
-       return Rk === wk.V || (0, Qk.h)(Rk) || ("all" === kk || kk.includes(Rk)) && Tk(Rk)
-     }
-     const Uk = {
-       writes: !0,
-       ui: !0,
-       disabledScopes: [],
-       releasedSets: (0, Yk.d)() ? "all" : [],
-       reason: "",
-       by: "",
-       changedAtMs: 0
-     };
-     new Set(Object.keys(Uk)), new Set(["rewards", "unreleasedSets", "playXpRates"])
-   },
-   41436: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Yk,
- ... (23 more removed lines; see GitHub link above)
+       return [EE[0] * mE, EE[1] * mE, EE[2] * mE]
```

#### 20. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L740-L749` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L691-L692) · [Before (L740-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L740-L749)

```diff
-     function Ak(kk) {
-       let Rk;
-       if (kk >= ck[wk]) Rk = wk + Math.floor((kk - ck[wk]) / Qk);
-       else
-         for (Rk = 1; ck[Rk + 1] <= kk;) Rk++;
-       return {
-         level: Rk,
-         xpIntoLevel: kk - Uk(Rk),
-         xpForNextLevel: yk(Rk)
-       }
+     function Dm(EE, mE) {
+       return EE[0] * mE[0] + EE[1] * mE[1] + EE[2] * mE[2]
```

#### 21. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L772-L779` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L695-L696) · [Before (L772-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L772-L779)

```diff
-     function Gk(kk) {
-       return Ek[function(kk) {
-         var Rk;
-         return (null !== (Rk = Ck.findLast((Rk => {
-           let [, jk] = Rk;
-           return kk >= jk
-         }))) && void 0 !== Rk ? Rk : Ck[0])[0]
-       }(kk)]
+     function qm(EE, mE) {
+       return [EE[1] * mE[2] - EE[2] * mE[1], EE[2] * mE[0] - EE[0] * mE[2], EE[0] * mE[1] - EE[1] * mE[0]]
```

#### 22. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L783` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L699) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L783)

```diff
-   41835: (kk, Rk, jk) => {
+   41986: (EE, mE, XE) => {
```

#### 23. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L787` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L705) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L787)

```diff
-       l: () => Ck,
+       k: () => IE,
```

#### 24. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L789` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L707-L710) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L789)

```diff
-       q: () => Ek
+       p: () => ME,
+       s: () => eE,
+       u: () => qE,
+       y: () => DE
```

#### 25. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L791-L800` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L712-L715) · [Before (L791-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L791-L800)

```diff
-     var rk = jk(163),
-       Yk = jk(4484),
-       Qk = jk(4490),
-       wk = jk(4476);
-     const Tk = 3,
-       ck = 64,
-       yk = 20,
-       Uk = 64,
-       Ak = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+     const uE = Math.PI / 2 - .001,
+       OE = .0066 * Math.PI / 180,
+       pE = 2 * Math.PI,
+       lE = 1e-9;
```

#### 26. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L802-L816` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L717-L718) · [Before (L802-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L802-L816)

```diff
-     function Ck() {
-       return {
-         unlocks: (0, rk.h)(),
-         claims: (0, rk.h)(),
-         counters: (0, rk.h)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, rk.h)(),
-         companions: (0, rk.h)(),
-         announcedOutOfGame: [],
-         schema: Ak,
-         unknownFields: (0, rk.h)()
-       }
+     function UE(EE, mE) {
+       mE.heading = EE.heading, mE.pitch = EE.pitch
```

#### 27. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L819-L825` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L721-L723) · [Before (L819-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L819-L825)

```diff
-     function Ek(kk) {
-       const Rk = new Set(kk.filter((kk => {
-           var Rk;
-           return "string" === typeof kk && (null === (Rk = (0, Yk.i)(kk)) || void 0 === Rk ? void 0 : Rk.scope) === Qk.V
-         }))),
-         jk = wk.c.filter((kk => Rk.has(kk)));
-       return [...new Set([...jk, ...Rk])].slice(0, Uk)
+     function DE(EE, mE) {
+       const XE = mE - EE;
+       return XE - pE * Math.floor((XE + Math.PI) / pE)
```

#### 28. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L839` → after: `L727-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L727-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L727-L733) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L839)

```diff
-       return (0, Tk.T)(kk, Number.POSITIVE_INFINITY)
+       if (!Number.isFinite(EE)) return EE;
+       const mE = EE - pE * Math.floor(EE / pE);
+       return mE < pE ? mE : 0
+     }
+ 
+     function CE(EE, mE) {
+       return EE + DE(EE, mE)
```

#### 29. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L843` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L737) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L843)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck(kk)).reduce(((Rk, jk) => Rk + (0, Tk.S)(kk.achievements[jk])), 0)
+       return Math.max(-uE, Math.min(uE, EE))
```

#### 30. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L847-L850` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L741-L742) · [Before (L847-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L847-L850)

```diff
-       return ck(kk).filter((rk => {
-         const Yk = kk.achievements[rk].progress;
-         return (null === Yk || void 0 === Yk ? void 0 : Yk.counter) === Rk && Yk.target > jk
-       }))
+       const uE = Math.cos(mE);
+       return XE[0] = uE * Math.sin(EE), XE[1] = -Math.sin(mE), XE[2] = uE * Math.cos(EE), XE
```

#### 31. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L853-L860` → after: `L745-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L745-L747) · [Before (L853-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L853-L860)

```diff
-     function Ak(kk) {
-       const Rk = Rk => (0, Yk.f)(kk.scope, Rk),
-         jk = Rk => (0, Yk.f)(kk.scope, Rk, "counter");
-       return Object.keys(kk.achievements).every(Rk) && Object.keys(kk.counters).every(jk) ? kk : {
-         ...kk,
-         achievements: (0, rk.j)(kk.achievements, Rk),
-         counters: (0, rk.j)(kk.counters, jk)
-       }
+     function LE(EE, mE, XE, uE) {
+       const OE = Math.sqrt(EE * EE + XE * XE);
+       return OE < lE && Math.abs(mE) < lE || (OE >= lE && (uE.heading = Math.atan2(EE, XE)), uE.pitch = IE(Math.atan2(-mE, OE) + 0)), uE
```

#### 32. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L915-L919` → after: `L751-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L751-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L751-L755) · [Before (L915-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L915-L919)

```diff
-       const jk = "all" === Rk ? "*" : [...Rk].sort().join(",");
-       let rk = Ek.get(kk);
-       rk || (rk = new Map, Ek.set(kk, rk));
-       let Yk = rk.get(jk);
-       return Yk || (rk.size >= Gk && rk.clear(), Yk = new Ck(kk, Rk), rk.set(jk, Yk)), Yk
+       return LE(EE[0], EE[1], EE[2], mE)
+     }
+ 
+     function eE(EE, mE, XE) {
+       return LE(mE[0] - EE[0], mE[1] - EE[1], mE[2] - EE[2], XE)
```

#### 33. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L922` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L758) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L922)

```diff
-   44340: (kk, Rk, jk) => {
+   43452: (EE, mE, XE) => {
```

#### 34. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L926-L927` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L762-L763) · [Before (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L926-L927)

```diff
-     var rk = jk(4484),
-       Yk = jk(4490);
+     var uE = XE(4218),
+       OE = XE(4221);
```

#### 35. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L929-L939` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L765-L766) · [Before (L929-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L929-L939)

```diff
-     function Qk(kk, Rk) {
-       var jk, Qk;
-       const wk = (0, rk.i)(Rk),
-         Tk = wk && kk.getAchievementSet(wk.scope),
-         ck = null === (jk = kk.getDefinition(Rk)) || void 0 === jk || null === (Qk = jk.progress) || void 0 === Qk ? void 0 : Qk.counter;
-       return Tk && void 0 !== ck ? (0, Yk.L)(Tk, ck).map((kk => (0, rk.g)(Tk.scope, kk))) : []
-     }
- 
-     function wk(kk, Rk, jk) {
-       const rk = kk.indexOf(Rk);
-       return rk >= 0 && rk < kk.indexOf(jk) ? jk : Rk
+     function pE() {
+       document.pointerLockElement && document.exitPointerLock()
```

#### 36. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L942-L945` → after: `L769-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L769-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/320.js#L769-L771) · [Before (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/320.js#L942-L945)

```diff
-     function Tk(kk, Rk, jk) {
-       const rk = Qk(kk, Rk),
-         Yk = jk.map((kk => wk(rk, kk, Rk)));
-       return [...new Set(Yk)]
+     function lE() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pE;
+       (0, OE.n)(uE.i.PointerLock, uE.l.Releasing, 0, 0, 0), EE()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/321.js#L4-L423) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   41530: (kk, Rk, jk) => {
+   42044: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => IE
+     });
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(2306),
+       UE = XE(1991),
+       DE = XE(2001),
+       qE = XE(1897),
+       CE = XE(1412);
+ 
+     function IE(EE) {
+       let {
+         label: mE,
+ ... (404 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6-L17` → after: `L425-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L425-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/321.js#L425-L591) · [Before (L6-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/321.js#L6-L17)

```diff
-       return jk(41532)
-     }
- 
-     function Yk() {
-       return jk(41534)
-     }
- 
-     function Qk(kk) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
-     }
-     jk.d(Rk, {
-       b: () => Qk,
+       var EE, mE;
+       return null !== (EE = null === (mE = lE.userContextManager.peekCurrentUserContextOwner()) || void 0 === mE ? void 0 : mE.whamm) && void 0 !== EE ? EE : null
+     }
+ 
+     function LE(EE) {
+       const [mE] = (0, uE.useState)((() => function(EE) {
+         var mE;
+         const XE = null !== (mE = qE.get(EE)) && void 0 !== mE ? mE : null;
+         return null !== XE && void 0 !== XE && XE.answer && "error" in XE.answer ? null : XE
+       }(EE))), [XE] = (0, uE.useState)((() => function(EE, mE) {
+         if (null !== mE && void 0 !== mE && mE.answer && "settings" in mE.answer) return {
+           settings: mE.answer.settings,
+           cached: !1
+         };
+         const XE = function(EE) {
+           var mE;
+ ... (151 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L19` → after: `L593-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L593-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/321.js#L593-L598) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/321.js#L19)

```diff
-       h: () => Yk
+       h: () => pE,
+       i: () => OE,
+       k: () => uE,
+       n: () => qE,
+       r: () => lE,
+       s: () => DE
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L22-L26` → after: `L601-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L601-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/321.js#L601-L622) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/321.js#L22-L26)

```diff
-   41532: (kk, Rk, jk) => {
-     kk.exports = jk.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   41534: (kk, Rk, jk) => {
-     kk.exports = jk.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   42306: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => pE
+     });
+     var uE = XE(86),
+       OE = XE(4247);
+ 
+     function pE() {
+       const EE = (0, OE.l)("lobbyLeaderboardInfo");
+       return (0, uE.useMemo)((() => function(EE) {
+         if (null === EE) return null;
+         const mE = Object.entries(EE),
+           XE = mE.filter((EE => {
+             let [, mE] = EE;
+             return void 0 !== mE
+           }));
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L4)

```diff
-   41620: (kk, Rk, jk) => {
+   42227: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L6-L7) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L6-L12)

```diff
-       e: () => Fk,
-       i: () => gk,
-       j: () => hk,
-       k: () => mk,
-       l: () => vk,
-       o: () => Pk,
-       r: () => sk
+       d: () => yE,
+       e: () => TE
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L14-L36` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L9-L26) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L14-L36)

```diff
-     var rk = jk(933),
-       Yk = jk(117),
-       Qk = jk(835),
-       wk = jk(989),
-       Tk = jk(5962),
-       ck = jk(6863),
-       yk = jk(1239),
-       Uk = jk(1678),
-       Ak = jk(6871),
-       Ck = jk(3134),
-       Ek = jk(6883),
-       Gk = jk(41625),
-       Lk = jk(41627),
-       Dk = jk(41631);
-     const bk = 1048576,
-       Bk = 1024 * bk,
- ... (7 more removed lines; see GitHub link above)
+     var uE = XE(3969),
+       OE = XE(1979),
+       pE = XE(86),
+       lE = XE(42235),
+       UE = XE(3933),
+       DE = XE(1649),
+       qE = XE(2630),
+       CE = XE(2599),
+       IE = XE(1991),
+       cE = XE(1530),
+       LE = XE(42244),
+       ME = XE(1392),
+       eE = XE.n(ME),
+       AE = XE(1806),
+       PE = XE(1897),
+       oE = XE(1623),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L38` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L28) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L38)

```diff
-     function ak(kk, Rk) {
+     function yE() {
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L40-L41` → after: `L30-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L30-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L30-L146) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L40-L41)

```diff
-         os: jk,
-         deviceMemory: rk
+         t: EE
+       } = (0, cE.F)(), [mE, XE] = (0, pE.useState)(!1), [ME, yE] = (0, pE.useState)(null), [HE, hE] = (0, pE.useState)(1), [jE, zE] = (0, pE.useState)(!1), [QE, SE] = (0, pE.useState)(!1), iE = (0, pE.useRef)(0), sE = (0, pE.useRef)(!1), RE = (0, pE.useRef)(!1), BE = (0, pE.useRe … [truncated]
+ 
+       function KE() {
+         const EE = null !== ME && void 0 !== ME ? ME : "Rested Speed";
+         qE.gameBridge.send("wakeUp", QE ? EE : null), fE.current = null, XE(!1), yE(null), hE(1), zE(!1), SE(!1)
+       }
+ 
+       function gE() {
+         return !jE && (KE(), !0)
+       }
+       return (0, OE.c)("PlayerPhysicsTypeUpdate", (EE => {
+         EE !== fE.current && (fE.current = EE, EE === lE.q.SLEEPING ? (RE.current || (iE.current = qE.gameBridge.lookup("cameraZoom", null), RE.current = !0), sE.current = !0, qE.gameBridge.send("setCameraZoom", 3), XE(!0), hE(function() {
+           for (const EE of qE.gameBridge.lookup("blocksStandingOn", null)) {
+             if (LE.b.leafBeds.includes(EE)) return console.log(`Found leaf bed: ${EE}`), 1;
+             if (LE.b.woolBeds.includes(EE)) return console.log(`Found woold bed: ${EE}`), 2;
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L43-L46` → after: `L148-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L148-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L148-L216) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L43-L46)

```diff
-       if (kk.oldIosLowMem) return {
-         footprintBytes: Kk,
-         basis: "ios-old",
-         namesLimit: !0
+       return XE === uE ? (0, JE.jsx)(IE.o, {
+         onClick: EE => {
+           EE.stopPropagation()
+         },
+         children: mE
+       }) : (0, JE.jsx)(IE.j, {
+         onClick: EE => {
+           OE(XE), EE.stopPropagation()
+         },
+         children: mE
+       })
+     }))
+   },
+   43520: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       startWasmPadGameplay: () => Ym
+ ... (53 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L48-L51` → after: `L218-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L218-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L218-L368) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L48-L51)

```diff
-       if ("ios" === jk) switch ((0, wk.d)(kk)) {
-         case "ipad_m":
-           return {
-             footprintBytes: zk(Gk.e, Rk), basis: "ipad-m", namesLimit: !1
+     var ME = XE(1649),
+       eE = XE(6635),
+       AE = XE(42227),
+       PE = XE(2361),
+       oE = XE(1524),
+       JE = XE(12044),
+       TE = XE(12525),
+       yE = XE(12667);
+     const bE = {
+         emoteWheel: pE.e,
+         quickChatWheel: TE.d,
+         actionWheel: yE.s
+       },
+       HE = Object.keys(bE),
+       hE = "dead",
+       jE = EE => (0, ME.o)().includes(EE),
+ ... (135 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L53-L55` → after: `L370-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L370-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L370-L518) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L53-L55)

```diff
-         case "ipad":
-           return {
-             footprintBytes: nk, basis: "ipad", namesLimit: !0
+         return {
+           update: (lE, qE, IE, cE) => {
+             var LE;
+             const ME = (0, wE.m)(EE.contextActionInputs()),
+               eE = null !== (LE = ME[0]) && void 0 !== LE ? LE : YE;
+             (0, GE.c)((0, wE.f)(eE) ? eE : null);
+             const AE = (0, wE.d)(ME);
+             (0, GE.e)(AE);
+             const PE = (0, UE.g)("actionButton");
+             if (AE) {
+               const EE = XE.update(qE.wasPressed(PE), qE.isHeld(PE), IE, cE);
+               "tap" === EE ? pE(lE, eE, [PE], IE) : "hold" === EE && (DE.e.consumeButton(PE), OE.n.DI(yE.m, ME))
+             } else XE.release(), qE.wasPressed(PE) && pE(lE, eE, [PE], IE);
+             mE && IE - mE.atMs >= 40 && !mE.heldBy.some((EE => (0, CE.D)(qE.frame.values, EE))) && uE()
+           },
+           pressPicked: (EE, mE) => {
+ ... (133 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L57-L59` → after: `L520-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L520-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L520-L756) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L57-L59)

```diff
-         case "iphone_6gb":
-           return {
-             footprintBytes: qk, basis: "iphone-6gb", namesLimit: !0
+         let bm = !1;
+         const Hm = function(uE, lE, DE) {
+             let IE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+             if (!(0, gE.h)()) return void(bm || (bm = !0, YE = !1, EE.stopMoving()));
+             bm = !1;
+             const cE = (0, qE.i)(),
+               LE = ((EE, mE) => {
+                 const XE = (0, CE.g)(EE, mE),
+                   uE = Math.min(1, Math.hypot(XE.x, XE.y));
+                 return {
+                   magnitude: uE,
+                   speed: Math.min(1, uE / .8),
+                   headingOffset: 0 === uE ? 0 : Math.atan2(XE.x, -XE.y),
+                   x: XE.x,
+                   y: XE.y
+                 }
+ ... (221 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L63` → after: `L759-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L759-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L759-L788) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L63)

```diff
-             footprintBytes: nk, basis: "iphone", namesLimit: !0
+             primaryFireDown: mE((EE => (Km(jm, em.Fd.Down | (EE ? em.Fd.Repeat : 0)), 0))),
+             primaryFireUp: mE((() => {
+               Wm(jm)
+             })),
+             altFireDown: mE((() => (gm(zm), 0))),
+             altFireUp: mE((() => {
+               Wm(zm)
+             })),
+             jumpDown: mE((() => {
+               xm(Sm)
+             })),
+             specialActionDown: mE((EE => {
+               gm(fm[EE])
+             })),
+             specialActionUp: mE((EE => {
+               Wm(fm[EE])
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L66-L79` → after: `L914-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L914-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L914-L921) · [Before (L66-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L66-L79)

```diff
-       return "number" === typeof rk && Number.isFinite(rk) && rk > 0 ? {
-         footprintBytes: rk * Bk * lk,
-         basis: `memory-${rk}`,
-         namesLimit: !0
-       } : "android" === jk ? {
-         footprintBytes: nk,
-         basis: "android",
-         namesLimit: !0
-       } : {
-         footprintBytes: zk(Gk.o, Rk),
-         basis: "unreported",
-         namesLimit: !1
-       }
-     }
+   },
+   43601: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE,
+       g: () => pE,
+       i: () => OE
+     });
+     let uE = null;
```

#### 12. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L82-L83` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L924) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L82-L83)

```diff
-       var Rk;
-       return Ik + (0, Lk.j)(null !== (Rk = kk.jsFloor) && void 0 !== Rk ? Rk : null) - Lk.g
+       uE = EE
```

#### 13. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L87` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L928) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L87)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik) + kk * dk
+       uE === EE && (uE = null)
```

#### 14. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L91-L98` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L932-L933) · [Before (L91-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L91-L98)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jk(),
-         Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.siteUsed;
-       if ("android" !== kk.os || "mobileAndroid" === Rk) return !0;
-       const {
-         footprintBytes: jk,
-         basis: rk
-       } = ak(kk, pk(kk));
-       return "android" === rk || jk > 2 * Bk
+       var EE;
+       null === (EE = uE) || void 0 === EE || EE()
```

#### 15. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L102-L103` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L998) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L102-L103)

```diff
-       const jk = Math.min(kk, zk(Gk.e, Rk));
-       return Rk + Math.max(0, jk - Rk) / 2
+       return !ArrayBuffer.isView(EE) || EE instanceof DataView ? Array.isArray(EE) ? EE.map((EE => mE(EE))) : EE : Array.from(EE, (EE => mE(EE)))
```

#### 16. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L106-L129` → after: `L1001-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1001-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1001-L1005) · [Before (L106-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L106-L129)

```diff
-     function Zk(kk, Rk, jk) {
-       var Yk, Qk, wk, ck, yk;
-       let Uk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Ck = pk(kk);
-       let {
-         footprintBytes: Lk,
-         basis: Dk,
-         namesLimit: bk
-       } = ak(kk, Ck);
-       jk && (Lk = Hk(Lk, Ck), Dk += "+killed", bk = !0), null !== Rk && zk(Rk, Ck) < Lk && (Lk = zk(Rk, Ck), Dk += "+learned", bk = !0), Dk += (0, Ek.D)(null !== (Yk = kk.x32) && void 0 !== Yk ? Yk : null) + (0, Ak.k)(null !== (Qk = kk.lowRam) && void 0 !== Qk ? Qk : null) + (0,  … [truncated]
-       const Bk = function(kk) {
-           let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik;
-           const jk = Math.floor((kk - Rk) / dk);
-           return Math.min(Gk.e, Math.max(Gk.k, jk))
-         }(Lk, Ck),
-         lk = bk && Bk < Gk.e ? Math.min(Bk, Gk.i) : Bk,
- ... (8 more removed lines; see GitHub link above)
+     function lE(EE) {
+       if ("string" !== typeof EE) return EE;
+       for (let mE = 0; mE < EE.length; mE++) {
+         const XE = EE.charCodeAt(mE);
+         if (XE >= 55296 && XE <= 57343) return DE.decode(UE.encode(EE))
```

#### 17. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L132-L134` → after: `L1009-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1009-L1010) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L132-L134)

```diff
-     let tk = null,
-       Xk = null,
-       xk = null;
+     const UE = new TextEncoder,
+       DE = new TextDecoder;
```

#### 18. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L136-L148` → after: `L1012-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1012-L1013) · [Before (L136-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L136-L148)

```diff
-     function Jk() {
-       var kk, Rk, jk;
-       return tk ??= {
-         os: (0, Yk.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, wk.h)(),
-         oldIosLowMem: (0, Ck.h)()
-       }, {
-         ...tk,
-         x32: null !== (kk = (0, Ek.z)()) && void 0 !== kk ? kk : void 0,
-         lowRam: null !== (Rk = (0, Ak.g)()) && void 0 !== Rk ? Rk : void 0,
-         jsFloor: null !== (jk = (0, Tk.d)()) && void 0 !== jk ? jk : void 0
-       }
+     function qE(EE) {
+       return EE
```

#### 19. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L151-L152` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1017-L1018) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L151-L152)

```diff
-     function Nk() {
-       return Zk(Jk(), (0, ck.i)(), (0, yk.W)("wasm").length > 0, sk())
+     function IE(EE) {
+       return null === EE || "object" !== typeof EE ? EE : [lE(EE.policy), lE(EE.dD)]
```

#### 20. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L155-L156` → after: `L1021-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1021-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1021-L1022) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L155-L156)

```diff
-     function vk() {
-       return xk ??= (0, Dk.l)(Zk(Jk(), null, !1, sk()).chunkCap), xk
+     function cE(EE) {
+       return null === EE || "object" !== typeof EE ? EE : [pE(EE.Km, qE), pE(EE.yD, qE)]
```

#### 21. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L164-L180` → after: `L1025-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1025-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1025-L1027) · [Before (L164-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L164-L180)

```diff
-     function Vk() {
-       let kk = null;
-       try {
-         var Rk;
-         kk = JSON.parse(null !== (Rk = (0, Uk.r)((0, Uk.y)(), fk)) && void 0 !== Rk ? Rk : "null")
-       } catch {
-         return ik
-       }
-       if ("object" !== typeof kk || null === kk) return ik;
-       const {
-         halvedAt: jk,
-         reloadSpent: rk
-       } = kk;
-       return {
-         halvedAt: "number" === typeof jk && Number.isFinite(jk) ? jk : null,
-         reloadSpent: !0 === rk
- ... (1 more removed lines; see GitHub link above)
+     function LE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.iD), lE(mE.sD)];
+       var mE
```

#### 22. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L183-L184` → after: `L1030-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1030-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1030-L1032) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L183-L184)

```diff
-     function sk() {
-       return null !== Vk().halvedAt
+     function ME(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.id, mE.accepted];
+       var mE
```

#### 23. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L188-L195` → after: `L1036-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1036-L1037) · [Before (L188-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L188-L195)

```diff
-       const Rk = (0, Uk.y)(),
-         jk = JSON.stringify(kk);
-       try {
-         null === Rk || void 0 === Rk || Rk.setItem(fk, jk)
-       } catch {
-         return !1
-       }
-       return (0, Uk.r)(Rk, fk) === jk
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.qE, lE(mE.CE), mE.IE, lE(mE.ME), mE.oE, mE.JE, mE.jC, lE(mE.zC), lE(mE.QC)];
+       var mE
```

#### 24. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L198-L208` → after: `L1040-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1040-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1040-L1042) · [Before (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L198-L208)

```diff
-     function Pk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const jk = Vk();
-       return null === jk.halvedAt ? uk({
-         halvedAt: kk,
-         reloadSpent: Rk
-       }) ? (xk = null, Xk = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : jk.reloadSpent ? "spent" : uk({
-         ...jk,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     function AE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.JD, qE), mE.TD];
+       var mE
```

#### 25. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L211-L212` → after: `L1045-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1045-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1045-L1047) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L211-L212)

```diff
-     function mk() {
-       return Xk ??= Nk(), Xk
+     function PE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.AD, (EE => lE(EE))), lE(mE.PD), mE.oD];
+       var mE
```

#### 26. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L215-L217` → after: `L1050-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1050-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1050-L1052) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L215-L217)

```diff
-     function hk() {
-       var kk;
-       return (null !== (kk = Xk) && void 0 !== kk ? kk : Nk()).basis
+     function oE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.aC, qE), lE(mE.tC), lE(mE.EI), mE.mI];
+       var mE
```

#### 27. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L220-L221` → after: `L1055-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1055-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1055-L1136) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L220-L221)

```diff
-     function gk(kk, Rk) {
-       return kk.setChunkCap(Rk.chunkCap)
+     function JE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.Vm), lE(mE.Ym)];
+       var mE
+     }
+ 
+     function TE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.WC)];
+       var mE
+     }
+ 
+     function yE(EE) {
+       return lE(EE)
+     }
+ 
+     function bE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.rD), lE(mE.ZD), lE(mE.policy), lE(mE.dD), pE(mE.aD, (EE => lE(EE)))];
+ ... (66 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L224` → after: `L1139-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1139-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1139-L1154) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L224)

```diff
-   41627: (kk, Rk, jk) => {
+   42247: (EE, mE, XE) => {
+     function uE(EE) {
+       return EE.includes("Leaf Bed")
+     }
+ 
+     function OE(EE) {
+       return / Bed(?: Head)?(?:\||$)/.test(EE) && !uE(EE)
+     }
+ 
+     function pE(EE) {
+       return EE.includes(" Strongbed")
+     }
+ 
+     function lE(EE) {
+       return uE(EE) || OE(EE) || pE(EE)
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L228-L229` → after: `L1159-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1159-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1159-L1164) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L228-L229)

```diff
-       j: () => Uk,
-       m: () => yk
+       j: () => OE
+     })
+   },
+   42244: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => UE
```

#### 30. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L231-L236` → after: `L1166-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1166-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1166-L1168) · [Before (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L231-L236)

```diff
-     var rk = jk(41349);
-     const Yk = 216 * rk.d,
-       Qk = 92 * rk.b,
-       wk = 64 * rk.d,
-       Tk = 136 * rk.d,
-       ck = 16 * rk.d;
+     var uE = XE(42247),
+       OE = XE(9704);
+     let pE = null;
```

#### 31. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L239-L240` → after: `L1171-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1171-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1171-L1183) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L239-L240)

```diff
-       var kk, Rk;
-       return null !== (kk = null === (Rk = performance.memory) || void 0 === Rk ? void 0 : Rk.uB) && void 0 !== kk ? kk : null
+       if (null !== pE) return pE;
+       const EE = [],
+         mE = [],
+         XE = [],
+         lE = [];
+       for (const pE of Object.keys(OE.l))(0, uE.e)(pE) ? EE.push(pE) : (0, uE.j)(pE) && mE.push(pE), (0, uE.g)(pE) && XE.push(pE), (pE.includes(" Bed Head") || pE.includes(" Strongbed Head")) && lE.push(pE);
+       return pE = {
+         leafBeds: EE,
+         woolBeds: mE,
+         strongBeds: XE,
+         beds: [...EE, ...mE, ...XE],
+         bedHeads: lE
+       }, pE
```

#### 32. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L242-L299` → after: `L1185-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1185-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/322.js#L1185-L1201) · [Before (L242-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/322.js#L242-L299)

```diff
- 
-     function Uk(kk) {
-       return "floor" === kk ? Tk : wk
-     }
-     class Ak {
-       constructor(kk, Rk) {
-         this.budgetBytes = kk, this.reads = Rk, this.estimate = null, this.shedAt = null, this.peak = null
-       }
-       read(kk) {
-         var Rk, jk;
-         const rk = this.reads.storedChunks(),
-           wk = this.reads.gpuBytes(),
-           Tk = Math.max(null !== (Rk = this.reads.jsHeapBytes()) && void 0 !== Rk ? Rk : 0, this.reads.jsHeapFloorBytes),
-           ck = Yk + kk + Tk + wk + rk * Qk;
-         this.estimate = {
-           wasmBytes: kk,
- ... (42 more removed lines; see GitHub link above)
+     const UE = {
+       get leafBeds() {
+         return lE().leafBeds
+       },
+       get woolBeds() {
+         return lE().woolBeds
+       },
+       get strongBeds() {
+         return lE().strongBeds
+       },
+       get beds() {
+         return lE().beds
+       },
+       get bedHeads() {
+         return lE().bedHeads
+       },
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/323.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/323.js#L4-L7)

```diff
-   43929: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => rk,
-       g: () => Yk
+   42322: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => AE
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L9-L179` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/323.js#L8-L17) · [Before (L9-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/323.js#L9-L179)

```diff
-     const rk = "The world isn't loaded, so no blocks can be seen.",
-       Yk = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43874: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Lk,
-       g: () => Ik,
-       k: () => Bk,
-       n: () => Dk
-     });
-     var rk = jk(29),
-       Yk = jk(43879),
-       Qk = jk(41718),
-       wk = jk(43886),
-       Tk = jk(43867),
-       ck = jk(43894),
- ... (155 more removed lines; see GitHub link above)
+     XE(42319);
+     var uE = XE(86),
+       OE = XE(2087),
+       pE = XE(1530),
+       lE = XE(1850),
+       UE = XE(1524),
+       DE = XE(7327),
+       qE = XE(2050),
+       CE = XE(1607);
+     let IE;
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L183-L899` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/323.js#L21) · [Before (L183-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/323.js#L183-L899)

```diff
-       const Rk = null === (kk = (0, Qk.i)()) || void 0 === kk ? void 0 : kk.api.localId;
-       return void 0 === Rk || Rk === rk.kd ? null : String(Rk)
-     }
-     const Tk = new Set;
-     let ck = null;
- 
-     function yk() {
-       const kk = (0, Qk.i)();
-       if (null === kk) return;
-       let Rk = null;
-       for (const rk of Tk) try {
-         rk.follow(kk)
-       } catch (jk) {
-         Rk ??= {
-           error: jk
-         }
- ... (701 more removed lines; see GitHub link above)
+       void 0 === IE && (IE = null !== (EE = window.bloxdGiftCardCode) && void 0 !== EE ? EE : null, delete window.bloxdGiftCardCode);
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L904` → after: `L26-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L26-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/323.js#L26-L56) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/323.js#L904)

```diff
-       null !== wk && (null !== ck ? ck.endGameHost(wk) : wk.closeGame()), wk = null, Qk = null
+       IE = null
+     }
+     var ME = XE(38639),
+       eE = XE(1412);
+ 
+     function AE() {
+       const {
+         t: EE
+       } = (0, pE.F)(), [mE] = (0, uE.useState)(cE);
+       return (0, uE.useEffect)((() => LE), []), (0, eE.jsxs)(DE.d, {
+         children: [(0, eE.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, eE.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, eE.jsx)("h1", {
+               className: "FullyFancyText",
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L907-L923` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/323.js#L59) · [Before (L907-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/323.js#L907-L923)

```diff
-   43938: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Qk,
-       c: () => Tk
-     });
-     var rk = jk(472),
-       Yk = jk(9751);
-     const Qk = new Set(Yk.n),
-       wk = new Map;
- 
-     function Tk(kk, Rk) {
-       let jk = wk.get(Rk);
-       void 0 === jk && (jk = new Map, wk.set(Rk, jk));
-       let Yk = jk.get(kk);
-       return void 0 === Yk && (Yk = `${kk}${(0,rk.w)(Rk)}`, jk.set(kk, Yk)), Yk
-     }
- ... (1 more removed lines; see GitHub link above)
+   42319: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L4)

```diff
-   44372: (kk, Rk, jk) => {
+   42430: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L6-L7)

```diff
-       c: () => ck,
-       g: () => Tk
+       d: () => qE
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L9-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L8-L9) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L9-L12)

```diff
-     var rk = jk(4490),
-       Yk = jk(1528),
-       Qk = jk(41826),
-       wk = jk(1413);
+     var uE = XE(7302);
+     const OE = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L15` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L12-L18) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L15)

```diff
-       return `AchievementDifficulty-${kk}`
+       return new Promise(((mE, XE) => {
+         EE.onsuccess = () => {
+           mE(EE.result)
+         }, EE.onerror = () => {
+           XE(EE.error)
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L19-L38` → after: `L22-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L22-L31) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L19-L38)

```diff
-       let {
-         difficulty: Rk,
-         labelShown: jk = !0
-       } = kk;
-       const {
-         t: ck
-       } = (0, Yk.D)(), yk = rk.f.indexOf(Rk) + 1;
-       return (0, wk.jsxs)("span", {
-         className: `AchievementDifficultyPips ${Tk(Rk)}`,
-         children: [(0, wk.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: rk.f.map(((kk, Rk) => (0, wk.jsx)("span", {
-             className: Rk < yk ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, kk)))
-         }), (0, wk.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       return new Promise(((mE, XE) => {
+         EE.oncomplete = () => {
+           mE()
+         }, EE.onerror = () => {
+           XE(EE.error)
+         }, EE.onabort = () => {
+           var mE;
+           XE(null !== (mE = EE.error) && void 0 !== mE ? mE : new Error("IndexedDB transaction aborted"))
+         }
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L51-L78` → after: `L35-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L35-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L35-L65) · [Before (L51-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L51-L78)

```diff
-       let {
-         value: Rk,
-         target: jk,
-         compact: rk = !1
-       } = kk;
-       const {
-         t: Tk,
-         selectedLanguage: ck
-       } = (0, Qk.D)(), yk = Tk("achievements:progress", {
-         value: Rk.toLocaleString(ck.code),
-         target: jk.toLocaleString(ck.code)
-       });
-       return (0, wk.jsxs)("div", {
-         className: Yk()("AchievementProgress", {
-           Compact: rk
-         }),
- ... (12 more removed lines; see GitHub link above)
+       return IDBKeyRange.bound([EE], [EE, []])
+     }
+ 
+     function DE(EE, mE) {
+       return IDBKeyRange.bound([EE, mE], [EE, mE, []])
+     }
+     class qE {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       }
+       get working() {
+         return !this.failed
+       }
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L80-L84` → after: `L67-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L67-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L67-L263) · [Before (L80-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L80-L84)

```diff
-         }), (0, wk.jsx)("span", {
-           className: "AchievementProgressLabel",
-           children: yk
-         })]
-       })
+         }))
+       }
+       appendVideo(EE, mE) {
+         this.write(["videoHeaders", "videoChunks"], (XE => {
+           XE.objectStore("videoHeaders").put(EE);
+           const uE = XE.objectStore("videoChunks");
+           for (const EE of mE) uE.put(EE)
+         }))
+       }
+       putVideoProgress(EE, mE) {
+         this.write(["videoProgress", "videoChunks"], (XE => {
+           if (XE.objectStore("videoProgress").put(EE), mE > 0) {
+             const {
+               recordingId: uE,
+               segmentId: OE
+             } = EE;
+ ... (181 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L87` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L266) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L87)

```diff
-   44392: (kk, Rk, jk) => {
+   42393: (EE, mE, XE) => {
```

#### 9. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L89` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L268-L270) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L89)

```diff
-       e: () => yk
+       e: () => DE,
+       h: () => pE,
+       i: () => UE
```

#### 10. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L91-L96` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L272-L273) · [Before (L91-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L91-L96)

```diff
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(1528),
-       wk = jk(1867),
-       Tk = jk(41826),
-       ck = jk(1413);
+     var uE = XE(42376);
+     const OE = new TextEncoder;
```

#### 11. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L98-L111` → after: `L275-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L275-L277) · [Before (L98-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L98-L111)

```diff
-     function yk(kk) {
-       let {
-         rarity: Rk,
-         className: jk
-       } = kk;
-       const {
-         t: rk,
-         selectedLanguage: yk
-       } = (0, Qk.D)();
-       return (0, ck.jsxs)("span", {
-         className: Yk()("AchievementRarityLabel", `AchievementRarity-${Rk.tier}`, jk),
-         children: [(0, ck.jsx)(wk.e, {
-           name: "gem"
-         }), (0, Tk.u)(rk, yk.code, Rk)]
+     function pE(EE, mE) {
+       return new Blob([OE.encode(`${JSON.stringify(EE)}\n`), mE], {
+         type: "text/plain"
```

#### 12. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L114-L144` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L280-L283) · [Before (L114-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L114-L144)

```diff
-   },
-   44382: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Ek,
-       f: () => Ak,
-       g: () => Dk,
-       j: () => Tk,
-       l: () => Ck,
-       o: () => bk,
-       q: () => Bk,
-       r: () => Lk,
-       s: () => yk,
-       t: () => Gk,
-       u: () => Uk
-     });
-     var rk = jk(4490),
- ... (15 more removed lines; see GitHub link above)
+     class lE {
+       constructor(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = EE, this.relay = mE, this.nowMs = XE, this.refused = !1, this.skipUntilMs = 0
```

#### 13. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L146-L158` → after: `L285-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L285-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L285-L321) · [Before (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L146-L158)

```diff
-     }
- 
-     function Tk(kk) {
-       if (0 === kk.toClaim.length) return null;
-       const Rk = kk.toClaim.filter((kk => kk.claimableHere)),
-         jk = Rk.length > 0 ? Rk : kk.toClaim;
-       let rk = 0;
-       for (const Yk of jk) rk += Yk.xp;
-       return {
-         keys: Rk.map((kk => kk.key)),
-         xp: rk,
-         rewards: (0, Yk.i)(jk.map((kk => kk.reward))),
-         here: Rk.length > 0
+       async send(EE, mE, XE, OE, lE) {
+         if (this.goesDirect(mE, XE)) return null;
+         const UE = pE({
+             token: this.token,
+             contentType: XE,
+             target: EE
+           }, mE),
+           DE = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: UE,
+             signal: OE
+           };
+         let qE;
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L163-L170` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L326) · [Before (L163-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L163-L170)

```diff
-       let Rk = null;
-       for (const jk of kk.toClaim) jk.claimableHere && (null === Rk || jk.unlockedAt > Rk) && (Rk = jk.unlockedAt);
-       return Rk
-     }
- 
-     function yk(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return Ak((0, Qk.o)(kk, Rk, jk).filter((kk => !(0, rk.X)(kk.definition, jk))), (0, rk.O)(Rk))
+       return void 0 === (null === EE || void 0 === EE ? void 0 : EE.relay) ? null : new lE(EE.token, EE.relay)
```

#### 15. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L172-L185` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L328-L330) · [Before (L172-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L172-L185)

```diff
- 
-     function Uk(kk, Rk) {
-       return (0, rk.T)(kk, Rk).length > 0
-     }
- 
-     function Ak(kk, Rk) {
-       const jk = new Map(kk.map((kk => [kk.id, kk]))),
-         rk = new Map;
-       for (const Qk of Rk) {
-         const kk = Qk.ids.flatMap((kk => {
-           var Rk;
-           return null !== (Rk = jk.get(kk)) && void 0 !== Rk ? Rk : []
-         }));
-         for (const Rk of Qk.ids) rk.set(Rk, kk)
+     class DE {
+       constructor() {
+         this.relays = new Map
```

#### 16. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L187-L190` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L332-L334) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L187-L190)

```diff
-       const Yk = [];
-       for (const Qk of kk) {
-         const kk = rk.get(Qk.id);
-         kk ? kk[0] === Qk && Yk.push(wk(kk)) : Yk.push(wk([Qk]))
+       for (EE) {
+         let mE = this.relays.get(EE.recordingId);
+         return void 0 === mE && (mE = UE(EE.partJoiner), this.relays.set(EE.recordingId, mE)), mE
```

#### 17. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L196-L203` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L350) · [Before (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L196-L203)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const jk = kk.scopes.filter((kk => kk !== rk.V)),
-         Yk = kk => {
-           if (kk.scope === rk.V) return jk.length;
-           const Rk = jk.indexOf(kk.scope);
-           return -1 === Rk ? jk.length + 1 : Rk
-         };
-       return kk.shown.sets.filter((kk => Uk(kk, Rk))).sort(((kk, Rk) => Yk(kk) - Yk(Rk)))
+       return 6e4 + Math.ceil(EE / 16384 * 1e3)
```

#### 18. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L206-L207` → after: `L353-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L353-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L353-L362) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L206-L207)

```diff
-     function Ek(kk, Rk) {
-       return kk.tiers.some((kk => kk.key === Rk))
+     function DE(EE, mE, XE) {
+       const OE = new FormData;
+       let pE = mE.byteLength + lE;
+       for (const [lE, UE] of Object.entries(EE.fields)) OE.append(lE, UE), pE += (0, uE.i)(lE) + (0, uE.i)(UE);
+       return OE.append("file", new Blob([mE], {
+         type: XE
+       })), {
+         form: OE,
+         byteLength: pE
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L210-L212` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L365-L366) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L210-L212)

```diff
-     function Gk(kk, Rk) {
-       var jk;
-       return null !== (jk = kk.tiers.find((kk => kk.key === Rk))) && void 0 !== jk ? jk : kk.face
+     function qE(EE, mE, XE) {
+       return new pE.b(`Segment ${EE} failed with ${mE}${null===XE?"":` (${XE})`}`, mE, XE)
```

#### 20. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L215-L216` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L369-L370) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L215-L216)

```diff
-     function Lk(kk, Rk) {
-       return kk.tiers.filter((kk => kk !== Rk))
+     function CE(EE) {
+       if (EE < 200 || EE > 299) throw qE("POST", EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 21. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L220-L221` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L374) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L220-L221)

```diff
-       var jk;
-       return null !== (jk = kk.find((kk => Ek(kk, Rk)))) && void 0 !== jk ? jk : null
+       if ((EE < 200 || EE > 299) && (!mE || 412 !== EE)) throw qE("PUT", EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 22. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L223-L224` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L376) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L223-L224)

```diff
- 
-     function bk(kk) {
+     async function cE(EE) {
```

#### 23. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L226-L227` → after: `L378-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L378-L388) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L226-L227)

```diff
-       let rk = null;
-       for (const wk of kk) {
+       if (EE.ok) return null;
+       let uE;
+       try {
+         uE = await EE.text()
+       } catch (OE) {
+         return console.warn("Session replay couldn't read storage's error answer", OE), null
+       }
+       return null !== (mE = null === (XE = /<Code>([^<]+)<\/Code>/.exec(uE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : null
+     }
+     class LE {
+       constructor(EE) {
```

#### 24. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L230-L234` → after: `L440-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L440-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L440-L454) · [Before (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L230-L234)

```diff
-           next: kk
-         } = wk;
-         if (!kk || !(0, Qk.t)(kk)) continue;
-         const Rk = null === (Yk = rk) || void 0 === Yk ? void 0 : Yk.next;
-         (!Rk || (0, Qk.e)(kk, Rk) < 0) && (rk = wk)
+           form: pE,
+           byteLength: lE
+         } = DE(EE, mE, XE), qE = {
+           method: "POST",
+           body: pE,
+           signal: this.signal(UE(lE))
+         }, IE = lE <= uE.d ? await uE.g.fetch(EE.url, qE, lE, XE) : await fetch(EE.url, qE);
+         CE(IE.status, await cE(IE))
+       }
+       async sendThroughRelay(EE, mE, XE) {
+         return null === this.relay ? null : await this.relay.send(EE, mE, XE, this.signal(UE(mE.byteLength)), this.deadline)
+       }
+       signal(EE) {
+         const mE = (0, OE.y)(EE);
+         return void 0 === this.deadline ? mE : (0, OE.q)([this.deadline, mE])
```

#### 25. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L238-L269` → after: `L457-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L457-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L457-L480) · [Before (L238-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L238-L269)

```diff
- 
-     function Bk(kk, Rk) {
-       var jk, rk, Yk, wk, Tk;
-       let yk = null;
-       for (const Qk of Rk) {
-         const kk = ck(Qk);
-         null !== kk && (null === yk || kk > yk.at) && (yk = {
-           key: Qk.key,
-           at: kk
-         })
-       }
-       if (yk) return yk.key;
-       const Uk = null === (jk = Rk[0]) || void 0 === jk ? void 0 : jk.face.scope,
-         Ak = void 0 !== Uk && kk.scopes.includes(Uk) ? bk(Rk) : null;
-       if (null !== Ak) return Ak;
-       const Ck = null !== (rk = null !== (Yk = null !== (wk = Rk.find((kk => {
- ... (16 more removed lines; see GitHub link above)
+     class ME {
+       async requestPutUrl(EE) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
+       }
+       async requestPostTargets(EE) {
+         return {
+           targets: Array.from({
+             length: EE.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L272` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L483) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L272)

```diff
-   44342: (kk, Rk, jk) => {
+   42346: (EE, mE, XE) => {
```

#### 27. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L274-L276` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L485) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L274-L276)

```diff
-       d: () => Ak,
-       h: () => yk,
-       l: () => Ek
+       e: () => lE
```

#### 28. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L278-L298` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L487-L488) · [Before (L278-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L278-L298)

```diff
-     var rk = jk(76),
-       Yk = jk(44349);
- 
-     function Qk(kk) {
-       let {
-         achRarities: Rk
-       } = kk;
-       return new Map(Object.entries(Rk).map((kk => {
-         let [Rk, {
-           achPercent: jk,
-           achTier: rk
-         }] = kk;
-         return [Rk, {
-           percent: jk,
-           tier: rk
-         }]
- ... (5 more removed lines; see GitHub link above)
+     var uE = XE(41081),
+       OE = XE.n(uE);
```

#### 29. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L301-L304` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L491) · [Before (L301-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L301-L304)

```diff
-       const [kk, Rk] = (0, rk.useState)((() => Yk.achievementClientState.getSnapshot()));
-       return (0, rk.useEffect)((() => (Rk(Yk.achievementClientState.getSnapshot()), Yk.achievementClientState.subscribe((() => {
-         Rk(Yk.achievementClientState.getSnapshot())
-       })))), []), kk
+       return OE()('(()=>{var EE={13:(EE,mE,XE)=>{function uE(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function OE(EE){return EE instanceof Uint8Array&&(!uE()||!Buffer.isBuffer(EE))}function pE(EE){return EE  … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L306-L309` → after: `L493-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L493-L496) · [Before (L306-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L306-L309)

```diff
-     const Uk = new class {
-       constructor(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = kk, this.now = Rk, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+     class lE {
+       constructor() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = EE, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
```

#### 31. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L311-L312` → after: `L498-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L498-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L498-L519) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L311-L312)

```diff
-       get() {
-         return this.rarities
+       pack(EE) {
+         return new Promise(((mE, XE) => {
+           var uE;
+           const OE = null !== (uE = this.worker) && void 0 !== uE ? uE : this.start();
+           if (null === OE) return void XE(this.failure);
+           const pE = this.nextId++;
+           this.waiting.set(pE, {
+             resolve: mE,
+             reject: XE
+           });
+           const lE = {
+             id: pE,
+             text: EE
+           };
+           OE.postMessage(lE), this.watchdog ??= this.startWatchdog()
+         }))
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L314-L316` → after: `L521-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L521-L526) · [Before (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L314-L316)

```diff
-       subscribe(kk) {
-         return this.listeners.add(kk), () => {
-           this.listeners.delete(kk)
+       start() {
+         if (null !== this.failure) return null;
+         try {
+           this.worker = new pE
+         } catch (EE) {
+           return this.broke(`didn't start: ${String(EE)}`), null
```

#### 33. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L319-L327` → after: `L544-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L544-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L544-L549) · [Before (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L319-L327)

```diff
-       load() {
-         const kk = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && kk - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = kk, this.fetchRarities().then((kk => {
-           this.mocked || this.set(Qk(kk))
-         }), (kk => {
-           console.error("Failed to load achievement rarities", kk)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       startWatchdog() {
+         const EE = performance.now();
+         return setTimeout((() => {
+           if (!this.rearmed && performance.now() - EE > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
+           this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
+         }), this.quietMs)
```

#### 34. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L329-L330` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L551-L552) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L329-L330)

```diff
-       setMock(kk) {
-         this.mocked = !0, this.set(Qk(kk))
+       stopWatchdog() {
+         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
```

#### 35. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L332-L334` → after: `L554-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L554-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L554-L564) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L332-L334)

```diff
-       set(kk) {
-         this.rarities = kk;
-         for (const Rk of this.listeners) Rk()
+       broke(EE) {
+         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${EE}`), this.fail(new Error(`page recording worker failed: ${EE}`))
+       }
+       fail(EE) {
+         var mE;
+         this.failure ??= EE, this.stopWatchdog(), null === (mE = this.worker) || void 0 === mE || mE.terminate(), this.worker = null;
+         for (const {
+             reject: XE
+           }
+           of this.waiting.values()) XE(EE);
+         this.waiting.clear()
```

#### 36. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L357` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L568) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L357)

```diff
-   44375: (kk, Rk, jk) => {
+   42331: (EE, mE, XE) => {
```

#### 37. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L359-L365` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L570) · [Before (L359-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L359-L365)

```diff
-       d: () => Ak,
-       h: () => Lk,
-       j: () => dk,
-       l: () => Bk,
-       p: () => bk,
-       r: () => Dk,
-       t: () => lk
+       d: () => OE
```

#### 38. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L367-L395` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L572) · [Before (L367-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L367-L395)

```diff
-     var rk = jk(76),
-       Yk = jk(4490),
-       Qk = jk(44382),
-       wk = jk(41826),
-       Tk = jk(44390);
-     const ck = 6e4,
-       yk = 60 * ck,
-       Uk = 24 * yk;
- 
-     function Ak(kk, Rk) {
-       const jk = kk - Rk;
-       return jk <= 0 ? null : jk >= Uk ? {
-         unit: "days",
-         count: Math.floor(jk / Uk)
-       } : jk >= yk ? {
-         unit: "hours",
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(42333);
```

#### 39. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L398-L409` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L575-L578) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L398-L409)

```diff
-       return kk.hidesCountdown ? null : Ck(kk)
-     }
- 
-     function Gk(kk, Rk) {
-       return (0, Yk.X)(kk, Rk) ? null : Ek(kk)
-     }
- 
-     function Lk(kk, Rk) {
-       let jk = null;
-       for (const rk of kk.tiers) {
-         const kk = null === rk.unlockedAt ? Gk(rk.definition, Rk) : null;
-         null !== kk && (null === jk || kk < jk) && (jk = kk)
+       const mE = (new TextEncoder).encode(EE);
+       return {
+         bytes: (0, uE.b)(mE),
+         inflatedBytes: mE.byteLength
```

#### 40. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L452-L465` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L589-L592) · [Before (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L452-L465)

```diff
-     function dk(kk, Rk) {
-       const jk = [],
-         rk = [];
-       for (const Yk of kk.shown.sets) {
-         const wk = Ik(kk, Yk, Rk);
-         0 !== wk.length && ((0, Qk.u)(Yk, Rk) ? jk.push(...wk) : rk.push({
-           set: Yk,
-           badges: wk
-         }))
-       }
-       return jk.length > 0 ? [{
-         set: null,
-         badges: jk
-       }, ...rk] : rk
+     function pE() {
+       const EE = performance.now(),
+         mE = Date.now();
+       return Math.abs(mE - (EE + OE)) > uE && (OE = mE - EE), EE + OE
```

#### 41. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L468-L482` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L603-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L603-L610) · [Before (L468-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L468-L482)

```diff
-     function lk(kk) {
-       const [Rk, jk] = (0, rk.useState)(Date.now);
-       let Qk = Number.POSITIVE_INFINITY;
-       for (const rk of kk)
-         for (const kk of Object.values(rk.achievements)) {
-           const jk = (0, Yk.X)(kk, Rk) ? null : Ck(kk);
-           Qk = Math.min(Qk, null !== jk && void 0 !== jk ? jk : Number.POSITIVE_INFINITY)
-         }
-       return (0, rk.useEffect)((() => {
-         if (Qk === Number.POSITIVE_INFINITY) return;
-         const kk = setTimeout((() => {
-           jk(Date.now())
-         }), Math.min(ck, Qk - Rk));
-         return () => {
-           clearTimeout(kk)
+     function lE() {
+       return {
+         segmentUploadUrl: `${pE.clientSideServerUrls.indexUrl}${uE.m}`,
+         manifestUrl: `${pE.clientSideServerUrls.indexUrl}${uE.h}`,
+         timeline: {
+           url: `${pE.clientSideServerUrls.indexUrl}${OE.p}`,
+           maxEvents: OE.f,
+           maxBodyBytes: OE.c
```

#### 42. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L484` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L612) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L484)

```diff
-       }), [Rk, Qk]), Rk
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L487` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L615) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L487)

```diff
-   44390: (kk, Rk, jk) => {
+   42376: (EE, mE, XE) => {
```

#### 44. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L489-L490` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L617) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L489-L490)

```diff
-       b: () => Gk,
-       e: () => qk,
+       d: () => OE,
```

#### 45. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L492-L498` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L619) · [Before (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L492-L498)

```diff
-       h: () => Ek,
-       l: () => Dk,
-       o: () => Ik,
-       p: () => Lk,
-       t: () => Sk,
-       u: () => dk,
-       w: () => Kk
+       i: () => pE
```

#### 46. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L500-L507` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L621-L622) · [Before (L500-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L500-L507)

```diff
-     var rk = jk(163),
-       Yk = jk(4490),
-       Qk = jk(4484),
-       wk = jk(38636),
-       Tk = jk(44326),
-       ck = jk(41436),
-       yk = jk(4470);
-     const Uk = new Map;
+     var uE = XE(2269);
+     const OE = 32768;
```

#### 47. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L510-L527` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L625) · [Before (L510-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L510-L527)

```diff
-       let Rk = Uk.get(kk);
-       if (!Rk) {
-         Rk = new Map;
-         for (const jk of (0, Yk.O)(kk)) jk.ids.forEach(((kk, rk) => {
-           Rk.set(kk, {
-             index: rk + 1,
-             count: jk.ids.length
-           })
-         }));
-         Uk.set(kk, Rk)
-       }
-       return Rk
-     }
- 
-     function Ck(kk, Rk) {
-       var jk;
- ... (2 more removed lines; see GitHub link above)
+       return (new TextEncoder).encode(EE).byteLength
```

#### 48. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L529-L563` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L627-L629) · [Before (L529-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L529-L563)

```diff
- 
-     function Ek(kk, Rk, jk) {
-       var Tk, ck, yk, Uk;
-       const Ek = Rk.achievements[jk],
-         Gk = (0, Qk.g)(Rk.scope, jk),
-         Lk = Object.hasOwn(kk.unlocks, Gk) ? kk.unlocks[Gk] : null,
-         Dk = kk.unclaimed.includes(Gk),
-         bk = null !== (Tk = null === (ck = Ek.progress) || void 0 === ck ? void 0 : ck.target) && void 0 !== Tk ? Tk : 0,
-         Bk = Ek.progress && (0, Qk.g)(Rk.scope, Ek.progress.counter),
-         Ik = Bk && Object.hasOwn(kk.counters, Bk) ? kk.counters[Bk] : 0,
-         dk = void 0 !== kk.otherPlayer,
-         lk = !dk && null === Lk && void 0 !== Ek.progress && bk > 1;
-       return {
-         key: Gk,
-         scope: Rk.scope,
-         id: jk,
- ... (19 more removed lines; see GitHub link above)
+     const lE = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 49. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L565-L589` → after: `L631-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L631-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L631-L646) · [Before (L565-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L565-L589)

```diff
-     }
- 
-     function Gk(kk, Rk, jk) {
-       var Yk, Qk;
-       const yk = (0, rk.h)();
-       for (const rk of Rk.achUnlocked) yk[rk] = 0;
-       return {
-         hasRecord: !0,
-         releasedScopes: jk,
-         shown: (0, Tk.b)(wk.f, jk).shown,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: yk,
-         claims: yk,
-         counters: (0, rk.h)(),
-         xp: null !== (Yk = kk.achXp) && void 0 !== Yk ? Yk : 0,
- ... (9 more removed lines; see GitHub link above)
+       async fetch(EE, mE, XE, OE, pE) {
+         if (this.inFlightBytes + XE > 49152) return await fetch(EE, mE);
+         this.inFlightBytes += XE, this.countLabel(OE, 1), null === pE || void 0 === pE || pE(!0);
+         const lE = () => {
+           this.inFlightBytes -= XE, this.countLabel(OE, -1)
+         };
+         let UE;
+         try {
+           UE = await fetch(EE, {
+             ...mE,
+             keepalive: !0
+           })
+         } catch (qE) {
+           var DE;
+           if (lE(), null !== (DE = mE.signal) && void 0 !== DE && DE.aborted || (0, uE.c)()) throw qE;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", qE), null === pE || void 0 === pE || pE(!1), await fetch(EE, mE)
```

#### 50. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L592-L604` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L650) · [Before (L592-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L592-L604)

```diff
-     }
- 
-     function Lk(kk, Rk) {
-       var jk, Yk, Qk;
-       return null !== (jk = (0, rk.b)(null !== (Yk = null === (Qk = kk.otherPlayer) || void 0 === Qk ? void 0 : Qk.secrets) && void 0 !== Yk ? Yk : {}, Rk)) && void 0 !== jk ? jk : 0
-     }
- 
-     function Dk(kk) {
-       const Rk = new Map;
-       for (const {
-           definition: rk
-         }
-         of kk) {
+       isInFlight(EE) {
```

#### 51. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L606` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L652) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L606)

```diff
-         if (rk.hint) Rk.set(rk.hint, (null !== (jk = Rk.get(rk.hint)) && void 0 !== jk ? jk : 0) + 1)
+         return (null !== (mE = this.inFlightLabels.get(EE)) && void 0 !== mE ? mE : 0) > 0
```

#### 52. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L608-L650` → after: `L654-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L654-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L654-L670) · [Before (L608-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L608-L650)

```diff
-       return [...Rk]
-     }
- 
-     function bk(kk, Rk) {
-       const jk = (0, Qk.i)(Rk),
-         rk = jk && kk.shown.getAchievementSet(jk.scope);
-       return rk && Object.hasOwn(rk.achievements, jk.name) ? Ek(kk, rk, jk.name) : null
-     }
- 
-     function Bk(kk, Rk) {
-       return (0, yk.d)(Rk) || Object.hasOwn(kk.unlocks, Rk)
-     }
- 
-     function Ik(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return Object.keys(Rk.achievements).map((jk => Ek(kk, Rk, jk))).filter((Rk => Bk(kk, Rk.key) && (!(0, Yk.X)(Rk.definition, jk) || null !== Rk.unlockedAt)))
- ... (27 more removed lines; see GitHub link above)
+       sendBeacon(EE, mE) {
+         const XE = pE(mE);
+         return !(this.inFlightBytes + XE > 57344) && this.beaconSent(navigator.sendBeacon(EE, new Blob([mE], {
+           type: "text/plain"
+         })), XE)
+       }
+       sendUploadBeacon(EE, mE, XE) {
+         return !(this.inFlightBytes + XE > 40960) && this.beaconSent(navigator.sendBeacon(EE, mE), XE)
+       }
+       countLabel(EE, mE) {
+         var XE;
+         void 0 !== EE && this.inFlightLabels.set(EE, (null !== (XE = this.inFlightLabels.get(EE)) && void 0 !== XE ? XE : 0) + mE)
+       }
+       beaconSent(EE, mE) {
+         return EE && (this.inFlightBytes += mE, setTimeout((() => {
+           this.inFlightBytes -= mE
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L653-L678` → after: `L673-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L673-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L673-L699) · [Before (L653-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L653-L678)

```diff
- 
-     function lk(kk) {
-       return null === kk.progress ? 0 : kk.progress.value / kk.progress.target
-     }
- 
-     function Sk(kk) {
-       return null === kk.unlockedAt && !kk.hidden && !(0, Yk.X)(kk.definition) && null !== kk.progress && kk.progress.value > 0
-     }
- 
-     function qk(kk, Rk) {
-       return lk(Rk) - lk(kk) || kk.xp - Rk.xp
-     }
-     const nk = [
-       [10, "X"],
-       [9, "IX"],
-       [5, "V"],
- ... (10 more removed lines; see GitHub link above)
+   },
+   42383: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(42376),
+       OE = XE(1562);
+     const pE = 6e4;
+     async function lE(EE, mE) {
+       const XE = JSON.stringify(mE);
+       try {
+         const mE = await uE.g.fetch(EE, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+ ... (11 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L681` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L702) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L681)

```diff
-   41837: (kk, Rk, jk) => {
+   42391: (EE, mE, XE) => {
```

#### 55. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L687-L714` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L707-L710) · [Before (L687-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L687-L714)

```diff
-     var rk = jk(76),
-       Yk = jk(2241),
-       Qk = jk.n(Yk),
-       wk = jk(761),
-       Tk = jk(776),
-       ck = jk(2421),
-       yk = jk(2015),
-       Uk = jk(2260),
-       Ak = jk(2253),
-       Ck = jk(1454);
-     const Ek = new(Qk())({
-         ttl: 6e4,
-         max: 100
-       }),
-       Gk = new Set;
- 
- ... (12 more removed lines; see GitHub link above)
+     var uE = XE(42376);
+     const OE = 16384,
+       pE = 100,
+       lE = (0, uE.i)(',"domSegments":[]');
```

#### 56. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L717-L734` → after: `L713-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L713-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L713-L719) · [Before (L717-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L717-L734)

```diff
-       const jk = Dk(Rk),
-         rk = Ek.get(jk);
-       if ((null === rk || void 0 === rk ? void 0 : rk.userContext) === kk) return rk.response;
-       const Yk = async function(kk, Rk) {
-         try {
-           return await kk()
-         } catch (rk) {
-           var jk;
-           if (!(rk instanceof wk.d) || 429 !== rk.httpCode) throw rk;
-           if (await (0, Tk.F)((0, Uk.j)(Math.max(Ik, null !== (jk = rk.retryAfterMs) && void 0 !== jk ? jk : 0))), !Rk()) throw Bk.add(rk), rk;
-           return kk()
-         }
-       }((() => yk.d.makeSocialApiRequest("/social/get-player-achievements", kk, Rk)), (() => {
-         var kk;
-         return (null === (kk = Ek.get(jk)) || void 0 === kk ? void 0 : kk.response) === Yk
-       })).then((kk => function(kk) {
- ... (2 more removed lines; see GitHub link above)
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OE;
+       const {
+         domSegments: UE,
+         ...DE
+       } = EE.manifest, qE = () => ({
+         ...EE,
+         manifest: {
```

#### 57. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L736-L755` → after: `L721-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L721-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L721-L743) · [Before (L736-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L736-L755)

```diff
-           achReleasedScopes: null !== (Rk = kk.achReleasedScopes) && void 0 !== Rk ? Rk : [],
-           achOwnAll: null !== (jk = kk.achOwnAll) && void 0 !== jk ? jk : null
-         }
-       }(kk)));
-       return Ek.set(jk, {
-         userContext: kk,
-         response: Yk
-       }), Yk.catch((kk => {
-         var Rk;
-         ! function(kk) {
-           kk instanceof wk.d && bk.has(kk.httpCode) || kk instanceof Error && Bk.has(kk) || (0, ck.reportClientError)("uncaught", kk, `achievements_${(0,Ak.l)(kk)}`)
-         }(kk), (null === (Rk = Ek.get(jk)) || void 0 === Rk ? void 0 : Rk.response) === Yk && Ek.delete(jk)
-       })), Yk
-     }
- 
-     function lk(kk) {
- ... (4 more removed lines; see GitHub link above)
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), CE = (0, uE.i)(JSON.stringify(qE())), IE = [];
+       let cE = {
+           request: qE(),
+           items: []
+         },
+         LE = CE;
+       const ME = (EE, mE) => {
+           var XE;
+           return "domSegments" === mE ? null !== (XE = EE.manifest.domSegments) && void 0 !== XE ? XE : [] : "creatorGrants" === mE ? EE.creatorGrants : EE.manifest[mE]
+         },
+         eE = (EE, mE, XE) => XE + (EE.length > 0 ? 1 : "domSegments" === mE.list ? lE : 0);
+ ... (7 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L760-L813` → after: `L749-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L749-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L749-L773) · [Before (L760-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L760-L813)

```diff
-       const {
-         userContext: Rk,
-         isUserContextUpdating: jk
-       } = (0, Ck.d)(), Yk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, Qk = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, wk = null === kk || void 0 === kk ? void 0 : kk.achScope, Tk = null === kk || void 0 === kk ? void 0 : kk.achAll, ck = kk && Dk … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [Ak, Ek] = (0, rk.useState)(0);
-       return (0, rk.useEffect)((() => {
-         const kk = () => {
-           Ek((kk => kk + 1))
-         };
-         return Gk.add(kk), () => {
-           Gk.delete(kk)
- ... (38 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE;
+       return UE(EE, function(EE) {
+         var mE;
+         return [...EE.creatorGrants.map((EE => ({
+           list: "creatorGrants",
+           value: EE
+         }))), ...EE.manifest.games.map((EE => ({
+           list: "games",
+           value: EE
+         }))), ...EE.manifest.videoSegments.map((EE => ({
+           list: "videoSegments",
+           value: EE
+         }))), ...EE.manifest.telemetrySegments.map((EE => ({
+           list: "telemetrySegments",
+           value: EE
+         }))), ...(null !== (mE = EE.manifest.domSegments) && void 0 !== mE ? mE : []).map((EE => ({
+ ... (9 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L816` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L776) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L816)

```diff
-   42400: (kk, Rk, jk) => {
+   42398: (EE, mE, XE) => {
```

#### 60. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L818-L820` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L778) · [Before (L818-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L818-L820)

```diff
-       e: () => Yk,
-       g: () => rk,
-       k: () => Tk
+       b: () => uE
```

#### 61. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L822-L827` → after: `L780-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L780-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L780-L784) · [Before (L822-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L822-L827)

```diff
-     const rk = "Plugin|Achievements",
-       Yk = 8,
-       Qk = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function wk(kk) {
-       return "object" === typeof kk && null !== kk && !Array.isArray(kk)
+     class uE extends Error {
+       constructor(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(EE), this.status = mE, this.storageCode = XE
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L831` → after: `L815-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L815-L818) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L831)

```diff
-       return wk(kk) && Qk.includes(kk.achKind) ? kk : (console.warn("Ignored a malformed achievements message"), null)
+       return {
+         count: Math.ceil(EE.segmentDurationMs / EE.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * EE.bitrate / 8 * (EE.partDurationMs / 1e3)) + 32768
+       }
```

#### 63. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L833-L834` → after: `L820-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L820-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/324.js#L820-L822) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/324.js#L833-L834)

```diff
-   },
-   44370: () => {}
+     const UE = 24576,
+       DE = (Math.ceil(UE / 3), 432e5)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/325.js#L4)

```diff
-   41856: (kk, Rk, jk) => {
+   43704: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L10` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/325.js#L21-L25) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/325.js#L10)

```diff
-       p: () => Ik
+       q: () => NE,
+       t: () => QE,
+       x: () => wE,
+       y: () => BE,
+       z: () => gE
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L12-L17` → after: `L27-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L27-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/325.js#L27-L72) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/325.js#L12-L17)

```diff
-     var rk = jk(778),
-       Yk = jk(2385),
-       Qk = jk(7802);
-     class wk {
-       constructor(kk, Rk) {
-         this.width = kk, this.capacity = Rk, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(kk * Rk)
+     var uE = XE(1912),
+       OE = XE(33),
+       pE = XE(1649),
+       lE = XE(4218),
+       UE = XE(7710),
+       DE = XE(7832),
+       qE = XE(6485);
+     let CE, IE = !1,
+       cE = !1,
+       LE = !1,
+       ME = !1;
+     const eE = 1300,
+       AE = 3e3;
+     let PE = 0,
+       oE = !1,
+       JE = !1,
+ ... (30 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L19-L24` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/325.js#L74-L78) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/325.js#L19-L24)

```diff
-       push(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const jk = this.data,
-           rk = this.next * this.width;
-         for (let Yk = 0; Yk < this.width; Yk++) jk[rk + Yk] = kk[Rk + Yk];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+     }
+ 
+     function BE(EE) {
+       return zE.add(EE), () => {
+         zE.delete(EE)
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L26-L35` → after: `L80-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L80-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/325.js#L80-L92) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/325.js#L26-L35)

```diff
-       rows() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
-         const jk = [],
-           rk = (this.next - this.size + this.capacity) % this.capacity;
-         for (let Yk = 0; Yk < this.size; Yk++) {
-           const Qk = (rk + Yk) % this.capacity * this.width;
-           this.data[Qk + kk] >= Rk && jk.push(Array.from(this.data.subarray(Qk, Qk + this.width)))
-         }
-         return jk
+     }
+ 
+     function fE() {
+       (0, UE.j)(lE.A.Menu, (0, pE.u)() ? 0 : lE.A.Menu)
+     }
+ 
+     function KE() {
+       JE = !1, TE = 0, fE(), YE()
+     }
+ 
+     function gE(EE) {
+       return jE.add(EE), () => {
+         jE.delete(EE)
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L37-L38` → after: `L94-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L94-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/325.js#L94-L223) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/325.js#L37-L38)

```diff
-       lines() {
-         return this.rows().map((kk => kk.join(",")))
+     }
+ 
+     function WE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+       cE = !1, EE !== IE && (IE = EE, ME = !1, clearTimeout(CE), LE = !IE && bE, IE ? (oE = !1, JE = !1, TE = 0) : sE() && !bE && (JE = !0), bE = !1, IE && !sE() && aE(), Em(mE), LE && YE())
+     }
+ 
+     function xE(EE) {
+       HE = EE
+     }
+ 
+     function NE() {
+       return HE
+     }
+ 
+     function FE(EE) {
+ ... (114 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L41-L81` → after: `L226-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L226-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/325.js#L226-L301) · [Before (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/325.js#L41-L81)

```diff
-     const Tk = 16,
-       ck = {
-         idle: 0,
-         DA: 1,
-         Ajk: 2,
-         Cjk: 3,
-         TE: 4
-       },
-       yk = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
-       },
-       Uk = {
-         lockGained: 1,
- ... (25 more removed lines; see GitHub link above)
+ 
+     function PE() {
+       var EE, mE;
+       return AE(null !== (EE = null === (mE = lE) || void 0 === mE ? void 0 : mE.recorder.current) && void 0 !== EE ? EE : null, DE.busy(), DE.memoryBytes())
+     }
+   },
+   43536: (EE, mE, XE) => {
+     XE.d(mE, {
+       $: () => RE,
+       B: () => KE,
+       E: () => QE,
+       I: () => jE,
+       M: () => HE,
+       N: () => iE,
+       R: () => TE,
+       U: () => yE,
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L83-L382` → after: `L303-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L303-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/325.js#L303-L432) · [Before (L83-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/325.js#L83-L382)

```diff
-     }
-     const Ik = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(Ek.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(kk, Rk) {
-         this.startedClient = kk, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bk(kk)) : Rk && this.allocate()
-       }
-       lockGained() {
-         this.allocate(), this.change(Uk.lockGained)
-       }
-       allocate() {
-         null === this.rings && (this.rings = new Bk, null !== this.startedClient && this.changeAt(this.startedAtMs, bk(this.startedClient), 1))
- ... (284 more removed lines; see GitHub link above)
+       return EE
+     }
+     const UE = new TextEncoder,
+       DE = new TextDecoder;
+ 
+     function qE(EE) {
+       return EE
+     }
+     let CE;
+ 
+     function IE(EE) {
+       return null === EE || "object" !== typeof EE ? EE : [lE(EE.policy), lE(EE.dD)]
+     }
+ 
+     function cE(EE) {
+       return null === EE || "object" !== typeof EE ? EE : [pE(EE.Km, qE), pE(EE.yD, qE)]
+ ... (114 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L4-L6)

```diff
-   41913: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       PartyStripFigures: () => dk
+   42449: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => Pq,
+       e: () => vL
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L16` → after: `L9-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L9-L141) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L8-L16)

```diff
-     var rk = jk(76),
-       Yk = jk(7228),
-       Qk = jk(39173),
-       wk = jk(41919),
-       Tk = jk(41946),
-       ck = jk(7209),
-       yk = jk(41380),
-       Uk = jk(41393),
-       Ak = jk(7225);
+     const uE = "0.9.4",
+       OE = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: uE
+       };
+     var pE = OE;
+     const lE = "$early_access_features",
+       UE = "$active_feature_flags",
+       DE = "$feature_flag_details",
+       qE = "$feature_flag_errors",
+       CE = "$feature_flag_evaluated_at",
+       IE = "$feature_flag_request_id",
+       cE = "$minimal_flag_called_events",
+       LE = "$enabled_feature_flags",
+ ... (117 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L19` → after: `L144-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L144-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L144-L161) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L19)

```diff
-       return (0, yk.e)(kk)
+       var mE;
+       const XE = [];
+       return null !== (mE = JSON.stringify(EE, (function(EE, mE) {
+         if ("bigint" == typeof mE) return mE.toString();
+         if ("function" != typeof mE && "symbol" != typeof mE) {
+           if (mE instanceof Error) return {
+             name: mE.name,
+             message: mE.message,
+             stack: mE.stack
+           };
+           if (mE && "object" == typeof mE) {
+             for (; XE.length > 0 && XE[XE.length - 1] !== this;) XE.pop();
+             if (XE.includes(mE)) return "[Circular]";
+             XE.push(mE)
+           }
+           return mE
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L21-L68` → after: `L163-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L163-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L163-L207) · [Before (L21-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L21-L68)

```diff
-     class Ek {
-       constructor(kk, Rk, jk) {
-         this.container = kk, this.onDone = jk, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.vA = () => {
-           this.frame++;
-           let kk = !1,
-             Rk = 0;
-           if (this.keys.forEach(((jk, rk) => {
-               var Yk;
-               if (void 0 !== Ak.i.current().still(jk)) return;
-               Rk++;
-               const Qk = function(kk, Rk, jk) {
-                 const rk = kk.getBoundingClientRect(),
-                   Yk = rk.left + Rk * rk.width / jk,
-                   Qk = rk.left + (Rk + 1) * rk.width / jk,
-                   wk = (Yk + Qk) / 2;
-                 let Tk = null;
- ... (32 more removed lines; see GitHub link above)
+     const PX = Object.prototype,
+       oX = PX.hasOwnProperty,
+       JX = PX.toString,
+       TX = Array.isArray || function(EE) {
+         return "[object Array]" === JX.call(EE)
+       },
+       yX = EE => "function" == typeof EE,
+       bX = EE => EE === Object(EE) && !TX(EE),
+       HX = EE => {
+         if (bX(EE)) {
+           for (const mE in EE)
+             if (oX.call(EE, mE)) return !1;
+           return !0
+         }
+         return !1
+       },
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L70-L71` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L209-L219) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L70-L71)

```diff
-       stop() {
-         this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
+     }
+ 
+     function xX(EE) {
+       return "u" > typeof Event && NX(EE, Event)
+     }
+ 
+     function NX(EE, mE) {
+       try {
+         return EE instanceof mE
+       } catch (EE) {
+         return !1
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L73-L76` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L221-L231) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L73-L76)

```diff
-       endAfter(kk) {
-         this.timeoutIds.push(setTimeout((() => {
-           this.stop(), this.onDone()
-         }), kk))
+     }
+     const FX = [!0, "true", 1, "1", "yes"],
+       wX = EE => LX(FX, EE),
+       GX = [!1, "false", 0, "0", "no"];
+ 
+     function vX(EE, mE, XE, uE, OE, pE, lE) {
+       try {
+         var UE = EE[pE](lE),
+           DE = UE.value
+       } catch (EE) {
+         return void XE(EE)
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L84-L123` → after: `L236-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L236-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L236-L250) · [Before (L84-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L84-L123)

```diff
-     function Bk(kk, Rk) {
-       const [jk, Yk] = (0, rk.useState)(new Map), Qk = (0, rk.useRef)(kk);
-       Qk.current = kk;
-       const wk = JSON.stringify(kk.map((kk => kk.name)));
-       return (0, rk.useEffect)((() => {
-         const kk = Qk.current.map((kk => kk.name)).filter((kk => "" !== kk));
-         if (!Rk || 0 === kk.length) return;
-         const jk = new Set,
-           rk = (kk, Rk) => {
-             const rk = setTimeout((() => {
-               jk.delete(rk), Rk()
-             }), kk);
-             jk.add(rk)
-           },
-           wk = kk => {
-             rk(2e4 + 2e4 * Math.random(), (() => {
- ... (24 more removed lines; see GitHub link above)
+     function nX(EE) {
+       return function() {
+         var mE = this,
+           XE = arguments;
+         return new Promise((function(uE, OE) {
+           var pE = EE.apply(mE, XE);
+ 
+           function lE(EE) {
+             vX(pE, uE, OE, lE, UE, "next", EE)
+           }
+ 
+           function UE(EE) {
+             vX(pE, uE, OE, lE, UE, "throw", EE)
+           }
+           lE(void 0)
```

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L125` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L252) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L125)

```diff
-       }), [kk, jk])
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L127-L154` → after: `L254-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L254-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L254-L263) · [Before (L127-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L127-L154)

```diff
-     var Ik = jk(1413);
-     const dk = (0, rk.memo)((function(kk) {
-       let {
-         people: Rk,
-         onShown: jk,
-         onStills: yk
-       } = kk;
-       const Uk = (0, rk.useRef)(null),
-         Ak = (0, rk.useRef)(jk);
-       Ak.current = jk;
-       const Ck = (0, rk.useRef)(!1),
-         Gk = (0, rk.useRef)(null),
-         Lk = Rk.map((kk => Object.entries((0, Yk.k)(kk.cosmetics)))),
-         Dk = JSON.stringify(Lk),
-         bk = (0, rk.useMemo)((() => {
-           const kk = Lk.map(((kk, Rk) => ({
- ... (12 more removed lines; see GitHub link above)
+     const VX = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       YX = new Map,
+       kX = function(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!EE) return !1;
+         const XE = function(EE, mE) {
+             let XE = "";
+             for (let uE = 0; mE.length > uE; uE++) {
+               const EE = mE[uE];
+               XE += EE.length + ":" + EE
```

#### 10. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L157-L164` → after: `L421-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L421-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L421-L447) · [Before (L157-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L157-L164)

```diff
-         }), [Dk]),
-         dk = void 0 !== yk,
-         lk = Bk(Rk, !dk),
-         Sk = (0, rk.useMemo)((() => void 0 === lk ? bk : {
-           ...bk,
-           emotes: lk
-         }), [bk, lk]);
-       return (0, Tk.d)(Uk, Qk.e, Sk), (0, rk.useEffect)((() => {
+           return [Ju, ""]
+         }],
+         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, EE => EE && EE[3] ? ["iOS", [EE[3], EE[4], EE[5] || "0"].join(".")] : ["iOS", ""]],
+         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, EE => {
+           let mE = "";
+           return EE && EE.length >= 3 && (mE = hX(EE[2]) ? EE[3] : EE[2]), ["watchOS", mE]
+         }],
+         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), EE => EE && EE[2] ? [aX, [EE[2], EE[3], EE[4] || "0"].join(".")] : [aX, ""]],
+         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, EE => {
+           const mE = ["Mac OS X", ""];
+           return EE && EE[1] && (mE[1] = [EE[1], EE[2], EE[3] || "0"].join(".")), mE
+         }],
+         [/Mac/i, ["Mac OS X", ""]],
+         [/CrOS/, ["Chrome OS", ""]],
+         [/Linux|debian/i, ["Linux", ""]]
+       ],
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L166-L171` → after: `L449-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L449-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L449-L483) · [Before (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L166-L171)

```diff
-         Ck.current = !1, null === (kk = Ak.current) || void 0 === kk || kk.call(Ak, !1)
-       }), [bk]), (0, rk.useEffect)((() => {
-         if (!dk) return;
-         const kk = new Ek(Uk.current, Rk, yk);
-         return Ck.current && kk.drawn(), Gk.current = kk, () => {
-           kk.stop(), Gk.current = null
+         const uE = au(EE);
+         return uE === mu || uE === Eu || "Kobo" === uE || "Kindle Fire" === uE || uE === hu ? tX : uE === Mu || uE === Au || uE === eu || uE === bu ? "Console" : uE === Xu ? "Wearable" : uE ? dX : "Android" === (null == mE ? void 0 : mE.userAgentDataPlatform) && (null !== (XE = n … [truncated]
+         var OE, pE, lE
+       },
+       EO = /\bFBAV\/(\d+(?:\.\d+)*)/i,
+       mO = [
+         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
+         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
+         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", EO],
+         [/\bFBAN\/EMA\b/i, "Facebook Lite", EO],
+         [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", EO],
+         [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
+         [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
+         [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i],
+         [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
+         [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L173-L184` → after: `L485-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L485-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L485-L577) · [Before (L173-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L173-L184)

```diff
-       }), [dk, Dk]), (0, Ik.jsx)("div", {
-         className: "PartyStripFigures",
-         ref: Uk
-       })
-     }))
-   },
-   41946: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Qk
-     });
-     var rk = jk(76),
-       Yk = jk(5675);
+       }
+       return mE
+     }
+ 
+     function pO(EE, mE) {
+       if (!mE) return EE;
+       let XE = [];
+       try {
+         XE = Object.keys(mE)
+       } catch (EE) {
+         XE = []
+       }
+       for (const uE of XE) {
+         let XE;
+         try {
+           XE = mE[uE]
+ ... (77 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L187-L211` → after: `L580-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L580-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L580-L629) · [Before (L187-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L187-L211)

```diff
-       const Qk = (0, rk.useRef)(null),
-         {
-           width: wk,
-           height: Tk
-         } = (0, Yk.e)(kk);
-       (0, rk.useEffect)((() => {
-         const jk = Rk(kk.current);
-         return Qk.current = jk, () => {
-           jk.close(), Qk.current = null
-         }
-       }), [kk, Rk]), (0, rk.useEffect)((() => {
-         wk <= 0 || Tk <= 0 || Qk.current.resize(wk, Tk)
-       }), [wk, Tk]), (0, rk.useEffect)((() => {
-         Qk.current.show(jk)
-       }), [jk])
-     }
- ... (9 more removed lines; see GitHub link above)
+       return eO.apply(this, arguments)
+     }
+ 
+     function eO() {
+       return (eO = nX((function*(EE, mE, XE) {
+         let uE;
+         try {
+           return yield Promise.race([EE, new Promise(((EE, OE) => {
+             uE = LO((() => {
+               try {
+                 null == XE || XE(), EE()
+               } catch (EE) {
+                 OE(EE)
+               }
+             }), mE)
+           }))])
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L214-L219` → after: `L632-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L632-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L632-L681) · [Before (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L214-L219)

```diff
-       let [jk, rk, Yk] = kk;
-       return [0, .5, 1].map((kk => ({
-         timeFraction: kk,
-         rotation: {
-           sQ: "catmull-rom-spline",
-           point: [jk, rk, Yk + (.5 === kk ? Rk : 0)]
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
+       }
+       return XE
+     }
+ 
+     function JO(EE) {
+       for (var mE = 1; arguments.length > mE; mE++) {
+         var XE = null != arguments[mE] ? arguments[mE] : {};
+         mE % 2 ? oO(Object(XE), !0).forEach((function(mE) {
+           PO(EE, mE, XE[mE])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : oO(Object(XE)).forEach((function(mE) {
+ ... (34 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L221` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L683-L684) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L221)

```diff
-       })))
+       };
+       return uE && lE(pE, uE), XE && lE(OE, XE), HO
```

#### 16. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L225-L236` → after: `L688-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L688-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L688-L699) · [Before (L225-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L225-L236)

```diff
-       return {
-         NQ: 3200,
-         loop: !0,
-         fQ: {
-           Root: {
-             timeline: [0, .5, 1].map((kk => ({
-               timeFraction: kk,
-               position: {
-                 sQ: "catmull-rom-spline",
-                 point: [0, .5 === kk ? .18 : 0, 0]
-               }
-             })))
+       return EE && XE ? mE.length === Object.keys(XE).length && mE.every((mE => EE[mE] === XE[mE])) : EE === XE
+     }
+     var zO = class {
+       constructor(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = EE, this.stackParser = mE, this.modifiers = XE
+       }
+       buildFromUnknown(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const XE = mE && mE.mechanism || {
+             handled: !0,
+             type: "generic"
```

#### 17. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L238-L243` → after: `L701-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L701-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L701-L803) · [Before (L238-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L238-L243)

```diff
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((kk => ({
-               timeFraction: kk,
-               rotation: {
-                 sQ: "catmull-rom-spline",
-                 point: [0, .25 === kk ? .12 : .75 === kk ? -.12 : 0, 0]
+           uE = this.buildCoercingContext(XE, mE, 0).apply(EE),
+           OE = this.buildParsingContext(mE),
+           pE = this.parseStacktrace(uE, OE);
+         return {
+           $exception_list: this.convertToExceptionList(pE, XE),
+           $exception_level: "error"
+         }
+       }
+       modifyFrames(EE) {
+         var mE = this;
+         return nX((function*() {
+           for (const XE of EE) XE.stacktrace && XE.stacktrace.frames && TX(XE.stacktrace.frames) && (XE.stacktrace.frames = yield mE.applyModifiers(XE.stacktrace.frames));
+           return EE
+         }))()
+       }
+       coerceFallback(EE) {
+ ... (87 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L245` → after: `L805-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L805-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L805-L864) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L245)

```diff
-             })))
+               XE = Object.getPrototypeOf(XE)
+             }
+           }
+         } catch (EE) {}
+       }
+       buildCoercingContext(EE, mE) {
+         var XE = this;
+         let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           OE = 0,
+           pE = 0,
+           lE = !1;
+         const UE = new Set,
+           DE = [],
+           qE = {},
+           CE = function(EE, mE) {
+             let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (44 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L247-L248` → after: `L866-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L866-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L866-L877) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L247-L248)

```diff
-           ArmLeftMesh: {
-             timeline: Qk(kk, jk)
+           IE = function(XE) {
+             let uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return JO(JO({}, mE), {}, {
+               syntheticException: 0 == XE ? mE.syntheticException : void 0,
+               mechanism: 0 == XE ? EE : {},
+               apply(EE) {
+                 const mE = CE(EE, XE, uE + 1);
+                 if (!mE) throw qE;
+                 return mE
+               },
+               next: EE => CE(EE, XE + 1)
+             })
```

#### 20. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L250-L251` → after: `L879-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L879-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L879-L963) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L250-L251)

```diff
-           ArmRightMesh: {
-             timeline: Qk(Rk, -jk)
+           cE = IE(uE);
+         return JO(JO({}, cE), {}, {
+           apply: EE => {
+             var mE;
+             return null !== (mE = CE(EE, uE)) && void 0 !== mE ? mE : this.coerceFallback(cE)
+           }
+         })
+       }
+     };
+     const QO = /^([a-z][a-z0-9.+-]+):/i,
+       SO = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function iO(EE) {
+       if (!EE || "<anonymous>" === EE) return !1;
+       const mE = QO.exec(EE);
+       return !mE || SO.includes(mE[1].toLowerCase())
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L271` → after: `L970-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L970-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L970-L985) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L271)

```diff
-       return rk.set(kk, Rk), kk
+       const XE = mE.start + mE.length,
+         uE = VO(EE, mE);
+       uE && EE.splice(XE + uE === EE.length ? XE : mE.start, uE)
+     }
+ 
+     function nO(EE, mE) {
+       let XE = mE.start;
+       for (; XE > 0 && wO(EE[XE - 1], EE[XE - 1 + mE.length]);) XE--;
+       return mE.start - XE
+     }
+ 
+     function VO(EE, mE) {
+       const XE = mE.start + mE.length;
+       let uE = XE;
+       for (; EE.length > uE && wO(EE[uE], EE[uE - mE.length]);) uE++;
+       return uE - XE
```

#### 22. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L275-L276` → after: `L1115-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/326.js#L1115-L1122) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/326.js#L275-L276)

```diff
-       var Rk;
-       return null !== (Rk = rk.get(kk)) && void 0 !== Rk ? Rk : null
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const XE = Object.keys(EE);
+       if (XE.sort(), !XE.length) return "[object has no keys]";
+       for (let uE = XE.length; uE > 0; uE--) {
+         const EE = XE.slice(0, uE).join(", ");
+         if (mE >= EE.length) return uE === XE.length ? EE : EE.length > mE ? `${EE.slice(0,mE)}...` : EE
+       }
+       return ""
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/327.js#L4)

```diff
-   55277: (kk, Rk, jk) => {
+   42581: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/327.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/327.js#L6)

```diff
-       PostMatchWinners: () => Ek
+       playDocsSound: () => DE
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L41` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/327.js#L8-L36) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/327.js#L8-L41)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(39173),
-       Tk = jk(41919),
-       ck = jk(41946),
-       yk = jk(2663),
-       Uk = jk(42241),
-       Ak = jk(42249),
-       Ck = jk(1413);
-     const Ek = (0, rk.memo)((function(kk) {
-       var Rk, jk;
-       let {
-         view: Yk
-       } = kk;
-       const Ek = (0, yk.i)("players"),
- ... (18 more removed lines; see GitHub link above)
+     var uE = XE(7917),
+       OE = XE(13259),
+       pE = XE(1547),
+       lE = XE(13256);
+     const UE = new Map;
+ 
+     function DE(EE, mE, XE, DE, qE) {
+       let CE, IE = 0;
+       if (mE) CE = new uE.Howl({
+         src: [`${pE.clientSideServerUrls.staticUrl}/sounds/music/${EE}.mp3`],
+         html5: !0,
+         volume: XE
+       });
+       else {
+         const mE = (0, OE.k)(EE);
+         IE = mE.ms / 1e3, CE = UE.get(EE), CE || (CE = new uE.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L43-L142` → after: `L38-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L38-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/327.js#L38-L71) · [Before (L43-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/327.js#L43-L142)

```diff
-         children: [(0, Ck.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, Ck.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: Gk
-           })
-         }), (0, Ck.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: Lk.map((kk => (0, Ck.jsxs)("div", {
-             className: Qk()("PostMatchWinnersName", {
-               IsLocal: kk.isLocal
-             }),
-             children: [(0, Ck.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: kk.name
-             }), (0, Ck.jsx)(Ak.b, {
- ... (84 more removed lines; see GitHub link above)
+         AE = () => {
+           qE.onPlay(LE())
+         },
+         PE = () => {
+           eE(!1)
+         },
+         oE = (mE, XE) => {
+           console.error(`Could not play docs sound ${EE}`, XE), eE(!0)
+         },
+         JE = (XE, uE) => {
+           mE || UE.get(EE) !== CE || (UE.delete(EE), CE.unload()), oE(XE, uE)
+         };
+       return CE.on("play", AE, cE), CE.once("end", PE, cE), CE.once("loaderror", JE), CE.once("playerror", oE, cE), {
+         pause: () => {
+           CE.pause(cE)
+         },
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L4)

```diff
-   41935: (kk, Rk, jk) => {
+   43213: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L6-L7)

```diff
-       b: () => Tk,
-       e: () => wk,
+       d: () => UE,
+       g: () => qE,
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L10-L12` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L10-L13) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L10-L12)

```diff
-     const rk = 1024,
-       Yk = 16,
-       Qk = 36e4;
+     var uE = XE(42983),
+       OE = XE(42898),
+       pE = XE(43142),
+       lE = XE(43017);
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L14-L15` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L15-L16) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L14-L15)

```diff
-       constructor(kk) {
-         this.boneCount = kk, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * kk), this.position = new Float64Array(3 * kk), this.scale = new Float64Array(3 * kk).fill(1), this.touched = new Uint8Arra … [truncated]
+       get KXE() {
+         return this._isDisposed
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L17-L25` → after: `L18-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L18-L25) · [Before (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L17-L25)

```diff
-       clampToLimits() {
-         for (let kk = 0; kk < this.boneCount; kk++)
-           if (0 !== this.touched[kk])
-             for (let Rk = 3 * kk; Rk < 3 * kk + 3; Rk++) {
-               const kk = this.rotation[Rk],
-                 jk = this.position[Rk],
-                 wk = this.scale[Rk];
-               kk >= -36e4 && kk <= Qk || (this.rotation[Rk] = ck(kk, Qk)), jk >= -1024 && jk <= rk || (this.position[Rk] = ck(jk, rk)), wk >= -Yk && wk <= Yk || (this.scale[Rk] = ck(wk, Yk, 1))
-             }
+       constructor(EE, mE, XE) {
+         let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           UE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           DE = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           qE = arguments.length > 7 ? arguments[7] : void 0,
+           CE = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, lE.e)(), EE && EE.hXE ? this._engine = EE.hXE().LJ() : this._engine = EE, this._updatable = XE, this._instanced = UE, this._divisor = qE || 1, this._label = CE, mE instanceof uE.e ? (this._data = null, this._buffer = m … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L27-L32` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L27-L32) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L27-L32)

```diff
-       reset() {
-         for (let kk = 0; kk < this.boneCount; kk++)
-           if (0 !== this.touched[kk]) {
-             this.touched[kk] = 0;
-             for (let Rk = 3 * kk; Rk < 3 * kk + 3; Rk++) this.rotation[Rk] = 0, this.position[Rk] = 0, this.scale[Rk] = 1
-           }
+       createVertexBuffer(EE, mE, XE, uE, OE) {
+         let pE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           lE = arguments.length > 6 ? arguments[6] : void 0;
+         const UE = pE ? mE : mE * Float32Array.BYTES_PER_ELEMENT,
+           qE = uE ? pE ? uE : uE * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new DE(this._engine, this, EE, this._updatable, !0, qE, void 0 === OE ? this._instanced : OE, UE, XE, void 0, void 0, !0, this._divisor || lE)
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L34-L37` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L34-L35) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L34-L37)

```diff
-     }
-     class Tk {
-       constructor(kk) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * kk), this.position = new Float64Arra … [truncated]
+       isUpdatable() {
+         return this._updatable
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L39-L40` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L37-L38) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L39-L40)

```diff
-       touch(kk, Rk, jk) {
-         0 === this.touched[kk] && (this.touched[kk] = 1, this.touchedBones[this.touchedCount++] = kk), this.boneWeight[kk] += Rk, jk && (this.overrides[kk] = 1)
+       getData() {
+         return this._data
```

#### 9. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L42-L55` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L40-L41) · [Before (L42-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L42-L55)

```diff
-       applyTo(kk, Rk, jk) {
-         let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let Yk = 0; Yk < this.touchedCount; Yk++) {
-           const Qk = this.touchedBones[Yk],
-             wk = this.boneWeight[Qk];
-           if (jk || 1 === this.overrides[Qk]) {
-             const jk = Rk * Math.min(1, wk);
-             for (let Rk = 3 * Qk; Rk < 3 * Qk + 3; Rk++) kk.rotation[Rk] += (this.rotation[Rk] / wk - kk.rotation[Rk]) * jk, kk.position[Rk] += (this.position[Rk] / wk - kk.position[Rk]) * jk, kk.scale[Rk] += (1 + this.scaleDelta[Rk] / wk - kk.scale[Rk]) * jk
-           } else {
-             const jk = rk && wk > 1 ? Rk / wk : Rk;
-             for (let Rk = 3 * Qk; Rk < 3 * Qk + 3; Rk++) kk.rotation[Rk] += this.rotation[Rk] * jk, kk.position[Rk] += this.position[Rk] * jk, kk.scale[Rk] *= 1 + this.scaleDelta[Rk] * jk
-           }
-           kk.touched[Qk] = 1
-         }
+       getBuffer() {
+         return this._buffer
```

#### 10. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L57-L61` → after: `L43-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L43-L55) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L57-L61)

```diff
-       clear() {
-         for (let kk = 0; kk < this.touchedCount; kk++) {
-           const Rk = this.touchedBones[kk];
-           this.touched[Rk] = 0, this.overrides[Rk] = 0, this.boneWeight[Rk] = 0;
-           for (let kk = 3 * Rk; kk < 3 * Rk + 3; kk++) this.rotation[kk] = 0, this.position[kk] = 0, this.scaleDelta[kk] = 0
+       getStrideSize() {
+         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
+       }
+       create() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         !EE && this._buffer || (EE = EE || this._data, EE && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, EE), this._data = EE) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(EE, this._label), this._data = EE … [truncated]
+       }
+       _rebuild() {
+         if (this._data) this._buffer = null, this.create(this._data);
+         else {
+           if (!this._buffer) return;
+           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
+           OE.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
```

#### 11. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L65-L89` → after: `L58-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L58-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L58-L70) · [Before (L65-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L65-L89)

```diff
-     }
- 
-     function ck(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(kk) ? jk : Math.min(Rk, Math.max(-Rk, kk))
-     }
-   },
-   41929: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => ck,
-       f: () => Tk
-     });
-     var rk = jk(41938),
-       Yk = jk(472),
-       Qk = jk(2567),
-       wk = jk(41935);
- ... (9 more removed lines; see GitHub link above)
+       update(EE) {
+         this.create(EE)
+       }
+       updateDirectly(EE, mE, XE) {
+         let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, EE, uE ? mE : mE * Float32Array.BYTES_PER_ELEMENT, XE ? XE * this.byteStride : void 0), this._data = 0 === mE && void 0 === XE ? EE : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L92-L102` → after: `L73-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L73-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L73-L85) · [Before (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L92-L102)

```diff
-       createAnimationScript(kk) {
-         const {
-           NQ: Rk,
-           loop: jk,
-           fQ: rk
-         } = kk;
-         return {
-           NQ: Math.round(Rk),
-           vQ: this.createLoopMode(null !== jk && void 0 !== jk && jk),
-           fQ: this.createNodeSkeletonAnimationScript(null !== rk && void 0 !== rk ? rk : null)
-         }
+       get KXE() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(EE) {
+         const mE = 0 != EE;
+         this._instanceDivisor = EE, mE !== this._instanced && (this._instanced = mE, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const EE = this.getData();
+         return EE ? Array.isArray(EE) ? EE.length / (this.byteStride / 4) - this.byteOffset / 4 : (EE.byteLength - this.byteOffset) / this.byteStride : 0
```

#### 13. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L104` → after: `L87-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L87-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L87-L99) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L104)

```diff
-       createLoopMode(kk) {
+       constructor(EE, mE, XE, uE, OE, lE, IE, cE, LE, ME) {
+         let eE, AE = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+           PE = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
+           oE = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
+           JE = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
+         if (this._isDisposed = !1, this.engine = EE, "object" === typeof uE && null !== uE ? (eE = uE.updatable ?? !1, OE = uE.postponeInternalCreation, lE = uE.stride, IE = uE.instanced, cE = uE.offset, LE = uE.size, ME = uE.type, AE = uE.normalized ?? !1, PE = uE.useBytes ?? !1 … [truncated]
+           const EE = this.getData();
+           this.type = EE ? CE(EE) : DE.FLOAT
+         } else this.type = ME;
+         const TE = (0, pE.k)(this.type);
+         PE ? (this._size = LE || (lE ? lE / TE : qE(XE)), this.byteStride = lE || this._buffer.byteStride || this._size * TE, this.byteOffset = cE || 0) : (this._size = LE || lE || qE(XE), this.byteStride = lE ? lE * TE : this._buffer.byteStride || this._size * TE, this.byteOffse … [truncated]
+       }
+       static _GetTypeHashIndex(EE) {
```

#### 14. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L106-L111` → after: `L101-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L101-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L101-L118) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L106-L111)

```diff
-           case !1:
-             return rk.l.NoLoop;
-           case !0:
-             return rk.l.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return rk.l.HoldOnLastFrame
+           case DE.BYTE:
+             return 0;
+           case DE.UNSIGNED_BYTE:
+             return 1;
+           case DE.SHORT:
+             return 2;
+           case DE.UNSIGNED_SHORT:
+             return 3;
+           case DE.INT:
+             return 4;
+           case DE.UNSIGNED_INT:
+             return 5;
+           case DE.FLOAT:
+             return 6;
+           case DE.HALF_FLOAT:
+             return 7;
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L115-L122` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L121-L122) · [Before (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L115-L122)

```diff
-       createNodeSkeletonAnimationScript(kk) {
-         if (null === kk) return null;
-         const Rk = {};
-         for (const jk in kk) {
-           const rk = kk[jk];
-           Rk[jk] = this.createNodeAnimationScript(rk)
-         }
-         return Rk
+       _computeHashCode() {
+         this.hashCode = (DE._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 16. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L124-L132` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L124-L125) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L124-L132)

```diff
-       createNodeAnimationScript(kk) {
-         const {
-           timeline: Rk
-         } = kk, jk = Rk.filter((kk => Number.isFinite(kk.timeFraction)));
-         return jk.sort(((kk, Rk) => kk.timeFraction - Rk.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(jk, "rotation", Ek),
-           position: this.createTimelineFromKeyframes(jk, "position", Lk),
-           scale: this.createTimelineFromKeyframes(jk, "scale", Lk, bk)
-         }
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 17. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L134-L156` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L127-L128) · [Before (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L134-L156)

```diff
-       createTimelineFromKeyframes(kk, Rk, jk) {
-         let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk => kk;
-         const Yk = [];
-         for (const yk of kk) {
-           const kk = yk[Rk];
-           if (kk) {
-             const Rk = this.createAnimationFrameWithoutPrecomputes(yk.timeFraction, kk, rk);
-             Ak(Rk) && Yk.push(Rk)
-           }
-         }
-         const Qk = [];
-         for (let yk = 0; yk < Yk.length; yk++) {
-           var wk, Tk, ck;
-           const kk = Yk[yk],
-             Rk = null !== (wk = Yk[yk - 1]) && void 0 !== wk ? wk : kk,
-             rk = null !== (Tk = Yk[yk + 1]) && void 0 !== Tk ? Tk : kk,
- ... (7 more removed lines; see GitHub link above)
+       getKind() {
+         return this._kind
```

#### 18. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L158-L171` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L130-L131) · [Before (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L158-L171)

```diff
-       createAnimationFrameWithoutPrecomputes(kk, Rk, jk) {
-         let rk, Yk, Qk = null;
-         var wk;
-         if ("object" === typeof Rk && "point" in Rk) Qk = null !== (wk = Rk.sQ) && void 0 !== wk ? wk : null, rk = Rk.point, Yk = Rk.point;
-         else if ("object" === typeof Rk && "pre" in Rk) {
-           var Tk;
-           Qk = null !== (Tk = Rk.sQ) && void 0 !== Tk ? Tk : null, rk = Rk.pre, Yk = Rk.post
-         } else rk = Rk, Yk = Rk;
-         return {
-           timeFraction: kk,
-           sQ: this.createLerpMode(Qk),
-           pre: jk(rk),
-           post: jk(Yk)
-         }
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 19. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L173-L174` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L133-L134) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L173-L174)

```diff
-       createLerpMode(kk) {
-         return null === kk ? rk.h.Linear : yk.LERP_MODE_SCHEMA_MAPPING[kk]
+       getData() {
+         return this._buffer.getData()
```

#### 20. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L176-L183` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L136-L138) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L176-L183)

```diff
-     }
-     yk.LERP_MODE_SCHEMA_MAPPING = {
-       linear: rk.h.Linear,
-       "catmull-rom-spline": rk.h.CatmullRomSpline
-     };
-     class Uk {
-       constructor(kk) {
-         this.animationSchema = kk
+       getFloatData(EE, mE) {
+         const XE = this.getData();
+         return XE ? (0, pE.h)(XE, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, EE, mE) : null
```

#### 21. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L185-L195` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L140-L141) · [Before (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L185-L195)

```diff
-       createAnimationScript() {
-         const {
-           animation_length: kk,
-           loop: Rk,
-           bones: jk
-         } = this.animationSchema;
-         return {
-           NQ: Math.round(1e3 * kk),
-           vQ: this.createLoopMode(null !== Rk && void 0 !== Rk && Rk),
-           fQ: this.createNodeSkeletonAnimationScript(null !== jk && void 0 !== jk ? jk : null)
-         }
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 22. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L197-L206` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L143-L144) · [Before (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L197-L206)

```diff
-       createLoopMode(kk) {
-         switch (kk) {
-           case !1:
-             return rk.l.NoLoop;
-           case !0:
-             return rk.l.LoopOnLastFrame;
-           case "hold_on_last_frame":
-             return rk.l.HoldOnLastFrame
-         }
-         throw new Error(`Invalid Blockbench loop mode schema: ${kk}`)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 23. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L208-L215` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L146-L147) · [Before (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L208-L215)

```diff
-       createNodeSkeletonAnimationScript(kk) {
-         if (null === kk) return null;
-         const Rk = {};
-         for (const jk in kk) {
-           const rk = kk[jk];
-           Rk[jk] = this.createNodeAnimationScript(rk)
-         }
-         return Rk
+       getStrideSize() {
+         return this.byteStride / (0, pE.k)(this.type)
```

#### 24. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L217-L227` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L149-L150) · [Before (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L217-L227)

```diff
-       createNodeAnimationScript(kk) {
-         const {
-           rotation: Rk,
-           position: jk,
-           scale: rk
-         } = kk;
-         return {
-           rotation: this.createAnimationTimeline(null !== Rk && void 0 !== Rk ? Rk : null, Ik, Ek, !0),
-           position: this.createAnimationTimeline(null !== jk && void 0 !== jk ? jk : null, lk, Lk, !1),
-           scale: this.createAnimationTimeline(null !== rk && void 0 !== rk ? rk : null, Dk, Lk, !1)
-         }
+       ZXE() {
+         return this.byteOffset / (0, pE.k)(this.type)
```

#### 25. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L229-L265` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L152-L153) · [Before (L229-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L229-L265)

```diff
-       createAnimationTimeline(kk, Rk, jk, rk) {
-         if (null === kk) return [];
-         (Array.isArray(kk) || "number" === typeof kk) && (kk = {
-           "0.0": kk
-         });
-         const Yk = Object.entries(kk).map((kk => {
-           let [jk, rk] = kk;
-           const Yk = Number(jk) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(Yk, rk, Rk)
-         })).filter(Ak);
-         Yk.sort(((kk, Rk) => kk.timeFraction - Rk.timeFraction)), rk && function(kk) {
-           for (let Rk = 1; Rk < kk.length; Rk++) {
-             const jk = kk[Rk - 1].post,
-               rk = kk[Rk],
-               Yk = Sk(rk.pre),
-               Qk = Sk(rk.post),
- ... (21 more removed lines; see GitHub link above)
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, pE.k)(this.type) : this._size
```

#### 26. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L267-L281` → after: `L155-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L155-L159) · [Before (L267-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L267-L281)

```diff
-       createAnimationFrameWithoutPrecomputes(kk, Rk, jk) {
-         let rk, Yk, Qk = null;
-         if ("object" === typeof Rk && "post" in Rk) {
-           var wk;
-           Qk = null !== (wk = Rk.lerp_mode) && void 0 !== wk ? wk : null, Yk = jk(Rk.post), rk = void 0 !== Rk.pre ? jk(Rk.pre) : Yk
-         } else {
-           const kk = jk(Rk);
-           Yk = kk, rk = kk
-         }
-         return {
-           timeFraction: kk,
-           sQ: this.createLerpMode(Qk),
-           pre: rk,
-           post: Yk
-         }
+       getIsInstanced() {
+         return this._instanced
+       }
+       getInstanceDivisor() {
+         return this._instanceDivisor
```

#### 27. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L283-L284` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L161-L162) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L283-L284)

```diff
-       createLerpMode(kk) {
-         return null === kk ? rk.h.Linear : Uk.LERP_MODE_SCHEMA_MAPPING[kk]
+       create(EE) {
+         this._buffer.create(EE), this._alignBuffer()
```

#### 28. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L289` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L183-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L183-L204) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L289)

```diff
-       return Number.isFinite(kk.timeFraction) && Ck(kk.pre) && Ck(kk.post)
+       switch (EE) {
+         case DE.UVKind:
+         case DE.UV2Kind:
+         case DE.UV3Kind:
+         case DE.UV4Kind:
+         case DE.UV5Kind:
+         case DE.UV6Kind:
+           return 2;
+         case DE.NormalKind:
+         case DE.PositionKind:
+           return 3;
+         case DE.ColorKind:
+         case DE.ColorInstanceKind:
+         case DE.MatricesIndicesKind:
+         case DE.MatricesIndicesExtraKind:
+         case DE.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L293-L305` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L208) · [Before (L293-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L293-L305)

```diff
-       return Number.isFinite(kk[0]) && Number.isFinite(kk[1]) && Number.isFinite(kk[2])
-     }
- 
-     function Ek(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
-       const ck = Qk - Rk,
-         yk = Qk - rk,
-         Uk = Tk - rk,
-         Ak = [null, null, null];
-       for (let Ck = 0; Ck < Ak.length; Ck++) Ak[Ck] = Gk(kk[Ck], jk[Ck], Yk[Ck], wk[Ck], ck, Uk);
-       return {
-         uQ: yk,
-         mQ: Ak
-       }
+       return EE instanceof Int8Array ? DE.BYTE : EE instanceof Uint8Array ? DE.UNSIGNED_BYTE : EE instanceof Int16Array ? DE.SHORT : EE instanceof Uint16Array ? DE.UNSIGNED_SHORT : EE instanceof Int32Array ? DE.INT : EE instanceof Uint32Array ? DE.UNSIGNED_INT : DE.FLOAT
```

#### 30. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L308-L312` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L224-L251) · [Before (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L308-L312)

```diff
-     function Gk(kk, Rk, jk, rk, Qk, wk) {
-       return {
-         gQ: Yk.e.computeShortestRotation(kk, jk) / Qk,
-         eQ: Yk.e.computeShortestRotation(Rk, rk) / wk,
-         delta: Yk.e.computeShortestRotation(Rk, jk)
+     function pE(EE, mE, XE, uE) {
+       switch (mE) {
+         case 5120: {
+           let mE = EE.getInt8(XE);
+           return uE && (mE = Math.max(mE / 127, -1)), mE
+         }
+         case 5121: {
+           let mE = EE.getUint8(XE);
+           return uE && (mE /= 255), mE
+         }
+         case 5122: {
+           let mE = EE.getInt16(XE, !0);
+           return uE && (mE = Math.max(mE / 32767, -1)), mE
+         }
+         case 5123: {
+           let mE = EE.getUint16(XE, !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L316-L328` → after: `L255-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L255-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L255-L282) · [Before (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L316-L328)

```diff
-     function Lk(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
-       const ck = Qk - Rk,
-         yk = Qk - rk,
-         Uk = Tk - rk,
-         Ak = [null, null, null];
-       for (let Ck = 0; Ck < Ak.length; Ck++) Ak[Ck] = {
-         gQ: (Yk[Ck] - kk[Ck]) / ck,
-         eQ: (wk[Ck] - jk[Ck]) / Uk,
-         delta: Yk[Ck] - jk[Ck]
-       };
-       return {
-         uQ: yk,
-         mQ: Ak
+     function lE(EE, mE, XE, uE, pE) {
+       switch (mE) {
+         case 5120:
+           uE && (pE = Math.round(127 * pE)), EE.setInt8(XE, pE);
+           break;
+         case 5121:
+           uE && (pE = Math.round(255 * pE)), EE.setUint8(XE, pE);
+           break;
+         case 5122:
+           uE && (pE = Math.round(32767 * pE)), EE.setInt16(XE, pE, !0);
+           break;
+         case 5123:
+           uE && (pE = Math.round(65535 * pE)), EE.setUint16(XE, pE, !0);
+           break;
+         case 5131:
+           EE.setUint16(XE, (0, OE.f)(pE), !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L333-L337` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L287-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L287-L301) · [Before (L333-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L333-L337)

```diff
-       return bk("number" === typeof kk ? [kk, kk, kk] : kk)
-     }
- 
-     function bk(kk) {
-       return [Bk(kk[0]), Bk(kk[1]), Bk(kk[2])]
+       switch (EE) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${EE}'`)
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L340-L341` → after: `L304-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L304-L325) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L340-L341)

```diff
-     function Bk(kk) {
-       return Number.isFinite(kk) ? Math.min(wk.i, Math.max(-wk.i, kk)) : kk
+     function DE(EE, mE, XE, uE, OE, DE, qE, CE) {
+       const IE = new Array(uE),
+         cE = new Array(uE);
+       if (EE instanceof Array) {
+         let OE = mE / 4;
+         const pE = XE / 4;
+         for (let mE = 0; mE < DE; mE += uE) {
+           for (let mE = 0; mE < uE; mE++) IE[mE] = cE[mE] = EE[OE + mE];
+           CE(cE, mE);
+           for (let mE = 0; mE < uE; mE++) IE[mE] !== cE[mE] && (EE[OE + mE] = cE[mE]);
+           OE += pE
+         }
+       } else {
+         const LE = ArrayBuffer.isView(EE) ? new DataView(EE.buffer, EE.byteOffset, EE.byteLength) : new DataView(EE),
+           ME = UE(OE);
+         for (let EE = 0; EE < DE; EE += uE) {
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L344-L346` → after: `L328-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L328-L348) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L344-L346)

```diff
-     function Ik(kk) {
-       const [Rk, jk, rk] = kk, wk = -(0, Qk.j)(Rk), Tk = -(0, Qk.j)(jk), ck = (0, Qk.j)(rk), yk = Yk.e.quaternionFromEulerZYX(wk, Tk, ck);
-       return Yk.e.eulerYXZFromQuaternion(yk)
+     function qE(EE, mE, XE, OE, pE, lE, qE, CE) {
+       const IE = mE * UE(XE),
+         cE = qE * mE;
+       if (5126 !== XE || pE !== IE) {
+         const uE = new Float32Array(cE);
+         return DE(EE, OE, pE, mE, XE, cE, lE, ((EE, XE) => {
+           for (let OE = 0; OE < mE; OE++) uE[XE + OE] = EE[OE]
+         })), uE
+       }
+       if (!(EE instanceof Array || EE instanceof Float32Array) || 0 !== OE || EE.length !== cE) {
+         if (EE instanceof Array) {
+           const mE = OE / 4;
+           return EE.slice(mE, mE + cE)
+         }
+         if (ArrayBuffer.isView(EE)) {
+           const mE = EE.byteOffset + OE;
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L354-L355` → after: `L351-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L351-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L351-L402) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L354-L355)

```diff
-     function lk(kk) {
-       return [-kk[0] * dk, kk[1] * dk, kk[2] * dk]
+     function CE(EE, mE, XE, OE, pE, lE, qE) {
+       const CE = UE(XE),
+         IE = function(EE) {
+           switch (EE) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (36 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L358-L360` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L405-L423) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L358-L360)

```diff
-     function Sk(kk) {
-       const [Rk, jk, rk] = kk;
-       return [Rk >= 0 ? Math.PI - Rk : -Math.PI - Rk, qk(jk + Math.PI), qk(rk + Math.PI)]
+     function IE(EE, mE, XE, OE, pE, lE, qE, CE) {
+       const IE = mE * UE(XE),
+         cE = qE * mE;
+       if (CE.length !== cE) throw new Error("Output length is not valid");
+       if (5126 === XE && pE === IE)
+         if (EE instanceof Array) {
+           const mE = OE / 4;
+           CE.set(EE, mE)
+         } else if (ArrayBuffer.isView(EE)) {
+         const mE = EE.byteOffset + OE;
+         if (0 !== (3 & mE)) return uE.d.Warn("Float array must be aligned to 4-bytes border"), void CE.set(new Float32Array(EE.buffer.slice(mE, mE + cE * Float32Array.BYTES_PER_ELEMENT)));
+         const XE = new Float32Array(EE.buffer, mE, cE);
+         CE.set(XE)
+       } else {
+         const mE = new Float32Array(EE, OE, cE);
+         CE.set(mE)
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L364` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L427-L430) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L364)

```diff
-       return Yk.e.mod(kk + Math.PI, 2 * Math.PI) - Math.PI
+       const mE = EE.buffer;
+       if (mE instanceof ArrayBuffer) return EE;
+       const XE = new ArrayBuffer(EE.byteLength);
+       return new Uint8Array(XE).set(new Uint8Array(mE, EE.byteOffset, EE.byteLength)), XE
```

#### 38. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L366-L368` → after: `L432-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L432-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L432-L443) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L366-L368)

```diff
- 
-     function nk(kk, Rk) {
-       return Math.abs(Yk.e.computeShortestRotation(kk[0], Rk[0])) + Math.abs(Yk.e.computeShortestRotation(kk[1], Rk[1])) + Math.abs(Yk.e.computeShortestRotation(kk[2], Rk[2]))
+   },
+   42983: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => uE
+     });
+     class uE {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = uE._Counter++
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L370` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L445) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L370)

```diff
-     const Kk = new yk
+     uE._Counter = 0
```

#### 40. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L372` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L447) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L372)

```diff
-   41938: (kk, Rk, jk) => {
+   43280: (EE, mE, XE) => {
```

#### 41. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L374-L377` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L449) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L374-L377)

```diff
-       c: () => wk,
-       e: () => Qk,
-       h: () => rk,
-       l: () => Yk
+       c: () => eE
```

#### 42. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L379-L390` → after: `L451-L31852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L451-L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/328.js#L451-L31852) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/328.js#L379-L390)

```diff
-     let rk = function(kk) {
-         return kk[kk.Linear = 0] = "Linear", kk[kk.CatmullRomSpline = 1] = "CatmullRomSpline", kk
-       }({}),
-       Yk = function(kk) {
-         return kk[kk.NoLoop = 0] = "NoLoop", kk[kk.LoopOnLastFrame = 1] = "LoopOnLastFrame", kk[kk.HoldOnLastFrame = 2] = "HoldOnLastFrame", kk
-       }({}),
-       Qk = function(kk) {
-         return kk[kk.Movement = 0] = "Movement", kk[kk.Action = 1] = "Action", kk[kk.Emote = 2] = "Emote", kk[kk.Custom = 3] = "Custom", kk
-       }({}),
-       wk = function(kk) {
-         return kk[kk.Start = 0] = "Start", kk[kk.Stop = 1] = "Stop", kk
-       }({})
+     var uE = XE(43073),
+       OE = XE(43078),
+       pE = XE(43187),
+       lE = XE(42877),
+       UE = XE(43025),
+       DE = XE(43286),
+       qE = XE(42898),
+       CE = XE(42929),
+       IE = XE(43288),
+       cE = XE(43252),
+       LE = XE(43009),
+       ME = XE(43094);
+     let eE = (() => {
+       var EE;
+       let mE, XE, eE, AE, PE, oE, JE, TE, yE, bE, HE, hE, jE, zE, QE, SE, iE, sE, RE = DE.e,
+         BE = [],
+ ... (31386 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L4-L6)

```diff
-   41961: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       settleGuestBackupConflict: () => Ek
+   43460: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => NX
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L8-L37` → after: `L8-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L8-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L8-L224) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L8-L37)

```diff
-     var rk = jk(1220),
-       Yk = jk(2550),
-       Qk = jk(1671),
-       wk = jk(2495),
-       Tk = jk(21),
-       ck = jk(2986),
-       yk = jk(1543),
-       Uk = jk(1150),
-       Ak = jk(1463),
-       Ck = jk(3002);
-     async function Ek() {
-       try {
-         await wk.d;
-         const Rk = await Ak.userContextManager.getCurrentUserContext(),
-           jk = Uk.e.heldConflict();
-         if (null === jk) return;
- ... (14 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE);
+     const lE = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       UE = 3e3;
+ 
+     function DE(EE) {
+       return EE.down && EE.inPlay && !EE.bound
+     }
+ 
+     function qE(EE, mE) {
+       let XE = 0,
+         uE = EE.length;
+       for (; XE < uE;) {
+         const OE = XE + uE >> 1;
+         EE[OE].atMs <= mE ? XE = OE + 1 : uE = OE
+ ... (201 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L39` → after: `L226-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L226-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L226-L253) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L39)

```diff
-             return "hasProgress" === Rk.reason && (null === (jk = Uk.e.heldConflict()) || void 0 === jk ? void 0 : jk.pageAccountId) !== kk.pageAccountId ? void Lk("held", kk) : (await Uk.e.settle(), void Lk("hasProgress" === Rk.reason ? "DA" : Rk.reason, kk))
+             if (!DE(uE)) continue;
+             let EE = mE.at(-1);
+             (void 0 === EE || uE.atMs - EE.endMs > UE) && (EE = {
+               startMs: uE.atMs,
+               endMs: uE.atMs,
+               counts: new Map
+             }, mE.push(EE)), EE.endMs = uE.atMs, EE.counts.set(uE.code, (null !== (XE = EE.counts.get(uE.code)) && void 0 !== XE ? XE : 0) + 1)
+           }
+           return mE.map((EE => {
+             let {
+               startMs: mE,
+               endMs: XE,
+               counts: uE
+             } = EE;
+             return {
+               startMs: mE,
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L41` → after: `L255-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L255-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L255-L931) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L41)

```diff
-           if (!Gk(await Ak.userContextManager.getCurrentUserContext(), kk)) return void Lk("held", kk);
+         },
+         xE = null === jE || 0 === HE ? null : {
+           px: jE,
+           positionMs: Math.max(0, Math.min(HE, jE)) / HE * SE
+         },
+         NE = null === xE || null === iE ? null : function(EE, mE) {
+           const XE = Math.max(0, Math.min(EE.fps.length - 1, Math.floor(mE / EE.bucketMs))),
+             uE = EE.fps[XE];
+           return null === uE ? null : Math.round(uE)
+         }(iE, xE.positionMs),
+         FE = null !== xE && qE.some((EE => xE.px >= gE(EE.startMs) && xE.px < gE(EE.endMs))),
+         wE = null === xE ? void 0 : pE.find((EE => {
+           var mE;
+           return xE.px >= gE(EE.atMs) - PE && xE.px <= gE(null !== (mE = EE.endMs) && void 0 !== mE ? mE : EE.atMs) + PE
+         })),
+         GE = null === xE ? void 0 : fE.find((EE => xE.px >= gE(EE.startMs) - PE && xE.px <= gE(EE.endMs) + PE));
+ ... (661 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L43` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L933) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L43)

```diff
-             backup: rk
+             timeline: mE
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L45` → after: `L935-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L935-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L935-L1298) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L45)

```diff
-           Lk("yielded", kk);
+           return [...mm(EE.domEvents, EE.domClock), ...EE.telemetry.events.filter((EE => {
+             let {
+               event: mE
+             } = EE;
+             return "contextLost" === mE
+           })).map((EE => {
+             let {
+               atMs: mE
+             } = EE;
+             return {
+               kind: "graphicsCrash",
+               atMs: mE
+             }
+           })), ...EE.hidden.map((EE => ({
+             kind: "hidden",
+             atMs: EE.startMs,
+ ... (348 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L47-L56` → after: `L1300-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L1300-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L1300-L1523) · [Before (L47-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L47-L56)

```diff
-             gameAccountReleased: Yk
-           } = Rk, Qk = await (0, Ck.j)(rk, {
-             leftKeepsGameAccount: !Yk,
-             gameAccountReleased: Yk
-           });
-           if (Qk !== rk.accountId) return void console.error(`The app's guest backup gave the device ${rk.accountId}, but it signed in as ${Qk}`);
-           (0, ck.d)(await Ak.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(jk, rk)
-       } catch (kk) {
-         console.error("Failed to settle the app's guest backup's conflict:", kk)
+             width: mE,
+             height: XE
+           } = EE;
+           pE({
+             width: mE,
+             height: XE
+           })
+         })), this.replayer.on("fullsnapshot-rebuilded", (() => {
+           this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
+         }))
+       }
+       sync(EE, mE) {
+         const XE = this.domOffsetAt(EE);
+         mE ? this.replayer.play(XE) : this.replayer.pause(XE), this.lastDomCheckMs = performance.now()
+       }
+       update(EE, mE, XE) {
+ ... (208 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L62-L63` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L1906-L1908) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L62-L63)

```diff
-         whamm: jk,
-         type: Qk
+         label: mE,
+         held: XE,
+         wide: uE = !1
```
