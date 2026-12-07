# Changed — Bundle Modifications Report (Part 019 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `19 / 84` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (91 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L47-L49` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L138-L139) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L47-L49)

```diff
-       create() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         !FF && this._buffer || (FF = FF || this._data, FF && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, FF), this._data = FF) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(FF, this._label), this._data = FF … [truncated]
+       show(bb) {
+         this.clearTimers(), this.showNow(bb)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L51-L57` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L141-L142) · [Before (L51-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L51-L57)

```diff
-       _rebuild() {
-         if (this._data) this._buffer = null, this.create(this._data);
-         else {
-           if (!this._buffer) return;
-           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
-           sF.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
-         }
+       clear() {
+         this.clearTimers(), this.set(null)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L59-L60` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L144-L150) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L59-L60)

```diff
-       update(FF) {
-         this.create(FF)
+       showNow(bb) {
+         this.set({
+           tip: bb,
+           id: ++this.count
+         }), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.set(null)
+         }), 6e3)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L62-L64` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L152-L153) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L62-L64)

```diff
-       updateDirectly(FF, cF, IF) {
-         let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, FF, KF ? cF : cF * Float32Array.BYTES_PER_ELEMENT, IF ? IF * this.byteStride : void 0), this._data = 0 === cF && void 0 === IF ? FF : null)
+       getShown() {
+         return this.shown
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L66-L67` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L155-L156) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L66-L67)

```diff
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       set(bb) {
+         bb !== this.shown && (this.shown = bb, Gb.i.YF(eb, bb))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L69-L70` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L158-L159) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L69-L70)

```diff
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       clearTimers() {
+         this.FQ && (clearTimeout(this.FQ), this.FQ = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L74-L75` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L163-L165) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L74-L75)

```diff
-       get Ix() {
-         return this._isDisposed
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.at = bb, this.minSpanMs = Lb, this.element = null, this.animation = null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L77-L78` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L167-L168) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L77-L78)

```diff
-       get instanceDivisor() {
-         return this._instanceDivisor
+       bind(bb, Lb, Qb) {
+         this.element = bb, this.run(Lb, Qb)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L80-L82` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L170-L180) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L80-L82)

```diff
-       set instanceDivisor(FF) {
-         const cF = 0 != FF;
-         this._instanceDivisor = FF, cF !== this._instanced && (this._instanced = cF, this._computeHashCode())
+       run(bb) {
+         var Lb;
+         let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
+         if (null === (Lb = this.animation) || void 0 === Lb || Lb.cancel(), this.animation = null, !this.element || null === bb) return;
+         const Yb = Math.max(1, Qb, this.minSpanMs),
+           Vb = Yb - Qb,
+           Hb = bb => Math.max(0, Math.min(1, bb / Yb));
+         this.animation = this.element.animate([this.at(Hb(Math.max(0, bb) + Vb)), this.at(Hb(Vb))], {
+           duration: Math.max(1, bb),
+           fill: "forwards"
+         })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L84-L86` → after: `L182-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L182-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L182-L210) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L84-L86)

```diff
-       get _maxVerticesCount() {
-         const FF = this.getData();
-         return FF ? Array.isArray(FF) ? FF.length / (this.byteStride / 4) - this.byteOffset / 4 : (FF.byteLength - this.byteOffset) / this.byteStride : 0
+     }
+ 
+     function Mb() {
+       return new pb((bb => ({
+         opacity: .5 + .5 * bb
+       })), 5e3)
+     }
+     class ob {
+       constructor() {
+         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+       }
+       press(bb, Lb, Qb) {
+         var Yb, Vb;
+         this.forgetOldRoundTrips(bb);
+         const Hb = bb - this.lastPressAt;
+         if (this.lastPressAt = bb, Hb < this.quietMs() || this.awaitingTimedOut(bb) || "idle" !== this.state || Qb || bb < this.cooldownUntil || null === Lb) return 0;
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L88-L98` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L212-L214) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L88-L98)

```diff
-       constructor(FF, cF, IF, KF, sF, uF, GF, kF, QF, YF) {
-         let zF, BF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           JF = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
-           SF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
-           VF = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
-         if (this._isDisposed = !1, this.engine = FF, "object" === typeof KF && null !== KF ? (zF = KF.updatable ?? !1, sF = KF.postponeInternalCreation, uF = KF.stride, GF = KF.instanced, kF = KF.offset, QF = KF.size, YF = KF.type, BF = KF.normalized ?? !1, JF = KF.useBytes ?? !1 … [truncated]
-           const FF = this.getData();
-           this.type = FF ? rF(FF) : bF.FLOAT
-         } else this.type = YF;
-         const tF = (0, AF.n)(this.type);
-         JF ? (this._size = QF || (uF ? uF / tF : oF(IF)), this.byteStride = uF || this._buffer.byteStride || this._size * tF, this.byteOffset = kF || 0) : (this._size = QF || uF || oF(IF), this.byteStride = uF ? uF * tF : this._buffer.byteStride || this._size * tF, this.byteOffse … [truncated]
+       expired(bb) {
+         var Lb;
+         return !("predicted" !== this.state || bb - this.predictedAt < 1200 + (null !== (Lb = this.averageRoundTrip) && void 0 !== Lb ? Lb : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(bb, bb - this.predictedAt), !0)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L100-L120` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L216-L217) · [Before (L100-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L100-L120)

```diff
-       static _GetTypeHashIndex(FF) {
-         switch (FF) {
-           case bF.BYTE:
-             return 0;
-           case bF.UNSIGNED_BYTE:
-             return 1;
-           case bF.SHORT:
-             return 2;
-           case bF.UNSIGNED_SHORT:
-             return 3;
-           case bF.INT:
-             return 4;
-           case bF.UNSIGNED_INT:
-             return 5;
-           case bF.FLOAT:
-             return 6;
- ... (5 more removed lines; see GitHub link above)
+       stop() {
+         this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L122-L123` → after: `L219-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L219-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L219-L240) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L122-L123)

```diff
-       _computeHashCode() {
-         this.hashCode = (bF._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
+       quietMs() {
+         var bb;
+         const Lb = this.recentRoundTrips.reduce(((bb, Lb) => {
+           let {
+             ms: Qb
+           } = Lb;
+           return Math.max(bb, Qb)
+         }), null !== (bb = this.averageRoundTrip) && void 0 !== bb ? bb : 0);
+         return Math.max(300, Lb > 0 ? 1.5 * Lb + 300 : 1e3)
+       }
+       awaitingTimedOut(bb) {
+         return null !== this.timedOutPressAt && bb - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
+       }
+       forgetOldRoundTrips(bb) {
+         for (; this.recentRoundTrips.length > 0 && bb - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L125-L126` → after: `L242-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L242-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L242-L296) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L125-L126)

```diff
-       _rebuild() {
-         this._buffer?._rebuild()
+     }
+     const jb = "secretSantaHudChanged",
+       Ib = "SecretSantaHudShown",
+       Eb = "SecretSantaMatchOrFinish",
+       Ob = "SecretSantaNaughtyLock",
+       Bb = ["Wrapping", "Naughty", "Cancelled"],
+       hb = {
+         shown: !1,
+         market: null,
+         hint: null,
+         status: null,
+         endsAt: 0,
+         naughtyEndsAt: 0,
+         treeLitAt: 0,
+         nextHintAt: 0,
+         pulse: 0,
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L128-L129` → after: `L298-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L298-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L298-L302) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L128-L129)

```diff
-       getKind() {
-         return this._kind
+       receiveBells(bb) {
+         bb !== this.view.bells && this.YF({
+           ...this.view,
+           bells: bb
+         })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L131-L132` → after: `L304-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L304-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L304-L383) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L131-L132)

```diff
-       isUpdatable() {
-         return this._buffer.isUpdatable()
+       receiveHint(bb) {
+         const Lb = this.view.hint,
+           Qb = Cb(this.view.nextHintAt, performance.now() + bb.santaHintNextInMs, 1e3),
+           Yb = Qb > this.view.nextHintAt,
+           Vb = !Lb || Lb.santaHintContract !== bb.santaHintContract || Lb.santaHintDistrict !== bb.santaHintDistrict || Lb.santaHintCircleX !== bb.santaHintCircleX || Lb.santaHintCircleZ !== bb.santaHintCircleZ,
+           Hb = "hunting" === bb.santaHintState && (Yb || Vb) ? this.view.pulse + 1 : this.view.pulse;
+         Hb !== this.view.pulse && (this.targetFreshAt = performance.now()), this.YF({
+           ...this.view,
+           hint: bb,
+           nextHintAt: Qb,
+           pulse: Hb
+         }), this.restartCountdown()
+       }
+       receiveStatus(bb) {
+         var Lb, Qb;
+         const Yb = performance.now(),
+ ... (64 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L134-L135` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L385-L387) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L134-L135)

```diff
-       getData() {
-         return this._buffer.getData()
+       dispose() {
+         var bb;
+         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Eb), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L137-L139` → after: `L389-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L389-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L389-L434) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L137-L139)

```diff
-       getFloatData(FF, cF) {
-         const IF = this.getData();
-         return IF ? (0, AF.l)(IF, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, FF, cF) : null
+       YF(bb) {
+         this.view = bb, document.body.classList.toggle(Ib, bb.shown), document.body.classList.toggle(Ob, bb.shown && 0 !== bb.naughtyEndsAt), bb.shown && (this.clearFinishEnd(), document.body.classList.add(Eb)), Gb.i.YF(jb, bb, !0)
+       }
+       scheduleEnd(bb) {
+         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
+           this.endTimer = null, this.wrap.stop(), this.YF({
+             ...this.view,
+             shown: !1,
+             endsAt: 0,
+             naughtyEndsAt: 0,
+             treeLitAt: 0,
+             bells: 0,
+             rush: !1
+           }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
+             this.finishEndTimer = null, document.body.classList.remove(Eb)
+           }), 13e3)
+ ... (30 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L141-L142` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L436-L437) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L141-L142)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+       startWrapRing(bb) {
+         this.runRing("Wrapping", bb), this.onWrapStart()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L144-L145` → after: `L439-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L439-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L439-L458) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L144-L145)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       endWrapRing(bb) {
+         const Lb = this.ring;
+         if (null === Lb || void 0 === Lb || !Lb.classList.contains("Wrapping")) return;
+         var Qb, Yb;
+         bb ? null === (Qb = this.ringAnimation) || void 0 === Qb || Qb.finish() : null === (Yb = this.ringAnimation) || void 0 === Yb || Yb.pause();
+         Lb.classList.toggle("Cancelled", !bb);
+         const Vb = Lb.animate([{
+           opacity: 1,
+           scale: 1
+         }, {
+           opacity: 0,
+           scale: bb ? 1.6 : .8
+         }], {
+           duration: bb ? 350 : 300,
+           easing: bb ? "ease-out" : "ease-in",
+           fill: "forwards"
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L147-L148` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L460-L462) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L147-L148)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, AF.n)(this.type)
+       stopRing() {
+         var bb, Lb, Qb;
+         null === (bb = this.ringAnimation) || void 0 === bb || bb.cancel(), null === (Lb = this.ringEndAnimation) || void 0 === Lb || Lb.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Qb = this.ring) || void 0 === Qb || Qb.classList.remove(...Bb)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L150-L151` → after: `L464-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L464-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L464-L583) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L150-L151)

```diff
-       kAF() {
-         return this.byteOffset / (0, AF.n)(this.type)
+     }
+ 
+     function Cb(bb, Lb) {
+       return 0 === bb || Lb - bb > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Lb : Math.min(bb, Lb)
+     }
+     var qb = Qb(1569);
+     const ub = "secretSantaControlsShown",
+       cb = (0, Vb.memo)((function(bb) {
+         let {
+           controller: Lb
+         } = bb;
+         const {
+           isTouchScreen: Qb
+         } = (0, fb.m)(["isTouchScreen"]), Yb = (0, mb.v)(), {
+           t: Hb
+         } = (0, Fb.F)(), Sb = (0, Xb.h)(jb, Lb.getView()).shown, Gb = (0, wb.n)(), [Tb] = (0, Vb.useState)((() => {
+ ... (104 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L153-L154` → after: `L585-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L585-L588) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L153-L154)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, AF.n)(this.type) : this._size
+       frame(bb, Lb, Qb) {
+         this.refreshShown();
+         const Yb = this.shown && Lb && !Qb ? this.wX(bb, Lb) : null;
+         this.setPicked(Yb), null !== Yb && this.drawRing(Yb)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L156-L157` → after: `L590-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L590-L592) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L156-L157)

```diff
-       getIsInstanced() {
-         return this._instanced
+       press() {
+         const bb = performance.now();
+         null === this.picked || bb - this.lastSentAt < 300 || (this.lastSentAt = bb, this.give(this.picked))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L159-L160` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L594-L595) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L159-L160)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+       dispose() {
+         this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L162-L163` → after: `L597-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L597-L603) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L162-L163)

```diff
-       create(FF) {
-         this._buffer.create(FF), this._alignBuffer()
+       refreshShown() {
+         const bb = performance.now();
+         if (bb - this.shownCheckedAt >= 250) {
+           this.shownCheckedAt = bb;
+           const Lb = this.key;
+           this.setShown(null !== Lb && null !== Lb.offsetParent && "visible" === getComputedStyle(Lb).visibility)
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L165-L166` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L605-L606) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L165-L166)

```diff
-       update(FF) {
-         this._buffer.update(FF), this._alignBuffer()
+       setShown(bb) {
+         bb !== this.shown && (this.shown = bb, document.body.classList.toggle("SecretSantaGiveKeyOn", bb))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L168-L170` → after: `L608-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L608-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L608-L634) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L168-L170)

```diff
-       updateDirectly(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(FF, cF, void 0, IF), this._alignBuffer()
+       wX(bb, Lb) {
+         const {
+           api: Qb,
+           drawn: Yb,
+           eye: Vb
+         } = this;
+         return Vb[0] = Lb[0], Vb[1] = Lb[1] + LL, Vb[2] = Lb[2], this.candidates.length = 0, Qb.forEachEntity((Hb => {
+             if (Qb.isLocalPlayer(Hb) || !Qb.isEntityInteractable(Hb) || !Qb.isEntityDrawn(Hb) || !Qb.readDrawnPosition(Hb, Yb)) return;
+             const Sb = Math.hypot(Yb[0] - Lb[0], Yb[1] - Lb[1], Yb[2] - Lb[2]);
+             if (Sb > 5 || db(Vb, bb.cameraDirection, Yb) > 90) return;
+             const rb = this.feet[this.candidates.length] ??= [0, 0, 0];
+             rb[0] = Yb[0], rb[1] = Yb[1], rb[2] = Yb[2], this.candidates.push({
+               id: Hb,
+               feet: rb,
+               distance: Sb
+             })
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L172-L173` → after: `L636-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L636-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L636-L644) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L172-L173)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       canSee(bb, Lb) {
+         const {
+           api: Qb
+         } = this, Yb = Lb[0] - bb[0], Vb = Lb[1] + 1.2 - bb[1], Hb = Lb[2] - bb[2], Sb = Math.ceil(Math.hypot(Yb, Vb, Hb) / .25);
+         for (let rb = 1; rb < Sb; rb++) {
+           const Lb = rb / Sb;
+           if (Qb.isSolidToPlayerBlockId(Qb.getBlockId(Math.floor(bb[0] + Yb * Lb), Math.floor(bb[1] + Vb * Lb), Math.floor(bb[2] + Hb * Lb)))) return !1
+         }
+         return !0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L175-L177` → after: `L646-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L646-L649) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L175-L177)

```diff
-       forEach(FF, cF) {
-         (0, AF.g)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, FF, this.normalized, ((FF, IF) => {
-           for (let KF = 0; KF < this._size; KF++) cF(FF[KF], IF + KF)
+       setPicked(bb) {
+         var Lb, Qb;
+         bb !== this.picked && (this.picked = bb, null === (Lb = this.key) || void 0 === Lb || null === (Qb = Lb.firstElementChild) || void 0 === Qb || Qb.classList.toggle("Lit", null !== bb), null === bb && 0 !== this.ring && this.api.setGameMesh(this.ring, {
+           visible: !1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L180` → after: `L652-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L652-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L652-L681) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L180)

```diff
-       _alignBuffer() {}
+       drawRing(bb) {
+         const {
+           anchor: Lb
+         } = this;
+         if (!this.api.readDrawnPosition(bb, Lb)) return;
+         Lb[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
+           const bb = [],
+             Lb = [];
+           for (let Qb = 0; Qb < 40; Qb++) {
+             const Yb = Qb / 40 * Math.PI * 2,
+               [Vb, Hb] = [Math.cos(Yb), Math.sin(Yb)];
+             bb.push(.48 * Vb, 0, .48 * Hb, .66 * Vb, 0, .66 * Hb);
+             const [Sb, rb] = [2 * Qb, 2 * Qb + 1], [fb, mb] = [(Qb + 1) % 40 * 2, (Qb + 1) % 40 * 2 + 1];
+             Lb.push(Sb, rb, mb, Sb, mb, fb, Sb, mb, rb, Sb, fb, mb)
+           }
+           return {
+ ... (14 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L184-L205` → after: `L720-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L720-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L720-L739) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L184-L205)

```diff
-       switch (FF) {
-         case bF.UVKind:
-         case bF.UV2Kind:
-         case bF.UV3Kind:
-         case bF.UV4Kind:
-         case bF.UV5Kind:
-         case bF.UV6Kind:
-           return 2;
-         case bF.NormalKind:
-         case bF.PositionKind:
-           return 3;
-         case bF.ColorKind:
-         case bF.ColorInstanceKind:
-         case bF.MatricesIndicesKind:
-         case bF.MatricesIndicesExtraKind:
-         case bF.MatricesWeightsKind:
- ... (6 more removed lines; see GitHub link above)
+       let {
+         endsAt: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)(), Yb = (0, SL.h)(Lb);
+       return Yb <= 0 ? null : (0, qb.jsxs)("div", {
+         className: "SecretSantaNaughty SmallTextBold",
+         children: [(0, qb.jsxs)("span", {
+           className: "SecretSantaNaughtyTitle",
+           children: [(0, qb.jsx)(Wb.b, {
+             name: "ban",
+             "aria-hidden": "true"
+           }), " ", Qb("secretSantaHud:naughty")]
+         }), (0, qb.jsx)("span", {
+           children: Qb("secretSantaHud:naughtyWait", {
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L209` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L757) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L209)

```diff
-       return FF instanceof Int8Array ? bF.BYTE : FF instanceof Uint8Array ? bF.UNSIGNED_BYTE : FF instanceof Int16Array ? bF.SHORT : FF instanceof Uint16Array ? bF.UNSIGNED_SHORT : FF instanceof Int32Array ? bF.INT : FF instanceof Uint32Array ? bF.UNSIGNED_INT : bF.FLOAT
+       return bb && wL[bb] || "snowflake"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L213` → after: `L787-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L787-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L787-L799) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L213)

```diff
-       return (0, AF.n)(FF)
+       let {
+         scarf: Lb,
+         className: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)();
+       return (0, qb.jsxs)("span", {
+         className: rb()("SecretSantaScarf", `Scarf-${Lb}`, Qb),
+         children: [(0, qb.jsx)("span", {
+           className: "SecretSantaScarfSwatch"
+         }), Yb(`secretSantaHud:scarfName_${Lb}`)]
+       })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L216-L219` → after: `L808-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L808-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L808-L824) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L216-L219)

```diff
-     function kF(FF, cF, IF, KF, sF, uF, iF, bF) {
-       (0, AF.g)(FF, cF, IF, KF, sF, uF, iF, ((FF, cF) => {
-         for (let IF = 0; IF < KF; IF++) bF(FF[IF], cF + IF)
-       }))
+     function zL(bb) {
+       let {
+         hat: Lb,
+         className: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)();
+       return (0, qb.jsxs)("span", {
+         className: rb()("SecretSantaHat", `Hat-${Lb}`, Qb),
+         children: [(0, qb.jsx)("img", {
+           className: "SecretSantaHatIcon",
+           src: xL[Lb],
+           alt: "",
+           draggable: !1
+         }), Yb(`secretSantaHud:hatName_${Lb}`)]
+ ... (1 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L222-L223` → after: `L827-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L827-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L827-L844) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L222-L223)

```diff
-     function QF(FF, cF, IF, KF, sF, uF, iF, bF) {
-       return (0, AF.l)(FF, cF, IF, KF, sF, uF, iF, bF)
+     function PL(bb) {
+       let {
+         scarf: Lb,
+         hat: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)();
+       return (0, qb.jsx)(qb.Fragment, {
+         children: gL(Yb("secretSantaHud:lookName", {
+           scarf: lL,
+           hat: NL
+         }), (0, qb.jsx)(sL, {
+           scarf: Lb
+         }), (0, qb.jsx)(zL, {
+           hat: Qb
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L228-L229` → after: `L847-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L847-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L847-L1009) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L228-L229)

```diff
-     function zF() {
-       YF || (YF = !0, bF.DeduceStride = oF, bF.GetDataType = rF, bF.GetTypeByteLength = GF, bF.ForEach = kF, bF.GetFloatData = QF)
+     function gL(bb) {
+       for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
+       const Hb = [];
+       return bb.split(lL).forEach(((bb, Lb) => {
+         Lb > 0 && Hb.push(Qb[0]), bb.split(NL).forEach(((bb, Lb) => {
+           Lb > 0 && Hb.push(Qb[1]), Hb.push(bb)
+         }))
+       })), Hb.map(((bb, Lb) => (0, qb.jsx)(Vb.Fragment, {
+         children: bb
+       }, Lb)))
+     }
+     const JL = {
+         circle: {
+           icon: mL,
+           text: "secretSantaHud:circleNote"
+         },
+ ... (147 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L231-L242` → after: `L1011-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1011-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1011-L1030) · [Before (L231-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L231-L242)

```diff
-   },
-   43393: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => KF
-     });
-     class KF {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = KF._Counter++
-       }
+ 
+     function pL(bb) {
+       let {
+         scarf: Lb,
+         hat: Qb
+       } = bb;
+       return (0, qb.jsxs)(qb.Fragment, {
+         children: [(0, qb.jsx)(sL, {
+           scarf: Lb,
+           className: "SecretSantaClueChip"
+         }), null !== Qb && (0, qb.jsxs)(qb.Fragment, {
+           children: [(0, qb.jsx)("span", {
+             className: "SecretSantaClueJoin",
+             children: "+"
+           }), (0, qb.jsx)(zL, {
+             hat: Qb,
+ ... (4 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L244-L286` → after: `L1032-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1032-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1032-L1240) · [Before (L244-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L244-L286)

```diff
-     KF._Counter = 0
-   },
-   43589: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => AF
-     });
-     var KF = IF(40071),
-       sF = IF(43592);
-     class AF {
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
-       getNormal() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || cF && !this.pickedMesh.isVerticesDataPresent(sF.o.NormalKind)) return null;
- ... (27 more removed lines; see GitHub link above)
+ 
+     function ML(bb) {
+       let {
+         kind: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)(), {
+         icon: Yb,
+         text: Vb
+       } = JL[Lb];
+       return (0, qb.jsxs)("div", {
+         className: rb()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Lb}`),
+         children: [(0, qb.jsx)("span", {
+           className: "SecretSantaClueNoteIcon",
+           children: (0, qb.jsx)(Wb.b, {
+ ... (193 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L288-L294` → after: `L1242-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1242-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1242-L1442) · [Before (L288-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L288-L294)

```diff
-           }
-           let IF = FF.getWorldMatrix();
-           FF.nonUniformScaling && (KF.l.Matrix[0].vy(IF), IF = KF.l.Matrix[0], IF.setTranslationFromFloats(0, 0, 0), IF.invert(), IF.transposeToRef(KF.l.Matrix[1]), IF = KF.l.Matrix[1]), KF.o.TransformNormalToRef(cF, IF, cF)
-         };
-         if (FF && oF(this.pickedMesh, IF), this.ray) {
-           const cF = KF.l.vY[0].vy(IF);
-           FF || oF(this.pickedMesh, cF), KF.o.Dot(cF, this.ray.direction) > 0 && IF.negateInPlace()
+           }, kb.contract), (0, qb.jsx)("span", {
+             className: "SecretSantaCircleBadge",
+             style: {
+               left: `${kb.badgeLeft}%`,
+               top: `${kb.badgeTop}%`
+             },
+             children: (0, qb.jsx)(Wb.b, {
+               name: mL
+             })
+           }, `badge-${kb.contract}`)]
+         }), (0, qb.jsx)("div", {
+           className: "SecretSantaMinimapArrowClip",
+           children: (0, qb.jsx)("div", {
+             ref: Vb.bindArrow,
+             className: "SecretSantaMinimapArrow",
+             children: (0, qb.jsxs)("svg", {
+ ... (185 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L298-L308` → after: `L1445-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1445-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1445-L1463) · [Before (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L298-L308)

```diff
-       getTextureCoordinates() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sF.o.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(FF)) return null;
-         const cF = this.pickedMesh.MuF();
-         if (!cF) return null;
-         const IF = this.pickedMesh.getVerticesData(FF);
-         if (!IF) return null;
-         let AF = KF.n.FromArray(IF, 2 * cF[3 * this.faceId]),
-           uF = KF.n.FromArray(IF, 2 * cF[3 * this.faceId + 1]),
-           iF = KF.n.FromArray(IF, 2 * cF[3 * this.faceId + 2]);
-         return AF = AF.scale(this.bu), uF = uF.scale(this.bv), iF = iF.scale(1 - this.bu - this.bv), new KF.n(AF.x + uF.x + iF.x, AF.y + uF.y + iF.y)
+     }
+ 
+     function nL(bb, Lb, Qb) {
+       const Yb = null === Qb ? "" : `${Math.ceil(Qb)}px`;
+       bb.style.getPropertyValue(Lb) !== Yb && bb.style.setProperty(Lb, Yb)
+     }
+ 
+     function vL(bb) {
+       const Lb = document.querySelector(`.${VL.i}`),
+         Qb = new ResizeObserver(bb);
+       for (const Hb of [document.querySelector(`.${VL.h}`), Lb]) Hb && Qb.observe(Hb);
+       const Yb = new MutationObserver(bb),
+         Vb = null === Lb || void 0 === Lb ? void 0 : Lb.querySelector(".TopRightElementsRight");
+       return Vb && Yb.observe(Vb, {
+         childList: !0,
+         subtree: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L320-L326` → after: `L1468-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1468-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1468-L1607) · [Before (L320-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L320-L326)

```diff
-       sF || (sF = !0, KF.ThinEngine.prototype.updateDynamicIndexBuffer = function(FF, cF) {
-         let IF;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(FF), IF = FF.is32Bits ? cF instanceof Uint32Array ? cF : new Uint32Array(cF) : cF instanceof Uint16Array ? cF : new Uint16Array(cF), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, IF, … [truncated]
-       }, KF.ThinEngine.prototype.updateDynamicVertexBuffer = function(FF, cF, IF, KF) {
-         this.bindArrayBuffer(FF), void 0 === IF && (IF = 0);
-         const sF = cF.byteLength || cF.length;
-         void 0 === KF || KF >= sF && 0 === IF ? cF instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, new Float32Array(cF)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, cF) : cF instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, new Floa … [truncated]
+       const bb = `.${VL.i}`,
+         Lb = document.querySelectorAll(`.${VL.h}, ${bb} .TopRightIcon:not(.TopRightTray *), ${bb} .CondensedSocialBarInner`);
+       return Array.from(Lb, (bb => bb.getBoundingClientRect())).filter((bb => bb.width > 0 && bb.height > 0))
+     }
+     const dL = (0, Vb.memo)((function(bb) {
+       let {
+         controller: Lb,
+         status: Qb,
+         endsAt: Yb,
+         bells: Hb,
+         treeLitAt: Sb,
+         rush: rb,
+         rushBannerAt: fb
+       } = bb;
+       const {
+         t: mb
+ ... (124 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L329-L336` → after: `L1610-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1610-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1610-L1640) · [Before (L329-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L329-L336)

```diff
-   },
-   43408: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => KF
-     });
-     class KF {
-       get underlyingResource() {
-         return this._webGLTexture
+     const LQ = (0, Vb.memo)((function(bb) {
+       let {
+         status: Lb,
+         bells: Qb,
+         treeLitAt: Yb
+       } = bb;
+       const {
+         t: Vb
+       } = (0, Fb.F)(), Hb = Math.min(2, Math.max(0, Lb.santaStatusHunters)), Sb = Lb.santaStatusScarf, rb = (0, qb.jsx)(PL, {
+         scarf: Sb,
+         hat: Lb.santaStatusHat
+       });
+       let fb = (0, qb.jsx)("span", {
+         children: gL(Vb("secretSantaHud:youWearLook", {
+           look: lL
+         }), rb)
+ ... (15 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L338-L342` → after: `L1642-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1642-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1642-L1685) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L338-L342)

```diff
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           cF = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = cF, !FF && (FF = cF.createTexture(), !FF)) throw new Error("Unable to create webGL texture");
-         this.set(FF)
+       let mb = null;
+       return 0 !== Yb ? mb = (0, qb.jsx)(BL, {
+         litAt: Yb,
+         hunters: Hb
+       }) : 0 !== Qb ? mb = (0, qb.jsx)(cL, {
+         bells: Qb
+       }) : Hb > 0 && (mb = (0, qb.jsxs)("span", {
+         className: "SecretSantaHuntedBanner",
+         children: [(0, qb.jsx)(Wb.b, {
+           name: "eyes",
+           "aria-hidden": "true"
+         }), " ", Vb(1 === Hb ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
+       })), (0, qb.jsxs)("div", {
+         className: "SecretSantaYouTab",
+         children: [mb, fb]
+       }, Hb)
+ ... (28 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L344-L8932` → after: `L1687-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1687-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1687-L1838) · [Before (L344-L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L344-L8932)

```diff
-       setUsage() {}
-       set(FF) {
-         this._webGLTexture = FF
-       }
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
-       }
-       addMSAARenderBuffer(FF) {
-         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(FF)
-       }
-       releaseMSAARenderBuffers() {
-         if (this._MSAARenderBuffers) {
-           for (const FF of this._MSAARenderBuffers) this._context.deleteRenderbuffer(FF);
-           this._MSAARenderBuffers = null
-         }
-       }
- ... (8573 more removed lines; see GitHub link above)
+     }
+ 
+     function wQ(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const Qb = .45 * Lb;
+       return [{
+         texture: "square_particle",
+         ...FQ(bb, Qb, 1.4 * Lb),
+         dir1: [-.7, .5, -.7],
+         dir2: [.7, 1.4, .7],
+         minEmitPower: .5,
+         maxEmitPower: 1,
+         minLifeTime: .8,
+         maxLifeTime: 1.4,
+         minSize: .18 * Lb,
+         maxSize: .34 * Lb,
+ ... (136 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8934-L8935` → after: `L1840-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1840-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1840-L1853) · [Before (L8934-L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L8934-L8935)

```diff
-       _executeActiveContainerCleanup(FF) {
-         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => FF.dispose()))
+     }
+     class JQ {
+       constructor(bb, Lb) {
+         this.api = bb, this.localPlayerId = Lb, this.layers = [{
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }, {
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, GQ.isMobile)() ? .6 : 1, bb.preloadSounds([TQ, sQ, kQ])
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8937-L8986` → after: `L1855-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1855-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1855-L1856) · [Before (L8937-L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L8937-L8986)

```diff
-       _evaluateActiveMeshes() {
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
-         if (this._activeMeshesFrozen && this._activeMeshes.length) {
-           if (!this._skipEvaluateActiveMeshesCompletely) {
-             const FF = this._activeMeshes.length;
-             for (let cF = 0; cF < FF; cF++) {
-               this._activeMeshes.data[cF].computeWorldMatrix()
-             }
-           }
-           if (this._activeParticleSystems) {
-             const FF = this._activeParticleSystems.length;
-             for (let cF = 0; cF < FF; cF++) this._activeParticleSystems.data[cF].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
- ... (34 more removed lines; see GitHub link above)
+       reset() {
+         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8988-L8989` → after: `L1858-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1858-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1858-L1860) · [Before (L8988-L8989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L8988-L8989)

```diff
-       _prepareSkeleton(FF) {
-         this._skeletonsEnabled && FF.skeleton && (this._activeSkeletons.pushNoDuplicate(FF.skeleton) && (FF.skeleton.prepare(), this._activeBones.addCount(FF.skeleton.bones.length, !1)), FF.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(FF) && this.frameG … [truncated]
+       receiveHint(bb) {
+         const Lb = this.hint;
+         this.hint = bb, "none" !== bb.santaHintState && (Lb && Lb.santaHintContract === bb.santaHintContract ? null === Lb.santaHintScarf && null !== bb.santaHintScarf ? this.play(aQ) : null === Lb.santaHintHat && null !== bb.santaHintHat && this.play(lQ) : this.play(iQ))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8991-L9000` → after: `L1862-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1862-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1862-L1868) · [Before (L8991-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L8991-L9000)

```diff
-       _activeMesh(FF, cF) {
-         this._prepareSkeleton(cF);
-         let IF = FF.noF || FF.Gw || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || cF.WY;
-         if (cF && cF.dL && cF.dL.length > 0) {
-           const KF = this.getActiveSubMeshCandidates(cF),
-             sF = KF.length;
-           IF = IF || 1 === sF;
-           for (let AF = 0; AF < sF; AF++) {
-             const sF = KF.data[AF];
-             this._evaluateSubMesh(sF, cF, FF, IF)
+       receiveStatus(bb) {
+         (bb.santaStatusKnown && !this.spotted || bb.santaStatusHatKnown && !this.hatSpotted) && this.play(NQ), this.spotted = bb.santaStatusKnown, this.hatSpotted = bb.santaStatusHatKnown;
+         const Lb = !0 === bb.santaStatusRush;
+         if (Lb !== this.rush) {
+           if (this.rush = Lb, Lb) {
+             const [bb, Lb] = zQ;
+             this.api.playSound(this.localPlayerId, sQ, bb, Lb), this.play(PQ)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9004-L9011` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1873-L1874) · [Before (L9004-L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9004-L9011)

```diff
-       updateTransformMatrix(FF) {
-         const cF = this.activeCamera;
-         if (cF)
-           if (cF._renderingMultiview) {
-             const IF = cF._rigCameras[0],
-               KF = cF._rigCameras[1];
-             this.setTransformMatrix(IF.getViewMatrix(), IF.getProjectionMatrix(FF), KF.getViewMatrix(), KF.getProjectionMatrix(FF))
-           } else this.setTransformMatrix(cF.getViewMatrix(), cF.getProjectionMatrix(FF))
+       wrapStarted() {
+         this.api.playSound(this.localPlayerId, kQ, .5, 1.2)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9013-L9085` → after: `L1876-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1876-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1876-L1885) · [Before (L9013-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9013-L9085)

```diff
-       _bindFrameBuffer(FF) {
-         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (FF && FF._multiviewTexture ? FF._multiviewTexture._bindFrameBuffer() : FF && FF.outputRenderTarget ? FF.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(FF) {
-         if (FF && FF._multiviewTexture);
-         else if (FF && FF.outputRenderTarget && !FF._renderingMultiview) {
-           const cF = FF.outputRenderTarget;
-           cF.onClearObservable.hasObservers() ? cF.onClearObservable.notifyObservers(this._engine) : cF.skipInitialClear || FF.isRightCamera || (this.autoClear && this._engine.clear(cF.clearColor || this._clearColor, !cF._cleared, !0, !0), cF._cleared = !0)
-         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
-       }
-       _renderForCamera(FF, cF) {
-         let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (FF && FF._skipRendering) return;
-         const sF = this._engine;
-         if (this._activeCamera = FF, !this.activeCamera) throw new Error("Active camera not set");
- ... (57 more removed lines; see GitHub link above)
+       setBells(bb) {
+         this.bells = bb;
+         const Lb = xQ[bb],
+           [Qb, Yb] = this.rush ? [1.25, 1.2] : [1, 1];
+         this.layers.forEach(((bb, Vb) => {
+           var Hb;
+           const [Sb, rb] = null !== (Hb = Lb[Vb]) && void 0 !== Hb ? Hb : [0, 1], fb = Math.min(1, Sb * Qb), mb = rb * Yb;
+           var Ab;
+           (0 === fb && bb.target > 0 && bb.sound && this.stopLater(bb), bb.target = fb, fb > 0 && mb !== bb.rate) && (bb.rate = mb, null === (Ab = bb.sound) || void 0 === Ab || Ab.rate(mb))
+         }))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9087-L9090` → after: `L1887-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1887-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1887-L1897) · [Before (L9087-L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9087-L9090)

```diff
-       _processSubCameras(FF) {
-         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (0 === FF.cameraRigMode || FF._renderingMultiview) return FF._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(FF, void 0, cF), void this.onAfterRenderCameraObservable.notifyObservers(FF);
-         if (FF._useMultiviewToSingleView) this._renderMultiviewToSingleView(FF);
+       receiveFx(bb) {
+         let {
+           santaFxKind: Lb,
+           santaFxAt: Qb
+         } = bb;
+         if (this.api.particlesEnabled())
+           if ("caughtSanta" === Lb) Qb && this.burst(wQ(Qb));
+           else if ("toTunnel" === Lb) this.later(300, (() => {
+           const [bb, Lb, Qb] = this.ahead();
+           this.burst([XQ([bb, Lb - 1, Qb], 36)])
+         }));
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9092-L9113` → after: `L1899-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1899-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1899-L1900) · [Before (L9092-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9092-L9113)

```diff
-           this.onBeforeCameraRenderObservable.notifyObservers(FF);
-           for (let cF = 0; cF < FF._rigCameras.length; cF++) this._renderForCamera(FF._rigCameras[cF], FF)
-         }
-         this._activeCamera = FF, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(FF)
-       }
-       _checkIntersections() {
-         for (let FF = 0; FF < this._meshesForIntersections.length; FF++) {
-           const cF = this._meshesForIntersections.data[FF];
-           if (cF.actionManager)
-             for (let FF = 0; cF.actionManager && FF < cF.actionManager.actions.length; FF++) {
-               const IF = cF.actionManager.actions[FF];
-               if (12 === IF.trigger || 13 === IF.trigger) {
-                 const FF = IF.getTriggerParameter(),
-                   KF = FF.mesh ? FF.mesh : FF,
-                   sF = KF.HoF(cF, FF.usePreciseIntersection),
-                   AF = cF._intersectionsInProgress.indexOf(KF);
- ... (6 more removed lines; see GitHub link above)
+           const [bb, Lb, Qb] = this.ahead();
+           this.burst(wQ([bb, Lb - .6, Qb], .8))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9116-L9130` → after: `L1903-L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1903-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1903-L1918) · [Before (L9116-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9116-L9130)

```diff
-       _advancePhysicsEngineStep(FF) {}
-       _animate(FF) {}
-       animate() {
-         if (this._engine.isDeterministicLockStep()) {
-           let FF = Math.max(AI.MinDeltaTime, Math.min(this._engine.getDeltaTime(), AI.MaxDeltaTime)) + this._timeAccumulator;
-           const cF = this._engine.getTimeStep(),
-             IF = 1e3 / cF / 1e3;
-           let KF = 0;
-           const sF = this._engine.getLockstepMaxSteps();
-           let AF = Math.floor(FF / cF);
-           for (AF = Math.min(AF, sF); FF > 0 && KF < AF;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = cF * IF, this._animate(cF), this.onAfterAnimationsObservable.notifyObservers(this), this.r_ && this._advancePhysicsEngineStep(cF), this.onAfterStepO … [truncated]
-           this._timeAccumulator = FF < 0 ? 0 : FF
-         } else {
-           const FF = this.useConstantAnimationDeltaTime ? 16 : Math.max(AI.MinDeltaTime, Math.min(this._engine.getDeltaTime(), AI.MaxDeltaTime));
-           this._animationRatio = .06 * FF, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.r_ && this._advancePhysicsEngineStep(FF)
+       frame(bb) {
+         const {
+           cameraPosition: Lb,
+           cameraDirection: Qb
+         } = bb;
+         this.camera[0] = Lb[0], this.camera[1] = Lb[1], this.camera[2] = Lb[2], this.look[0] = Qb[0], this.look[1] = Qb[1], this.look[2] = Qb[2];
+         const Yb = performance.now(),
+           Vb = Math.min(.1, (Yb - (this.lastFrameAt || Yb)) / 1e3);
+         this.lastFrameAt = Yb;
+         for (const Sb of this.layers) {
+           if (0 === Sb.volume && 0 === Sb.target && !Sb.sound) continue;
+           Sb.target > 0 && !Sb.sound && (Sb.sound = this.api.playSound(this.localPlayerId, sQ, 0, Sb.rate, void 0, !0));
+           const bb = (Sb.target > Sb.volume ? 3 : 1.2) * Vb;
+           var Hb;
+           if (Sb.volume = Sb.target > Sb.volume ? Math.min(Sb.target, Sb.volume + bb) : Math.max(Sb.target, Sb.volume - bb), Sb.volume <= 0 && 0 === Sb.target) this.silence(Sb);
+           else null === (Hb = Sb.sound) || void 0 === Hb || Hb.setRelativeVolume(Sb.volume)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9133-L9145` → after: `L1921-L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1921-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1921-L1924) · [Before (L9133-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9133-L9145)

```diff
-       _clear() {
-         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
-       }
-       _checkCameraRenderTarget(FF) {
-         if (FF?.outputRenderTarget && !FF?.isRigCamera && (FF.outputRenderTarget._cleared = !1), FF?.rigCameras?.length)
-           for (let cF = 0; cF < FF.rigCameras.length; ++cF) {
-             const IF = FF.rigCameras[cF].outputRenderTarget;
-             IF && (IF._cleared = !1)
-           }
-       }
-       resetDrawCache(FF) {
-         if (this.meshes)
-           for (const cF of this.meshes) cF.resetDrawCache(FF)
+       dispose() {
+         for (const bb of this.timers) window.clearTimeout(bb);
+         this.timers.clear();
+         for (const bb of this.layers) bb.target = 0, this.silence(bb)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9147-L9159` → after: `L1926-L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1926-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1926-L1950) · [Before (L9147-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9147-L9159)

```diff
-       _renderWithFrameGraph() {
-         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           cF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, FF)
-           for (const IF of this.cameras)
-             if (IF.update(), 0 !== IF.cameraRigMode)
-               for (let FF = 0; FF < IF._rigCameras.length; FF++) IF._rigCameras[FF].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(cF)
-         } finally {
-           this._renderingMeshEvaluationDepth--
-         }
+       silence(bb) {
+         var Lb;
+         null === (Lb = bb.sound) || void 0 === Lb || Lb.stop(), bb.sound = null, bb.volume = 0
+       }
+       stopLater(bb) {
+         const Lb = bb.sound,
+           Qb = window.setTimeout((() => {
+             this.timers.delete(Qb), bb.sound === Lb && 0 === bb.target && this.silence(bb)
+           }), bb.volume / 1.2 * 1e3 + 150);
+         this.timers.add(Qb)
+       }
+       ahead() {
+         const [bb, Lb, Qb] = this.camera, [Yb, Vb, Hb] = this.look;
+         return [bb + 1.8 * Yb, Lb + 1.8 * Vb - .35, Qb + 1.8 * Hb]
+       }
+       later(bb, Lb) {
+ ... (9 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9161-L9206` → after: `L1952-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1952-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1952-L1953) · [Before (L9161-L9206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9161-L9206)

```diff
-       _renderWithFrameGraphAfterBeforeRender(FF) {
-         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
-         const cF = this._frameGraph?.findMainCamera() ?? null;
-         if (this.renderTargetsEnabled) {
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), KF.l.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
-           for (let FF = 0; FF < this._renderTargets.length; FF++) {
-             const IF = this._renderTargets.data[FF],
-               KF = IF.activeCamera || cF;
-             this._renderRenderTarget(IF, KF, !0, this.dumpNextRenderTargets)
-           }
-           KF.l.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
-         }
-         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
-         for (let IF = 0, KF = this._beforeClearStage; IF < KF.length; IF++) {
-           KF[IF].action()
-         }
- ... (30 more removed lines; see GitHub link above)
+       burst(bb) {
+         for (const Lb of bb) this.api.playParticleEffect(gQ(Lb, this.particleShare))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9208-L9215` → after: `L1955-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1955-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1955-L1958) · [Before (L9208-L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9208-L9215)

```diff
-       _renderRenderTarget(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, FF._shouldRender()) {
-           if (this._renderId++, this.activeCamera = cF, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), FF.render(IF, KF)
-         }
-         this._intermediateRendering = !1
+     }
+     class eQ {
+       constructor(bb) {
+         this.api = bb, this.wait = null
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9217-L9226` → after: `L1960-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1960-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1960-L1977) · [Before (L9217-L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9217-L9226)

```diff
-       render() {
-         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.Ix) return;
-         const IF = this._renderingMeshEvaluationDepth;
-         try {
-           this._renderFrame(FF, cF)
-         } finally {
-           this._renderingMeshEvaluationDepth = IF
-         }
+       JF(bb) {
+         const Lb = performance.now();
+         this.wait = {
+           min: bb.santaFlyoverMin,
+           max: bb.santaFlyoverMax,
+           start: bb.santaFlyoverStart,
+           until: Lb + bb.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: Lb
+         }
+       }
+       frame(bb) {
+         const Lb = this.wait;
+         if (!Lb) return;
+         const Qb = performance.now(),
+ ... (2 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9228-L9252` → after: `L1979-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1979-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1979-L1996) · [Before (L9228-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9228-L9252)

```diff
-       _renderFrame(FF, cF) {
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), BF.e.vN = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
-           for (const IF of this.activeCameras) this._checkCameraRenderTarget(IF);
-         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
-         for (let IF = 0, KF = this._beforeCameraUpdateStage; IF < KF.length; IF++) {
-           KF[IF].action()
-         }
-         if (FF)
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let IF = 0; IF < this.activeCameras.length; IF++) {
-               const FF = this.activeCameras[IF];
-               if (FF.update(), 0 !== FF.cameraRigMode)
-                 for (let cF = 0; cF < FF._rigCameras.length; cF++) FF._rigCameras[cF].update()
-             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
-               for (let IF = 0; IF < this.activeCamera._rigCameras.length; IF++) this.activeCamera._rigCameras[IF].update();
-         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(FF, cF);
- ... (9 more removed lines; see GitHub link above)
+       isLoaded(bb, Lb) {
+         let {
+           min: Qb,
+           max: Yb,
+           start: Vb
+         } = bb;
+         if (Lb[0] < Qb[0] || Lb[0] > Yb[0] || Lb[2] < Qb[2] || Lb[2] > Yb[2]) return !1;
+         const Hb = Rb.f.aF,
+           Sb = bb => bb.map((bb => Math.floor(bb / Hb))),
+           rb = [Sb(Lb), Sb(Vb)],
+           [fb, mb] = [Sb(Qb), Sb(Yb)];
+         for (let Ab = fb[0]; Ab <= mb[0]; Ab++)
+           for (let bb = fb[1]; bb <= mb[1]; bb++)
+             for (let Lb = fb[2]; Lb <= mb[2]; Lb++) {
+               if (rb.some((Qb => {
+                   let [Yb, Vb, Hb] = Qb;
+ ... (2 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9254-L9282` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L1998) · [Before (L9254-L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9254-L9282)

```diff
-             KF.l.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
-           }
-           this._engine.currentRenderPassId = FF?.renderPassId ?? 0, this.activeCamera = FF, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let cF = 0, IF = this._beforeClearStage; cF < IF.length; cF++) {
-             IF[cF].action()
-           }
-           this._clearFrameBuffer(this.activeCamera);
-           for (let cF = 0, IF = this._gatherRenderTargetsStage; cF < IF.length; cF++) {
-             IF[cF].action(this._renderTargets)
-           }
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let cF = 0; cF < this.activeCameras.length; cF++) this._processSubCameras(this.activeCameras[cF], cF > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
-           }
- ... (13 more removed lines; see GitHub link above)
+         return !0
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9284-L9285` → after: `L2000-L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2000-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2000-L2011) · [Before (L9284-L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9284-L9285)

```diff
-       freezeMaterials() {
-         for (let FF = 0; FF < this.materials.length; FF++) this.materials[FF].freeze()
+     }
+     var KQ = Qb(42567),
+       pQ = Qb(1589);
+     class MQ {
+       constructor(bb) {
+         this.api = bb, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
+           this.FF()
+         }), 5e3), this.resized = () => {
+           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
+             this.timer = null, this.FF()
+           }), 400)
+         }, window.addEventListener("resize", this.resized), this.FF()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9287-L9288` → after: `L2013-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2013-L2014) · [Before (L9287-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9287-L9288)

```diff
-       unfreezeMaterials() {
-         for (let FF = 0; FF < this.materials.length; FF++) this.materials[FF].unfreeze()
+       resend() {
+         this.sent = null, this.FF()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9291-L9345` → after: `L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2017) · [Before (L9291-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9291-L9345)

```diff
-         if (this.Ix) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const FF of this._activeAnimatables) FF.onAnimationEndObservable.clear(), FF.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
-         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
-         const FF = this._activeRequests.slice();
-         for (const AF of FF) AF.abort();
-         this._activeRequests.length = 0;
-         try {
-           this.Iw.notifyObservers(this)
-         } catch (sF) {
-           FI.e.Error("An error occurred while calling onDisposeObservable!", sF)
-         }
-         this.detachControl();
-         const cF = this._engine.getInputElement?.();
- ... (39 more removed lines; see GitHub link above)
+         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9347-L9364` → after: `L2019-L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2019-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2019-L2106) · [Before (L9347-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9347-L9364)

```diff
-       getWorldExtends(FF) {
-         const cF = new rF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           IF = new rF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-         FF = FF || (() => !0);
-         const KF = this.meshes.filter(FF);
-         for (const sF of KF) {
-           if (sF.computeWorldMatrix(!0), !sF.dL || 0 === sF.dL.length || sF.infiniteDistance) continue;
-           const FF = sF.iW(),
-             KF = FF.boundingBox.minimumWorld,
-             AF = FF.boundingBox.maximumWorld;
-           rF.o.CheckExtends(KF, cF, IF), rF.o.CheckExtends(AF, cF, IF)
-         }
-         return cF.x === Number.MAX_VALUE ? {
-           min: rF.o.Zero(),
-           max: rF.o.Zero()
-         } : {
- ... (2 more removed lines; see GitHub link above)
+       FF() {
+         var bb, Lb, Qb;
+         const Yb = (0, pQ.ib)().gameRender(),
+           Vb = null !== (bb = null === Yb || void 0 === Yb ? void 0 : Yb.backing) && void 0 !== bb ? bb : null === Yb || void 0 === Yb ? void 0 : Yb.canvas,
+           Hb = null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.width) && void 0 !== Lb ? Lb : 0,
+           Sb = null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.height) && void 0 !== Qb ? Qb : 0;
+         if (Hb <= 0 || Sb <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
+         const rb = window.innerWidth / window.innerHeight,
+           fb = (0, KQ.h)(Hb, Sb),
+           mb = this.sent;
+         if (mb && Math.abs(rb / mb.aspect - 1) < .02 && Math.abs(fb / mb.tagScale - 1) < .02) return;
+         this.sent = {
+           aspect: rb,
+           tagScale: fb
+         };
+         const Ab = {
+ ... (72 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9367-L9385` → after: `L2109-L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2109-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2109-L2110) · [Before (L9367-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9367-L9385)

```diff
-       createPickingRay(FF, cF, IF, KF) {
-         throw (0, RF.j)("Ray")
-       }
-       createPickingRayToRef(FF, cF, IF, KF, sF) {
-         throw (0, RF.j)("Ray")
-       }
-       createPickingRayInCameraSpace(FF, cF, IF) {
-         throw (0, RF.j)("Ray")
-       }
-       createPickingRayInCameraSpaceToRef(FF, cF, IF, KF) {
-         throw (0, RF.j)("Ray")
-       }
-       qQ(FF, cF, IF, KF, sF, AF) {
-         const uF = (0, RF.j)("Ray", !0);
-         return uF && FI.e.Warn(uF), new QF.e
-       }
- ... (3 more removed lines; see GitHub link above)
+       isFirstMatches() {
+         return this.introCount() < 3
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9387-L9388` → after: `L2112-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2112-L2113) · [Before (L9387-L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9387-L9388)

```diff
-       pickWithRay(FF, cF, IF, KF) {
-         throw (0, RF.j)("Ray")
+       receiveFlyover(bb) {
+         this.armedUntil = performance.now() + bb + 3e3
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9390-L9391` → after: `L2115-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2115-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2115-L2117) · [Before (L9390-L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9390-L9391)

```diff
-       multiPick(FF, cF, IF, KF, sF) {
-         throw (0, RF.j)("Ray")
+       close() {
+         const bb = performance.now();
+         this.closable(bb) && this.fadeOut(bb, 1)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9393-L9420` → after: `L2119-L2124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2119-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2119-L2124) · [Before (L9393-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9393-L9420)

```diff
-       multiPickWithRay(FF, cF, IF) {
-         throw (0, RF.j)("Ray")
-       }
-       setPointerOverMesh(FF, cF, IF) {
-         this._inputManager.setPointerOverMesh(FF, cF, IF)
-       }
-       getPointerOverMesh() {
-         return this._inputManager.getPointerOverMesh()
-       }
-       _rebuildGeometries() {
-         for (const FF of this.geometries) FF._rebuild();
-         for (const FF of this.meshes) FF._rebuild();
-         this.postProcessManager && this.postProcessManager._rebuild();
-         for (const FF of this._components) FF.rebuild();
-         for (const FF of this.uC) FF.rebuild();
-         if (this.spriteManagers)
- ... (12 more removed lines; see GitHub link above)
+       frame(bb) {
+         const Lb = performance.now(),
+           Qb = this.snowAlpha(Lb);
+         if ("off" === this.stage) {
+           if (!(Qb >= 1 && (!bb || Lb < this.armedUntil))) return void this.draw(0);
+           this.setStage("hold", Lb)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9422-L9493` → after: `L2126-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2126-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2126-L2130) · [Before (L9422-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9422-L9493)

```diff
-         return KF
-       }
-       getMeshesByTags(FF, cF) {
-         return this._getByTags(this.meshes, FF, cF)
-       }
-       getCamerasByTags(FF, cF) {
-         return this._getByTags(this.cameras, FF, cF)
-       }
-       getLightsByTags(FF, cF) {
-         return this._getByTags(this.lights, FF, cF)
-       }
-       getMaterialByTags(FF, cF) {
-         return this._getByTags(this.materials, FF, cF).concat(this._getByTags(this.multiMaterials, FF, cF))
-       }
-       getTransformNodesByTags(FF, cF) {
-         return this._getByTags(this.transformNodes, FF, cF)
- ... (56 more removed lines; see GitHub link above)
+         const Yb = Math.min(1, (Lb - this.stageAt) / 300);
+         if ("hold" === this.stage) {
+           if (Qb >= 1) return void this.draw(Yb);
+           if (!(Lb < this.armedUntil)) return Qb > 0 ? void this.draw(Yb * Qb) : (this.setStage("off", Lb), void this.draw(0));
+           this.armedUntil = 0, this.startIntro(Lb, Yb)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9495-L9567` → after: `L2132-L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2132-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2132-L2137) · [Before (L9495-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9495-L9567)

```diff
-         return await sF
-       }
-       _requestFile(FF, cF, IF, KF, sF, AF, uF) {
-         const iF = (0, wF.z)(FF, cF, IF, KF ? this.offlineProvider : void 0, sF, AF, uF);
-         return this._activeRequests.push(iF), iF.onCompleteObservable.add((FF => {
-           this._activeRequests.splice(this._activeRequests.indexOf(FF), 1)
-         })), iF
-       }
-       async _requestFileAsync(FF, cF, IF, KF, sF) {
-         return await new Promise(((AF, uF) => {
-           this._requestFile(FF, (FF => {
-             AF(FF)
-           }), cF, IF, KF, (FF => {
-             uF(FF)
-           }), sF)
-         }))
- ... (57 more removed lines; see GitHub link above)
+         if ("intro" === this.stage) {
+           if (this.drawClosable(this.closable(Lb)), this.snowCleared ||= Qb <= 0, !(Lb >= this.introUntil || this.snowCleared && Qb > 0)) return void this.draw(Yb);
+           this.fadeOut(Lb, this.drawn)
+         }
+         const Vb = this.outFrom * (1 - (Lb - this.stageAt) / 200);
+         Vb <= 0 && this.setStage("off", Lb), this.draw(Math.max(0, Vb))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9569-L9570` → after: `L2139-L2140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2139-L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2139-L2140) · [Before (L9569-L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9569-L9570)

```diff
-       getLastMeshByID(FF) {
-         return this.getLastMeshById(FF)
+       closable(bb) {
+         return "intro" === this.stage && bb - this.stageAt >= 1e3
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9572-L9573` → after: `L2142-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2142-L2143) · [Before (L9572-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9572-L9573)

```diff
-       getMeshesByID(FF) {
-         return this.getMeshesById(FF)
+       setStage(bb, Lb) {
+         this.stage = bb, this.stageAt = Lb, this.drawClosable(!1)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9575-L9576` → after: `L2145-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2145-L2147) · [Before (L9575-L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9575-L9576)

```diff
-       getTransformNodeByID(FF) {
-         return this.getTransformNodeById(FF)
+       startIntro(bb, Lb) {
+         const Qb = this.introCount();
+         Ab.j.setItem(BQ, Qb + 1), this.introUntil = bb + (Qb < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", bb), this.stageAt = bb - 300 * Lb
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9578-L9579` → after: `L2149-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2149-L2150) · [Before (L9578-L9579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9578-L9579)

```diff
-       getTransformNodeByUniqueID(FF) {
-         return this.getTransformNodeByUniqueId(FF)
+       fadeOut(bb, Lb) {
+         this.outFrom = Math.max(0, Lb), this.setStage("out", bb)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9581-L9582` → after: `L2152-L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2152-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2152-L2154) · [Before (L9581-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9581-L9582)

```diff
-       getTransformNodesByID(FF) {
-         return this.getTransformNodesById(FF)
+       introCount() {
+         var bb;
+         return null !== (bb = Ab.j.getItem(BQ)) && void 0 !== bb ? bb : 0
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9584-L9585` → after: `L2156-L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2156-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2156-L2162) · [Before (L9584-L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9584-L9585)

```diff
-       getNodeByID(FF) {
-         return this.getNodeById(FF)
+       snowAlpha(bb) {
+         var Lb, Qb, Yb, Vb;
+         (null === (Lb = this.fade) || void 0 === Lb || !Lb.isConnected) && bb - this.fadeLookedAt >= 250 && (this.fadeLookedAt = bb, this.fade = document.querySelector(`[${IQ.e}]`));
+         const Hb = null === (Qb = this.fade) || void 0 === Qb ? void 0 : Qb.style;
+         if (!Hb || "none" === Hb.display) return 0;
+         const Sb = null !== (Yb = null === (Vb = Hb.backgroundColor.match(/\d+/g)) || void 0 === Vb ? void 0 : Vb.slice(0, 3).map(Number)) && void 0 !== Yb ? Yb : [];
+         return 3 === Sb.length && Sb.every((bb => bb >= 200)) && Number(Hb.opacity) || 0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9587-L9588` → after: `L2164-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2164-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2164-L2166) · [Before (L9587-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9587-L9588)

```diff
-       getLastEntryByID(FF) {
-         return this.getLastEntryById(FF)
+       draw(bb) {
+         const Lb = Math.round(100 * bb) / 100;
+         this.element && Lb !== this.drawn && (this.drawn = Lb, this.element.style.opacity = String(Lb), this.element.style.display = Lb > 0 ? "flex" : "none")
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9590-L9591` → after: `L2168-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2168-L2169) · [Before (L9590-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9590-L9591)

```diff
-       getLastSkeletonByID(FF) {
-         return this.getLastSkeletonById(FF)
+       drawClosable(bb) {
+         this.element && bb !== this.drawnClosable && (this.drawnClosable = bb, this.element.classList.toggle("Closable", bb))
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9594-L9595` → after: `L2172-L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2172-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2172-L2210) · [Before (L9594-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9594-L9595)

```diff
-     AI.FOGMODE_NONE = 0, AI.FOGMODE_EXP = 1, AI.FOGMODE_EXP2 = 2, AI.FOGMODE_LINEAR = 3, AI.MinDeltaTime = 1, AI.MaxDeltaTime = 1e3, AI._OriginalDefaultMaterialFactory = AI.DefaultMaterialFactory;
-     let uI = !1;
+     const tQ = (0, Vb.memo)((function(bb) {
+         let {
+           controller: Lb
+         } = bb;
+         const {
+           t: Qb
+         } = (0, Fb.F)(), {
+           isTouchScreen: Yb
+         } = (0, fb.m)(["isTouchScreen"]), Hb = (0, mb.v)();
+         return (0, Vb.useEffect)((() => {
+           const bb = () => {
+             Lb.close()
+           };
+           return window.addEventListener("pointerdown", bb, !0), () => {
+             window.removeEventListener("pointerdown", bb, !0)
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9597-L9618` → after: `L2212-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2212-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2212-L2333) · [Before (L9597-L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9597-L9618)

```diff
-     function iI() {
-       uI || (uI = !0, (0, cI.i)("BABYLON.Scene", AI))
-     }(vF = AI.prototype).sortActiveAnimatables ?? (vF.sortActiveAnimatables = (0, RF.h)("Scene", "sortActiveAnimatables")), (Fc = AI.prototype).beginWeightedAnimation ?? (Fc.beginWeightedAnimation = (0, RF.h)("Scene", "beginWeightedAnimation")), (cc = AI.prototype).beginAnimation … [truncated]
-   },
-   43620: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => KF,
-       f: () => sF
-     });
-     class KF {}
-     KF.NAME_EFFECTLAYER = "EffectLayer", KF.NAME_LAYER = "Layer", KF.NAME_LENSFLARESYSTEM = "LensFlareSystem", KF.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", KF.NAME_PARTICLESYSTEM = "ParticleSystem", KF.NAME_GAMEPAD = "Gamepad", KF.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class sF extends Array {
-       constructor(FF) {
-         super(...FF)
-       }
-       static Create() {
- ... (6 more removed lines; see GitHub link above)
+     function qQ(bb) {
+       document.body.classList.toggle("SecretSantaPodium", bb)
+     }
+     const uQ = function(bb, Lb, Qb, Yb) {
+       let {
+         localPlayerId: Sb
+       } = Yb;
+       const rb = new tb((() => {
+           var bb;
+           null === (bb = wb) || void 0 === bb || bb.wrapStarted()
+         })),
+         fb = new hQ,
+         mb = [0, 0, 0];
+       let Ab = null,
+         Fb = null,
+         wb = null,
+ ... (106 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9631` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2338) · [Before (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9631)

```diff
-   43459: (FF, cF, IF) => {
+   42567: (bb, Lb, Qb) => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9635-L9637` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2341) · [Before (L9635-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9635-L9637)

```diff
-       f: () => KF,
-       h: () => sF,
-       i: () => AF
+       h: () => Hb
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9640-L9683` → after: `L2346-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2346-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2346-L2348) · [Before (L9640-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9640-L9683)

```diff
-     function KF(FF, cF, IF, KF, sF, AF) {
-       function uF(FF) {
-         if (void 0 !== FF && "function" !== typeof FF) throw new TypeError("Function expected");
-         return FF
-       }
-       for (var iF, bF = KF.kind, oF = "getter" === bF ? "get" : "setter" === bF ? "set" : "value", rF = !cF && FF ? KF.static ? FF : FF.prototype : null, GF = cF || (rF ? Object.getOwnPropertyDescriptor(rF, KF.name) : {}), kF = !1, QF = IF.length - 1; QF >= 0; QF--) {
-         var YF = {};
-         for (var zF in KF) YF[zF] = "access" === zF ? {} : KF[zF];
-         for (var zF in KF.access) YF.access[zF] = KF.access[zF];
-         YF.addInitializer = function(FF) {
-           if (kF) throw new TypeError("Cannot add initializers after decoration has completed");
-           AF.push(uF(FF || null))
-         };
-         var BF = (0, IF[QF])("accessor" === bF ? {
-           get: GF.get,
-           set: GF.set
- ... (28 more removed lines; see GitHub link above)
+     function Hb(bb, Lb) {
+       const Qb = Math.max(bb, Lb);
+       return Qb < Yb ? Math.pow(Yb / Qb, Vb) : 1
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9686-L9690` → after: `L2352-L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L2352-L2355) · [Before (L9686-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L9686-L9690)

```diff
-     function iF(FF, cF, IF, KF, sF) {
-       if ("m" === KF) throw new TypeError("Private method is not writable");
-       if ("a" === KF && !sF) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof cF ? FF !== cF || !sF : !cF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === KF ? sF.call(FF, IF) : sF ? sF.value = IF : cF.set(FF, IF), IF
+     function rb(bb, Lb, Qb, Yb, Vb, Hb) {
+       if (!(Vb > 0 && Vb < Hb && Lb > 0)) return bb;
+       const rb = 2 * Qb * Yb * (Vb / Hb);
+       return rb > 0 ? Math.min(bb, Sb * rb / Lb) : bb
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/314.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/314.js#L2)

```diff
- export const ids = [314, 705];
+ export const ids = [314];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   43316: (FF, cF, IF) => {
+   42797: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/314.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/314.js#L6)

```diff
-       e: () => KF
+       e: () => rb,
+       f: () => Hb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9-L19` → after: `L20-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L20-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/314.js#L20-L252) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/314.js#L9-L19)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersRepository : KF.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersStore : KF.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.IncludesShadersStore : KF.IncludesShadersStoreWGSL
-       }
-     }
-     KF.ShadersRepository = "src/Shaders/", KF.ShadersStore = {}, KF.IncludesShadersStore = {}, KF.ShadersRepositoryWGSL = "src/ShadersWGSL/", KF.ShadersStoreWGSL = {}, KF.IncludesShadersStoreWGSL = {}
+       constructor(bb, Lb) {
+         this.version = "0.7.0";
+         var Qb = Object.assign({}, new Sb, Lb || {});
+         this.element = bb || document, this.rLb = !!Qb.rLb, this.stopPropagation = !!Qb.stopPropagation, this.fLb = !!Qb.fLb, this.disabled = !!Qb.disabled, this.filterEvents = (bb, Lb) => !0, this.ignoreEvent = bb => !1, this.down = new Yb.EventEmitter, this.up = new Yb.EventEmi … [truncated]
+           dx: 0,
+           dy: 0,
+           rHb: 0,
+           fHb: 0,
+           mHb: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? mb(this) : document.addEventListener("DOMContentLoaded", (bb => {
+           mb(this)
+         }), {
+ ... (217 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L21-L32` → after: `L254-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L254-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/314.js#L254-L278) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/314.js#L21-L32)

```diff
-   67034: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       postprocessVertexShader: () => uF
-     });
-     var KF = IF(43316);
-     const sF = "postprocessVertexShader",
-       AF = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
-     const uF = {
-       name: sF,
-       shader: AF
-     }
+   42678: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb, Yb, Vb) {
+       var Hb = {};
+       return Object.keys(Yb).forEach((function(bb) {
+         Hb[bb] = Yb[bb]
+       })), Hb.enumerable = !!Hb.enumerable, Hb.configurable = !!Hb.configurable, ("value" in Hb || Hb.initializer) && (Hb.writable = !0), Hb = Qb.slice().reverse().reduce((function(Qb, Yb) {
+         return Yb(bb, Lb, Qb) || Qb
+       }), Hb), Vb && void 0 !== Hb.initializer && (Hb.value = Hb.initializer ? Hb.initializer.call(Vb) : void 0, Hb.initializer = void 0), void 0 === Hb.initializer && (Object.defineProperty(bb, Lb, Hb), Hb = null), Hb
+     }
+     Qb.d(Lb, {
+       c: () => Yb
+     })
+   },
+   42673: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb, Yb) {
+       Qb && Object.defineProperty(bb, Lb, {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L12)

```diff
-   43527: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => kF,
-       e: () => GF,
-       g: () => bF,
-       k: () => QF,
-       l: () => oF,
-       n: () => iF,
-       o: () => rF
+   43443: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => sL
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L14-L217` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L22) · [Before (L14-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L14-L217)

```diff
-     var KF = IF(41720),
-       sF = IF(43529);
- 
-     function AF(FF, cF, IF, KF) {
-       switch (cF) {
-         case 5120: {
-           let cF = FF.getInt8(IF);
-           return KF && (cF = Math.max(cF / 127, -1)), cF
-         }
-         case 5121: {
-           let cF = FF.getUint8(IF);
-           return KF && (cF /= 255), cF
-         }
-         case 5122: {
-           let cF = FF.getInt16(IF, !0);
-           return KF && (cF = Math.max(cF / 32767, -1)), cF
- ... (188 more removed lines; see GitHub link above)
+     const Yb = 2.5,
+       Vb = 1500,
+       Hb = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var Sb = Qb(73),
+       rb = Qb(3852),
+       fb = Qb(1385),
+       mb = Qb.n(fb),
+       Ab = Qb(40172),
+       Fb = Qb(1477),
+       wb = Qb(1804);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L220-L271` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L25-L29) · [Before (L220-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L220-L271)

```diff
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(FF)) {
-         for (let sF = 0; sF < cF; sF++)
-           if (FF[IF + sF] - KF > 65535) return !0;
-         return !1
-       }
-       return 4 === FF.BYTES_PER_ELEMENT
-     }
- 
-     function QF(FF) {
-       const cF = FF.buffer;
-       if (cF instanceof ArrayBuffer) return FF;
-       const IF = new ArrayBuffer(FF.byteLength);
-       return new Uint8Array(IF).set(new Uint8Array(cF, FF.byteOffset, FF.byteLength)), IF
-     }
- ... (36 more removed lines; see GitHub link above)
+       (0, Sb.useLayoutEffect)((() => {
+         if (!Lb) return;
+         const Qb = document.documentElement.classList;
+         return Qb.add(bb), () => {
+           Qb.remove(bb)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L273-L275` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L31) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L273-L275)

```diff
-         for (const sF of this.children) KF += sF.process(FF, cF, IF);
-         return this.additionalDefineKey && (FF[this.additionalDefineKey] = this.additionalDefineValue || "true", IF[this.additionalDefineKey] = FF[this.additionalDefineKey]), KF
-       }
+       }), [bb, Lb])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L279-L293` → after: `L45-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L45-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L45-L101) · [Before (L279-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L279-L293)

```diff
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
-       set lines(FF) {
-         this._lines.length = 0;
-         for (const cF of FF) {
-           if (!cF || "\r" === cF) continue;
-           if ("#" === cF[0]) {
-             this._lines.push(cF);
-             continue
+         this.round = {
+           wire: ["none"],
+           endsAt: 0
+         }, this.self = {
+           reloadEndsAt: 0,
+           reloadMs: 1,
+           frozenEndsAt: 0,
+           frozenMs: 1,
+           thawing: !1,
+           protectedEndsAt: 0,
+           frost: 0,
+           frostMax: 1
+         }, this.toasts = {
+           plate: null,
+           big: null,
+           intro: null
+ ... (41 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L295-L439` → after: `L103-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L103-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L103-L129) · [Before (L295-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L295-L439)

```diff
-           const FF = cF.trim();
-           if (!FF) continue;
-           if (FF.startsWith("//")) {
-             this._lines.push(cF);
-             continue
-           }
-           const IF = FF.indexOf(";");
-           if (-1 === IF) this._lines.push(FF);
-           else if (IF === FF.length - 1) FF.length > 1 && this._lines.push(FF);
-           else {
-             const FF = cF.split(";");
-             for (let cF = 0; cF < FF.length; cF++) {
-               let IF = FF[cF];
-               IF && (IF = IF.trim(), IF && this._lines.push(IF + (cF !== FF.length - 1 ? ";" : "")))
-             }
-           }
- ... (129 more removed lines; see GitHub link above)
+         }, Tb.i.YF(ab, this.toasts, !0)
+       }
+       receiveMarkers(bb) {
+         this.markers = bb, this.markersAt = performance.now(), Tb.i.YF(lb, this.markers, !0)
+       }
+       receiveRoundEnd(bb) {
+         const Lb = "roundEnd" === bb[0] ? performance.now() + bb[6] : 0;
+         this.roundEnd = {
+           wire: bb,
+           key: this.roundEnd.key + 1,
+           nextAt: Lb
+         }, Tb.i.YF(Nb, this.roundEnd, !0)
+       }
+       receiveItem(bb) {
+         let [Lb, Qb, Yb, Vb] = bb;
+         this.item = {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L442-L451` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L132) · [Before (L442-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L442-L451)

```diff
-     var kF = IF(43351),
-       QF = IF(43343);
-     const YF = /defined\s*?\((.+?)\)/g,
-       zF = /defined\s*?\[(.+?)\]/g,
-       BF = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       JF = /__decl__/,
-       SF = /light\{X\}.(\w*)/g,
-       VF = /\{X\}/g,
-       tF = [],
-       RF = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+     var gb = Qb(1569);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L454-L486` → after: `L135-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L135-L161) · [Before (L454-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L454-L486)

```diff
-       FF.processor && FF.processor.initializeShaders && FF.processor.initializeShaders(FF.processingContext)
-     }
- 
-     function fF(FF, cF, IF, KF) {
-       cF.processor?.preProcessShaderCode && (FF = cF.processor.preProcessShaderCode(FF, cF.isFragment)), qF(FF, cF, (FF => {
-         cF.processCodeAfterIncludes && (FF = cF.processCodeAfterIncludes(cF.isFragment ? "fragment" : "vertex", FF, cF.defines));
-         const sF = function(FF, cF, IF) {
-           let KF = function(FF, cF) {
-             if (cF.processor?.noPrecision) return FF;
-             const IF = cF.shouldUseHighPrecisionShader; - 1 === FF.indexOf("precision highp float") ? FF = IF ? "precision highp float;\n" + FF : "precision mediump float;\n" + FF : IF || (FF = FF.replace("precision highp float", "precision mediump float"));
-             return FF
-           }(FF, cF);
-           if (!cF.processor) return KF;
-           if (0 === cF.processor.shaderLanguage && -1 !== KF.indexOf("#version 3") && (KF = KF.replace("#version 300 es", ""), !cF.processor.parseGLES3)) return KF;
-           const sF = cF.defines,
-             AF = aF(cF, IF);
- ... (17 more removed lines; see GitHub link above)
+       let {
+         className: Lb
+       } = bb;
+       return (0, gb.jsx)("svg", {
+         className: Lb,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, gb.jsx)("g", {
+           stroke: "currentColor",
+           strokeWidth: "2.2",
+           strokeLinecap: "round",
+           fill: "none",
+           children: [0, 60, 120].map((bb => (0, gb.jsxs)("g", {
+             transform: `rotate(${bb})`,
+             children: [(0, gb.jsx)("line", {
+               x1: "0",
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L490-L500` → after: `L165-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L165-L208) · [Before (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L490-L500)

```diff
-       const cF = /defined\((.+)\)/.exec(FF);
-       if (cF && cF.length) return new bF(cF[1].trim(), "!" === FF[0]);
-       const IF = ["==", "!=", ">=", "<=", "<", ">"];
-       let KF = "",
-         sF = 0;
-       for (KF of IF)
-         if (sF = FF.indexOf(KF), sF > -1) break;
-       if (-1 === sF) return new bF(FF);
-       const AF = FF.substring(0, sF).trim(),
-         uF = FF.substring(sF + KF.length).trim();
-       return new GF(AF, KF, uF)
+       let {
+         className: Lb
+       } = bb;
+       return (0, gb.jsxs)("svg", {
+         className: Lb,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, gb.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, gb.jsx)("circle", {
+           cx: "12",
+           cy: "8.5",
+           r: "5",
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L503-L522` → after: `L211-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L211-L241) · [Before (L503-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L503-L522)

```diff
-     function DF(FF, cF) {
-       const IF = new uF,
-         KF = FF.substring(0, cF);
-       let sF = FF.substring(cF);
-       return sF = sF.substring(0, (sF.indexOf("//") + 1 || sF.length + 1) - 1).trim(), IF.testExpression = "#ifdef" === KF ? new bF(sF) : "#ifndef" === KF ? new bF(sF, !0) : function(FF) {
-         FF = FF.replace(YF, "defined[$1]");
-         const cF = iF.infixToPostfix(FF),
-           IF = [];
-         for (const sF of cF)
-           if ("||" !== sF && "&&" !== sF) IF.push(sF);
-           else if (IF.length >= 2) {
-           let FF = IF[IF.length - 1],
-             cF = IF[IF.length - 2];
-           IF.length -= 2;
-           const KF = "&&" == sF ? new rF : new oF;
-           "string" === typeof FF && (FF = FF.replace(zF, "defined($1)")), "string" === typeof cF && (cF = cF.replace(zF, "defined($1)")), KF.leftOperand = "string" === typeof cF ? eF(cF) : cF, KF.rightOperand = "string" === typeof FF ? eF(FF) : FF, IF.push(KF)
- ... (4 more removed lines; see GitHub link above)
+     function Kb(bb) {
+       let {
+         className: Lb
+       } = bb;
+       return (0, gb.jsxs)("svg", {
+         className: Lb,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, gb.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, gb.jsx)("rect", {
+           x: "2",
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L525-L538` → after: `L244-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L244-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L244-L259) · [Before (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L525-L538)

```diff
-     function LF(FF, cF, IF, sF) {
-       let AF;
-       for (; CF(FF, IF, sF);) {
-         AF = FF.currentLine;
-         const uF = AF.substring(0, 5).toLowerCase();
-         if ("#else" === uF) {
-           const IF = new KF;
-           return cF.children.push(IF), void CF(FF, IF, sF)
-         }
-         if ("#elif" === uF) {
-           const FF = DF(AF, 5);
-           cF.children.push(FF), IF = FF
-         }
-       }
+     function pb(bb) {
+       let {
+         className: Lb
+       } = bb;
+       return (0, gb.jsx)("svg", {
+         className: Lb,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, gb.jsx)("path", {
+           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
+           fill: "#ffd23f",
+           stroke: "#12202e",
+           strokeWidth: "1.4",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L540-L582` → after: `L261-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L261-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L261-L537) · [Before (L540-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L540-L582)

```diff
- 
-     function CF(FF, cF, IF) {
-       for (; FF.canRead;) {
-         FF.lineIndex++;
-         const sF = FF.currentLine;
-         if (sF.indexOf("#") >= 0) {
-           const KF = RF.exec(sF);
-           if (KF && KF.length) {
-             switch (KF[0]) {
-               case "#ifdef": {
-                 const KF = new AF;
-                 cF.children.push(KF);
-                 const uF = DF(sF, 6);
-                 KF.children.push(uF), LF(FF, KF, uF, IF);
-                 break
-               }
- ... (27 more removed lines; see GitHub link above)
+     const Mb = {
+       gift: {
+         Icon: Kb,
+         fill: "Gold"
+       },
+       crate: {
+         Icon: function(bb) {
+           let {
+             className: Lb
+           } = bb;
+           return (0, gb.jsxs)("svg", {
+             className: Lb,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, gb.jsx)("rect", {
+               x: "3",
+ ... (261 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L584-L591` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L539) · [Before (L584-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L584-L591)

```diff
-       return !1
-     }
- 
-     function xF(FF, cF, IF, AF) {
-       const uF = new KF,
-         iF = new sF;
-       return iF.lineIndex = -1, iF.lines = FF.split("\n"), CF(iF, uF, AF), uF.process(cF, IF, AF)
-     }
+     };
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L593-L600` → after: `L541-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L541-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L541-L554) · [Before (L593-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L593-L600)

```diff
-     function aF(FF, cF) {
-       const IF = FF.defines,
-         KF = {};
-       for (const sF of IF) {
-         const FF = sF.replace("#define", "").replace(";", "").trim().split(" ");
-         KF[FF[0]] = FF.length > 1 ? FF[1] : ""
-       }
-       return 0 === FF.processor?.shaderLanguage && (KF.GL_ES = "true"), KF.__VERSION__ = FF.version, KF[FF.platformName] = "true", (0, QF.i)(KF, cF?.isNDCHalfZRange, cF?.RuF, cF?.useExactSrgbConversions), KF
+     function ob(bb) {
+       let {
+         icon: Lb,
+         className: Qb
+       } = bb;
+       if (!Lb || !(Lb in Mb)) return null;
+       const {
+         Icon: Yb,
+         fill: Vb
+       } = Mb[Lb];
+       return (0, gb.jsx)("div", {
+         className: `FortsBadge Fill-${Vb}${Qb?` ${Qb}`:""}`,
+         children: (0, gb.jsx)(Yb, {})
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L603-L622` → after: `L558-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L558-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L558-L569) · [Before (L603-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L603-L622)

```diff
-     function qF(FF, cF, IF) {
-       let KF;
-       for (tF.length = 0; null !== (KF = BF.exec(FF));) tF.push(KF);
-       let sF = [FF],
-         AF = !1;
-       for (const iF of tF) {
-         let FF = iF[1];
-         if (-1 !== FF.indexOf("__decl__") && (FF = FF.replace(JF, ""), cF.supportsUniformBuffers && (FF = FF.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), FF += "Declaration"), !cF.includesShadersStore[FF]) {
-           const KF = cF.shadersRepository + "ShadersInclude/" + FF + ".fx";
-           return void PF.loadFile(KF, (KF => {
-             cF.includesShadersStore[FF] = KF, qF(sF.join(""), cF, IF)
-           }))
-         } {
-           let IF = cF.includesShadersStore[FF];
-           if (iF[2]) {
-             const FF = iF[3].split(",");
- ... (4 more removed lines; see GitHub link above)
+     function Ib(bb) {
+       const [Lb, Qb] = (0, Sb.useState)(null);
+       return (0, Sb.useLayoutEffect)((() => {
+         if (!bb) return;
+         const Lb = [jb.h, jb.i].map((bb => document.querySelector(`.${bb}`))).filter((bb => null !== bb)),
+           Yb = () => {
+             const Yb = bb.getBoundingClientRect();
+             let Vb = null;
+             for (const bb of Lb) {
+               const Lb = bb.getBoundingClientRect();
+               var Hb;
+               if (Lb.width > 0 && Yb.left < Lb.right + jb.d && Yb.right > Lb.left - jb.d) Vb = Math.max(null !== (Hb = Vb) && void 0 !== Hb ? Hb : 0, Math.ceil(Lb.bottom) + jb.d / 2)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L624-L642` → after: `L571-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L571-L578) · [Before (L624-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L624-L642)

```diff
-           }
-           if (iF[4]) {
-             const FF = iF[5];
-             if (-1 !== FF.indexOf("..")) {
-               const KF = FF.split(".."),
-                 sF = parseInt(KF[0]);
-               let AF = parseInt(KF[1]),
-                 uF = IF.slice(0);
-               IF = "", isNaN(AF) && (AF = cF.indexParameters[KF[1]]);
-               for (let FF = sF; FF < AF; FF++) cF.supportsUniformBuffers || (uF = uF.replace(SF, ((FF, cF) => cF + "{X}"))), IF += uF.replace(VF, FF.toString()) + "\n"
-             } else cF.supportsUniformBuffers || (IF = IF.replace(SF, ((FF, cF) => cF + "{X}"))), IF = IF.replace(VF, FF)
-           }
-           const KF = [];
-           for (const FF of sF) {
-             const cF = FF.split(iF[0]);
-             for (let FF = 0; FF < cF.length - 1; FF++) KF.push(cF[FF]), KF.push(IF);
- ... (3 more removed lines; see GitHub link above)
+             Qb(Vb)
+           };
+         Yb();
+         const Vb = new ResizeObserver(Yb);
+         Vb.observe(bb);
+         for (const bb of Lb) Vb.observe(bb);
+         return window.addEventListener("resize", Yb), () => {
+           Vb.disconnect(), window.removeEventListener("resize", Yb)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L644-L647` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L580) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L644-L647)

```diff
-       }
-       tF.length = 0;
-       const uF = sF.join("");
-       AF ? qF(uF.toString(), cF, IF) : IF(uF)
+       }), [bb]), Lb
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L650-L668` → after: `L583-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L583-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L583-L596) · [Before (L650-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L650-L668)

```diff
-       loadFile: (FF, cF, IF, KF, sF, AF) => {
-         throw (0, kF.j)("FileTools")
-       }
-     }
-   },
-   43343: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => sF,
-       g: () => AF,
-       i: () => iF,
-       j: () => uF,
-       k: () => bF
-     });
-     var KF = IF(43351);
-     const sF = {};
- 
- ... (3 more removed lines; see GitHub link above)
+         victory: "snowballFortsHud:victory",
+         defeat: "snowballFortsHud:defeat",
+         draw: "snowballFortsHud:draw"
+       },
+       Ob = {
+         freezer: {
+           title: "snowballFortsHud:topFreezer",
+           count: "snowballFortsHud:freezes"
+         },
+         thawer: {
+           title: "snowballFortsHud:bestFriend",
+           count: "snowballFortsHud:thaws"
+         }
+       };
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L670-L673` → after: `L598-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L598-L653) · [Before (L670-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L670-L673)

```diff
-     function uF(FF, cF, IF, AF, uF, iF, bF) {
-       const oF = bF || sF.loadFile;
-       if (!oF) throw (0, KF.j)("FileTools");
-       return oF(FF, cF, IF, AF, uF, iF)
+     function Bb(bb) {
+       let {
+         toast: Lb,
+         team: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)(), Vb = function(bb) {
+         const [, Lb] = (0, Sb.useState)(0);
+         return (0, Sb.useEffect)((() => {
+           const Qb = bb ? bb.until - performance.now() : 0;
+           if (Qb <= 0) return;
+           const Yb = window.setTimeout((() => {
+             Lb((bb => bb + 1))
+           }), Qb);
+           return () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L676-L681` → after: `L656-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L656-L669) · [Before (L676-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L676-L681)

```diff
-     function iF(FF, cF, IF, KF) {
-       if (FF) return cF ? FF.IS_NDC_HALF_ZRANGE = "" : delete FF.IS_NDC_HALF_ZRANGE, IF ? FF.USE_REVERSE_DEPTHBUFFER = "" : delete FF.USE_REVERSE_DEPTHBUFFER, void(KF ? FF.USE_EXACT_SRGB_CONVERSIONS = "" : delete FF.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let FF = "";
-         return cF && (FF += "#define IS_NDC_HALF_ZRANGE"), IF && (FF && (FF += "\n"), FF += "#define USE_REVERSE_DEPTHBUFFER"), KF && (FF && (FF += "\n"), FF += "#define USE_EXACT_SRGB_CONVERSIONS"), FF
-       }
+     function hb(bb) {
+       let {
+         icon: Lb,
+         text: Qb
+       } = bb;
+       return (0, gb.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, gb.jsx)(ob, {
+           icon: Lb,
+           className: "FortsStepBadge"
+         }), (0, gb.jsx)("span", {
+           children: Qb
+         })]
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L684-L727` → after: `L748-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L748-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L748-L783) · [Before (L684-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L684-L727)

```diff
-     function bF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         KF = arguments.length > 3 ? arguments[3] : void 0;
-       switch (FF) {
-         case 3: {
-           const FF = new Int8Array(cF);
-           return KF && FF.set(new Int8Array(KF)), FF
-         }
-         case 0: {
-           const FF = new Uint8Array(cF);
-           return KF && FF.set(new Uint8Array(KF)), FF
-         }
-         case 4: {
-           const FF = "number" !== typeof cF ? new Int16Array(cF) : new Int16Array(IF ? cF / 2 : cF);
-           return KF && FF.set(new Int16Array(KF)), FF
-         }
- ... (28 more removed lines; see GitHub link above)
+     function Cb(bb) {
+       let {
+         store: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)(), [Yb, Vb] = (0, wb.h)(zb, Lb.board);
+       return Yb || 0 !== Vb.length ? (0, gb.jsxs)("div", {
+         className: "FortsStarBoard",
+         children: [Yb && (0, gb.jsxs)("div", {
+           className: "FortsStarBoardNext",
+           children: [Qb("snowballFortsHud:nextMapLabel"), (0, gb.jsx)("b", {
+             children: Yb
+           })]
+         }), Vb.length > 0 && (0, gb.jsxs)("div", {
+           className: "FortsStarBoardTitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L729-L737` → after: `L785-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L785-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L785-L796) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L729-L737)

```diff
-   },
-   43351: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => oF,
-       e: () => rF,
-       h: () => bF,
-       j: () => sF
-     });
-     const KF = {};
+     const qb = {
+         jingle: "snowballFortsHud:itemJingle",
+         reindeer: "snowballFortsHud:itemReindeer",
+         mistletoe: "snowballFortsHud:itemMistletoe",
+         scatter: "snowballFortsHud:itemScatter"
+       },
+       ub = {
+         jingle: "snowballFortsHud:itemJingleHint",
+         reindeer: "snowballFortsHud:itemReindeerHint",
+         mistletoe: "snowballFortsHud:itemMistletoeHint",
+         scatter: "snowballFortsHud:itemScatterHint"
+       };
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L740` → after: `L799-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L799-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L799-L839) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !KF[FF]) return KF[FF] = !0, `${FF} needs to be imported before as it contains a side-effect required by your code.`
+       let {
+         store: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)(), Yb = (0, wb.h)(xb, Lb.item), Vb = (0, Gb.g)(Yb.endsAt);
+       if (!Yb.item || Vb <= 0) return null;
+       const Sb = Hb[Yb.item];
+       return (0, gb.jsxs)("div", {
+         className: mb()("FortsItemChip", `Item-${Yb.item}`),
+         children: [(0, gb.jsx)(ob, {
+           icon: Yb.item,
+           className: "FortsItemBadge"
+         }), (0, gb.jsxs)("div", {
+           className: "FortsItemBody",
+           children: [(0, gb.jsxs)("div", {
+ ... (25 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L742-L752` → after: `L841-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L841-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L841-L867) · [Before (L742-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L742-L752)

```diff
-     const AF = {};
-     let uF = !1,
-       iF = 0;
- 
-     function bF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const KF = function() {
-         if ((IF || uF) && 0 === iF) {
-           const IF = `${FF}.${cF}`;
-           AF[IF] || (AF[IF] = !0, console.warn(`[Babylon.js] ${IF}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
-         }
+     const yb = (0, Sb.forwardRef)((function(bb, Lb) {
+         let {
+           item: Qb
+         } = bb;
+         const {
+           t: Yb
+         } = (0, Fb.F)(), {
+           Icon: Vb,
+           fill: Hb
+         } = Mb[Qb && Qb in Mb ? Qb : "crate"];
+         return (0, gb.jsxs)("div", {
+           ref: Lb,
+           className: "FortsMarker Kind-crate",
+           children: [(0, gb.jsx)("div", {
+             className: `FortsCrateBadge Fill-${Hb}`,
+             children: (0, gb.jsx)(Vb, {
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L758` → after: `L871-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L871-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L871-L916) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L758)

```diff
-       return !!FF && !FF.__isSideEffectStub
+       let {
+         store: Lb,
+         reticle: Qb,
+         markers: Yb
+       } = bb;
+       const Vb = (0, wb.h)(kb, Lb.round),
+         Hb = (0, wb.h)(ib, Lb.self),
+         Sb = (0, wb.h)(ab, Lb.toasts),
+         rb = (0, wb.h)(lb, Lb.markers),
+         fb = (0, wb.h)(sb, Lb.frozenBy),
+         mb = "roundEnd" === (0, wb.h)(Nb, Lb.roundEnd).wire[0],
+         Fb = "round" === Vb.wire[0] ? Vb.wire[1] : null;
+       return (0, gb.jsxs)(gb.Fragment, {
+         children: [(0, gb.jsx)(bL, {
+           wire: rb,
+           markers: Yb
+ ... (30 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L760-L770` → after: `L918-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L918-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L918-L943) · [Before (L760-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L760-L770)

```diff
- 
-     function rF(FF, cF) {
-       return {
-         get() {},
-         set(FF) {
-           Object.defineProperty(this, cF, {
-             value: FF,
-             writable: !0,
-             configurable: !0,
-             enumerable: !0
-           })
+     const Zb = (0, Sb.memo)((function(bb) {
+       let {
+         round: Lb,
+         markers: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)(), [Vb, Hb] = (0, Sb.useState)(null), rb = Ib(Vb), fb = "round" === Lb.wire[0] ? Lb.wire[5] : null;
+       if ((0, Sb.useLayoutEffect)((() => {
+           if (!Vb) return;
+           const bb = Vb.querySelector(".FortsClock"),
+             Lb = () => {
+               Qb.setTopBarBottom((null !== bb && void 0 !== bb ? bb : Vb).getBoundingClientRect().bottom), Qb.refreshRootFont()
+             };
+           Lb();
+           const Yb = new ResizeObserver(Lb);
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L772-L779` → after: `L945-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L945-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L945-L1006) · [Before (L772-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L772-L779)

```diff
-         configurable: !0,
-         enumerable: !0
-       }
-     }
-   },
-   43328: (FF, cF, IF) => {
-     function KF() {
-       return "undefined" !== typeof window
+         children: [(0, gb.jsxs)("div", {
+           className: "FortsCrest Ice",
+           children: [(0, gb.jsx)(Jb, {
+             className: "FortsCrestIcon"
+           }), (0, gb.jsx)("span", {
+             children: Yb("snowballFortsHud:ice")
+           }), "Ice" === Ab && (0, gb.jsx)("em", {
+             children: Yb("snowballFortsHud:you")
+           })]
+         }), (0, gb.jsxs)("div", {
+           className: "FortsTrack",
+           children: [(0, gb.jsx)("div", {
+             className: "FortsTrackIce",
+             style: {
+               width: `${Tb}%`
+             }
+ ... (46 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L782-L783` → after: `L1042-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1042-L1069) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L782-L783)

```diff
-     function sF() {
-       return "undefined" !== typeof navigator
+     function Rb(bb) {
+       let {
+         self: Lb
+       } = bb;
+       const {
+         frost: Qb,
+         frostMax: Yb,
+         frozenEndsAt: Vb
+       } = Lb;
+       return Qb <= 0 || 0 !== Vb ? null : (0, gb.jsxs)(gb.Fragment, {
+         children: [(0, gb.jsx)("div", {
+           className: "FortsChill",
+           style: {
+             opacity: Qb / Yb
+           }
+         }), (0, gb.jsx)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L786-L787` → after: `L1072-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1072-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1072-L1125) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L786-L787)

```diff
-     function AF() {
-       return "undefined" !== typeof document
+     function db(bb) {
+       let {
+         self: Lb,
+         frozenByName: Qb,
+         markers: Yb
+       } = bb;
+       const {
+         t: Vb
+       } = (0, Fb.F)(), Hb = (0, Gb.g)(Lb.frozenEndsAt), Sb = 0 !== Lb.frozenEndsAt && Hb > 0, rb = (0, Gb.g)(Lb.protectedEndsAt) > 0 && 0 !== Lb.protectedEndsAt;
+       return Xb("FortsStateFrozen", Sb), Sb ? (0, gb.jsxs)("div", {
+         className: mb()("FortsFrozen", {
+           Thawing: Lb.thawing
+         }),
+         children: [(0, gb.jsx)("div", {
+           className: "FortsFrost"
+         }), (0, gb.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L791-L794` → after: `L1228-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1228-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1228-L1272) · [Before (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L791-L794)

```diff
-       let cF = "",
-         IF = FF.firstChild;
-       for (; IF;) 3 === IF.nodeType && (cF += IF.textContent), IF = IF.nextSibling;
-       return cF
+       let {
+         toast: Lb,
+         className: Qb
+       } = bb;
+       const Yb = function(bb) {
+         const [, Lb] = (0, Sb.useState)(0);
+         (0, Sb.useEffect)((() => {
+           if (!bb) return;
+           const Qb = [bb.until, bb.until + LL].map((bb => window.setTimeout((() => {
+             Lb((bb => bb + 1))
+           }), Math.max(0, bb - performance.now()))));
+           return () => {
+             for (const bb of Qb) window.clearTimeout(bb)
+           }
+         }), [bb]);
+         const Qb = performance.now();
+ ... (29 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L796-L810` → after: `L1274-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1274-L1275) · [Before (L796-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L796-L810)

```diff
-     IF.d(cF, {
-       b: () => uF,
-       d: () => AF,
-       g: () => sF,
-       k: () => KF
-     })
-   },
-   43513: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => KF,
-       i: () => sF,
-       m: () => AF
-     });
-     class KF extends Error {}
-     KF._setPrototypeOf = Object.setPrototypeOf || ((FF, cF) => (FF.__proto__ = cF, FF));
+     var YL = Qb(42103),
+       VL = Qb(42185);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L812-L818` → after: `L1277-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1277-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1277-L1280) · [Before (L812-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L812-L818)

```diff
-       MeshInvalidPositionsError: 0,
-       UnsupportedTextureError: 1e3,
-       GLTFLoaderUnexpectedMagicError: 2e3,
-       SceneLoaderError: 3e3,
-       LoadFileError: 4e3,
-       RequestFileError: 4001,
-       ReadFileError: 4002
+       frozenFriend: 0,
+       crate: 1,
+       present: 2,
+       streak: 3
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L820` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1282) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L820)

```diff
-     class AF extends KF {
+     class SL {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L822-L992` → after: `L1284-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1284-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1284-L1334) · [Before (L822-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L822-L992)

```diff
-         super(FF), this.errorCode = cF, this.innerError = IF, this.name = "RuntimeError", KF._setPrototypeOf(this, AF.prototype)
-       }
-     }
-   },
-   43507: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => aF,
-       e: () => VF,
-       h: () => DF,
-       k: () => CF,
-       m: () => MF,
-       o: () => pF,
-       s: () => fF,
-       w: () => XF,
-       z: () => eF,
-       C: () => tF
- ... (155 more removed lines; see GitHub link above)
+         this.api = bb, this.localPlayerId = Lb, this.store = Qb, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = rL(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = bb => {
+           this.bar = bb ? {
+             root: bb,
+             fill: bb.querySelector(".FortsThawBarFill"),
+             seconds: bb.querySelector(".FortsThawBarSeconds")
+           } : null, this.barShownPct = -1
+         }, this.bindRoot = bb => {
+           this.root = bb, this.shownSelfFrozen = !1
+         }, this.bindArrow = bb => {
+           this.arrow = bb, this.shownArrowDeg = NaN
+         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.xJ = () => {
+           this.viewport = {
+             width: window.innerWidth,
+ ... (35 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L994-L1014` → after: `L1336-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1336-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1336-L1365) · [Before (L994-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L994-L1014)

```diff
-           eF = () => {
-             sF && sF.loadImage(AF, zF)
-           };
-         if (!SF && !pF && sF && sF.enableTexturesOffline) sF.open(eF, fF);
-         else {
-           if (-1 !== AF.indexOf("file:")) {
-             const FF = decodeURIComponent(AF.substring(5).toLowerCase());
-             if (uF.FilesToLoad[FF] && "undefined" !== typeof URL) {
-               try {
-                 let cF;
-                 try {
-                   cF = URL.createObjectURL(uF.FilesToLoad[FF])
-                 } catch (DF) {
-                   cF = URL.createObjectURL(uF.FilesToLoad[FF])
-                 }
-                 zF.src = cF, kF = !0
- ... (5 more removed lines; see GitHub link above)
+           Vb = this.api.checkValid(this.localPlayerId) ? this.api.KJ(this.localPlayerId) : null,
+           Hb = performance.now(),
+           Sb = this.store.self.frozenEndsAt > Hb;
+         this.root && Sb !== this.shownSelfFrozen && (this.shownSelfFrozen = Sb, this.root.classList.toggle("SelfFrozen", Sb)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((bb => {
+           let [Lb] = bb;
+           return "frozenFriend" === Lb
+         })).length));
+         let rb = -1;
+         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
+         const fb = (this.touch ? 3 : 2.5) * this.rootFontPx,
+           mb = this.store.markers.map(((bb, Lb) => Lb)).sort(((bb, Lb) => {
+             var Qb, Yb;
+             return (null !== (Qb = HL[this.store.markers[bb][0]]) && void 0 !== Qb ? Qb : 9) - (null !== (Yb = HL[this.store.markers[Lb][0]]) && void 0 !== Yb ? Yb : 9)
+           }));
+         for (const Ab of mb) {
+           const [Lb, mb, Fb, wb, Xb, Gb] = this.store.markers[Ab], Tb = this.markers.get(Ab);
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1016-L1056` → after: `L1367-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1367-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1367-L1372) · [Before (L1016-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1016-L1056)

```diff
-           fF()
-         }
-         return zF
-       },
-       fF = (FF, cF, IF, KF, sF) => {
-         const uF = new FileReader,
-           iF = {
-             onCompleteObservable: new AF.c,
-             abort: () => uF.abort()
-           };
-         return uF.onloadend = () => iF.onCompleteObservable.notifyObservers(iF), sF && (uF.onerror = () => {
-           sF(new SF(`Unable to read ${FF.name}`, FF))
-         }), uF.onload = FF => {
-           cF(FF.target.result)
-         }, IF && (uF.onprogress = IF), KF ? uF.readAsArrayBuffer(FF) : uF.readAsText(FF), iF
-       },
- ... (25 more removed lines; see GitHub link above)
+           lb || this.spreadOnScreen(ab);
+           const Nb = !lb && Math.hypot((ab.x - 50) / 100 * this.viewport.width, (ab.y - 50) / 100 * this.viewport.height) < fb;
+           if (this.showFlags(Ab, Tb.marker, lb, Nb), (0, YL.d)(Tb.marker, Math.round(100 * ab.x) / 100, Math.round(100 * ab.y) / 100), "frozenFriend" === Lb) {
+             const Lb = Vb && !Sb ? Math.hypot(Vb[0] - mb, Vb[2] - wb) : 1 / 0,
+               Qb = this.runThaw(Ab, Tb, Lb <= Yb, Xb, Gb, Hb);
+             Lb <= Yb && (rb = Math.max(rb, Qb)), this.drawRing(Ab, bb, mb, Fb, wb, Lb)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1062-L1140` → after: `L1375-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1375-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1375-L1399) · [Before (L1062-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1062-L1140)

```diff
-         return eF(rF, ((FF, IF) => {
-           cF(FF, IF?.responseURL, IF?.getResponseHeader("content-type"))
-         }), IF, KF, sF, bF ? FF => {
-           bF(FF.request, new BF(FF.message, FF.request))
-         } : void 0, oF)
-       },
-       eF = (FF, cF, IF, uF, iF, bF, rF) => {
-         null !== uF && (uF ?? (uF = oF.e.LastCreatedScene?.offlineProvider)), FF = VF.CleanUrl(FF), FF = VF.PreprocessUrl(FF);
-         const GF = VF.BaseUrl + FF;
-         let QF = !1;
-         const YF = {
-             onCompleteObservable: new AF.c,
-             abort: () => QF = !0
-           },
-           zF = () => {
-             let FF, AF = new KF.d,
- ... (63 more removed lines; see GitHub link above)
+         this.showBar(rb), this.turnArrow(bb.cameraHeading)
+       }
+       dispose() {
+         window.removeEventListener("resize", this.xJ), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       }
+       runThaw(bb, Lb, Qb, Yb, Hb, Sb) {
+         let rb = this.thaw.get(bb);
+         rb || (rb = {
+           shownPct: 0,
+           enteredAt: 0,
+           inRange: !1,
+           seconds: ""
+         }, this.thaw.set(bb, rb)), Qb && !rb.inRange && (rb.enteredAt = Sb);
+         let fb = 0;
+         var mb;
+         (Hb && (fb = Yb + (Sb - this.store.markersAt) / Vb * 100), Qb && (fb = Math.max(fb, (Sb - rb.enteredAt) / Vb * 100)), fb = Qb || Hb ? Math.min(100, Math.max(fb, rb.shownPct)) : 0, Qb !== rb.inRange && (rb.inRange = Qb, Lb.marker.classList.toggle("InRange", Qb)), Math.roun … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1142-L1217` → after: `L1401-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1401-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1401-L1408) · [Before (L1142-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1142-L1217)

```diff
-           match: cF,
-           type: IF
-         } = xF(FF);
-         if (cF) return IF || void 0;
-         const KF = FF.lastIndexOf(".");
-         switch (FF.substring(KF + 1).toLowerCase()) {
-           case "glb":
-             return "model/gltf-binary";
-           case "bin":
-             return "application/octet-stream";
-           case "sZ":
-             return "model/gltf+json";
-           case "jpg":
-           case "jpeg":
-             return "image/jpeg";
-           case "png":
- ... (60 more removed lines; see GitHub link above)
+           width: Lb,
+           height: Qb
+         } = this.viewport;
+         for (let Yb = 0; Yb < 4; Yb++) {
+           const Yb = this.screenPlaced.find((Yb => Math.hypot((Yb.x - bb.x) / 100 * Lb, (Yb.y - bb.y) / 100 * Qb) < 52));
+           if (!Yb) break;
+           const Vb = bb.x >= Yb.x ? 1 : -1;
+           bb.x = Math.max(2, Math.min(98, Yb.x + Vb * (60 / Lb) * 100))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1219-L1224` → after: `L1410-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1410-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1410-L1422) · [Before (L1219-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1219-L1224)

```diff
-       }), Object.defineProperty(PF, "PreprocessUrl", {
-         get: function() {
-           return IF.PreprocessUrl
-         },
-         set: function(FF) {
-           IF.PreprocessUrl = FF
+         this.screenPlaced.push({
+           x: bb.x,
+           y: bb.y
+         })
+       }
+       spreadOnEdge(bb) {
+         const {
+           width: Lb,
+           height: Qb
+         } = this.viewport, Yb = Math.abs(bb.x - 50) / 100 >= Math.abs(bb.y - 50) / 100 - .001 && (bb.x < 10 || bb.x > 90);
+         for (let Vb = 0; Vb < 6; Vb++) {
+           if (!this.edgePlaced.some((Yb => Math.hypot((Yb.x - bb.x) / 100 * Lb, (Yb.y - bb.y) / 100 * Qb) < 48))) break;
+           Yb ? bb.y = Math.min(90, bb.y + 48 / Qb * 100) : bb.x = Math.min(90, bb.x + 48 / Lb * 100)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1226-L1231` → after: `L1424-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1424-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1424-L1457) · [Before (L1226-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1226-L1231)

```diff
-       }), Object.defineProperty(PF, "CorsBehavior", {
-         get: function() {
-           return IF.CorsBehavior
-         },
-         set: function(FF) {
-           IF.CorsBehavior = FF
+         this.edgePlaced.push({
+           x: bb.x,
+           y: bb.y
+         })
+       }
+       showBar(bb) {
+         var Lb;
+         if (!this.bar) return;
+         const Qb = Math.round(bb);
+         if (Qb === this.barShownPct) return;
+         const Yb = Qb >= 0;
+         if (Yb !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Yb), this.barShownPct = Qb, Qb < 0) return;
+         null === (Lb = this.bar.fill) || void 0 === Lb || Lb.style.setProperty("transform", `scaleX(${Qb/100})`);
+         const Vb = fL(bb);
+         this.bar.seconds && Vb !== this.barSeconds && (this.barSeconds = Vb, this.bar.seconds.textContent = Vb)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1233-L1258` → after: `L1459-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1459-L1460) · [Before (L1233-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1233-L1258)

```diff
-       })
-     };
-     let dF = !1;
- 
-     function XF() {
-       dF || (dF = !0, TF(aF, qF, VF, CF, LF, MF, pF, fF, eF, tF), rF.e.loadFile = MF, rF.e.loadImage = pF, GF.k.loadFile = MF)
-     }
-   },
-   43529: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => iF,
-       g: () => AF,
-       j: () => uF
-     });
-     let KF = null;
- 
- ... (10 more removed lines; see GitHub link above)
+         if ((null === (rb = fb.paths[0]) || void 0 === rb ? void 0 : rb.getAttribute("d")) !== Ab)
+           for (const Yb of fb.paths) Yb.setAttribute("d", Ab)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1260-L1267` → after: `L1462-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1462-L1467) · [Before (L1260-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1260-L1267)

```diff
-       const uF = new Uint32Array(2048),
-         iF = new Uint32Array(64),
-         bF = new Uint32Array(64);
-       for (let KF = 1; KF < 1024; ++KF) {
-         let FF = KF << 13,
-           cF = 0;
-         for (; 0 === (8388608 & FF);) FF <<= 1, cF -= 8388608;
-         FF &= -8388609, cF += 947912704, uF[KF] = FF | cF
+       turnArrow(bb) {
+         const [Lb, Qb, Yb] = this.store.frozenBy;
+         if (!this.arrow || !Lb || !this.api.checkValid(this.localPlayerId)) return;
+         const Vb = this.api.KJ(this.localPlayerId),
+           Hb = Math.round(180 * (Math.atan2(Qb - Vb[0], Yb - Vb[2]) - bb) / Math.PI);
+         Hb !== this.shownArrowDeg && (this.shownArrowDeg = Hb, this.arrow.style.transform = `rotate(${Hb}deg)`)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1299-L1330` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1470-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1470-L1472) · [Before (L1299-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1299-L1330)

```diff
-   },
-   43518: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => AF,
-       h: () => sF,
-       k: () => KF
-     });
-     const KF = FF => {
-         const cF = ArrayBuffer.isView(FF) ? new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength) : new Uint8Array(FF);
-         return "function" === typeof cF.toBase64 ? cF.toBase64() : function(FF) {
-           const cF = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
-           let IF, KF, sF, AF, uF, iF, bF, oF = "",
-             rF = 0;
-           for (; rF < FF.length;) IF = FF[rF++], KF = rF < FF.length ? FF[rF++] : Number.NaN, sF = rF < FF.length ? FF[rF++] : Number.NaN, AF = IF >> 2, uF = (3 & IF) << 4 | KF >> 4, iF = (15 & KF) << 2 | sF >> 6, bF = 63 & sF, isNaN(KF) ? iF = bF = 64 : isNaN(sF) && (bF = 64), o … [truncated]
-           return oF
-         }(cF)
- ... (16 more removed lines; see GitHub link above)
+     const rL = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       fL = bb => `${Math.max(0,(100-bb)/100*1.5).toFixed(1)}s`,
+       mL = "FortsHudActive";
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1332-L1337` → after: `L1474-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1474-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1474-L1516) · [Before (L1332-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1332-L1337)

```diff
-       static SetImmediate(FF) {
-         0 === KF.length && setTimeout((() => {
-           const FF = KF;
-           KF = [];
-           for (const cF of FF) cF()
-         }), 1), KF.push(FF)
+       constructor(bb, Lb, Qb) {
+         this.api = bb, this.localPlayerId = Lb, this.store = Qb, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = bb => {
+           this.element = bb, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, this.bindFrost = bb => {
+           this.frostElement = bb
+         }, document.body.classList.add(mL)
+       }
+       frame() {
+         const bb = this.element;
+         if (!bb) return;
+         const Lb = performance.now(),
+           {
+             reloadEndsAt: Qb,
+             reloadMs: Yb,
+             frozenEndsAt: Vb
+           } = this.store.self,
+ ... (27 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1339-L1345` → after: `L1518-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1518-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1518-L1526) · [Before (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1339-L1345)

```diff
-     }
- 
-     function AF(FF, cF, IF) {
-       try {
-         if (FF()) return cF(), !0
-       } catch (KF) {
-         return IF?.(KF), !0
+       dispose() {
+         for (const bb of this.timers.values()) window.clearTimeout(bb);
+         document.body.classList.remove(mL), this.element = null
+       }
+       flash(bb, Lb) {
+         const Qb = this.element;
+         Qb && (Qb.classList.remove(bb), Qb.offsetWidth, Qb.classList.add(bb), window.clearTimeout(this.timers.get(bb)), this.timers.set(bb, window.setTimeout((() => {
+           Qb.classList.remove(bb)
+         }), Lb)))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1359-L1363` → after: `L1529-L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1529-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1529-L1542) · [Before (L1359-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1359-L1363)

```diff
-   },
-   43511: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => KF
-     });
+     var FL = Qb(3524),
+       wL = Qb(111);
+     const XL = [22, 7, 22],
+       GL = [6, 8],
+       TL = .35,
+       kL = 1 / .6,
+       iL = {
+         light: 30,
+         heavy: 120
+       },
+       aL = {
+         light: 12,
+         heavy: 50
+       };
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1365-L1375` → after: `L1544-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1544-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1544-L1600) · [Before (L1365-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1365-L1375)

```diff
-       constructor() {
-         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
-       }
-       static get IsCustomRequestAvailable() {
-         return Object.keys(KF.CustomRequestHeaders).length > 0 || KF.CustomRequestModifiers.length > 0
-       }
-       static _CleanUrl(FF) {
-         return FF = (FF = FF.replace("file:http:", "http:")).replace("file:https:", "https:")
-       }
-       static _ShouldSkipRequestModifications(FF) {
-         return KF.SkipRequestModificationForBabylonCDN && (FF.includes("preview.babylonjs.com") || FF.includes("cdn.babylonjs.com"))
+       constructor(bb) {
+         this.store = bb, this.tier = (0, wL.isMobile)() ? aL : iL, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
+       }
+       onAfterRender(bb, Lb) {
+         var Qb;
+         const Yb = performance.now(),
+           Vb = 0 === this.lastMs ? 0 : Math.min(Yb - this.lastMs, 250) / 1e3;
+         this.lastMs = Yb;
+         const Hb = this.perS();
+         if (Hb <= 0 || !bb.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + Hb * Vb, Hb / 4);
+         const Sb = Math.floor(this.budget);
+         if (Sb < 1) return;
+         this.budget -= Sb, this.at[0] = Lb[0], this.at[1] = Lb[1] + 10, this.at[2] = Lb[2];
+         const rb = null !== (Qb = this.system) && void 0 !== Qb ? Qb : this.create(bb);
+         rb.moveTo(this.at, XL), rb.emit(Sb)
+ ... (41 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1377-L1401` → after: `L1602-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1602-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1602-L1612) · [Before (L1377-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1377-L1401)

```diff
-       static _CollectCustomizations(FF) {
-         const cF = {
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (KF._ShouldSkipRequestModifications(FF)) return {
-           url: FF,
-           headers: cF
-         };
-         for (const sF in KF.CustomRequestHeaders) {
-           const FF = KF.CustomRequestHeaders[sF];
-           FF && (cF[sF] = FF)
-         }
-         const IF = {
-           setRequestHeader: (FF, IF) => {
-             cF[FF] = IF
-           }
- ... (9 more removed lines; see GitHub link above)
+     }
+     class NL {
+       constructor(bb) {
+         this.api = bb, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
+       }
+       add(bb, Lb, Qb) {
+         const Yb = document.createElement("div");
+         Yb.className = Qb ? "FortsSplat Froze" : "FortsSplat", Yb.hidden = !0;
+         for (let Vb = 0; Vb < 8; Vb++) {
+           const bb = document.createElement("i");
+           bb.style.rotate = 45 * Vb + "deg", Yb.append(bb)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1403-L1416` → after: `L1614-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1614-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1614-L1616) · [Before (L1403-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1403-L1416)

```diff
-       }
-       static async FetchAsync(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const IF = cF.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: sF,
-             headers: AF
-           } = KF._CollectCustomizations(KF._CleanUrl(FF), cF.headers ?? {});
-           return await fetch(sF, {
-             method: IF,
-             headers: AF,
-             body: cF.body ?? void 0
-           })
+         if (Qb) {
+           const bb = document.createElement("b");
+           bb.textContent = "FROZEN!", Yb.append(bb)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1418-L1439` → after: `L1618-L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1618-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1618-L1634) · [Before (L1418-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1418-L1439)

```diff
-         return await new Promise(((sF, AF) => {
-           const uF = new KF;
-           uF.responseType = "arraybuffer", uF.addEventListener("readystatechange", (() => {
-             if (4 === uF.readyState)
-               if (uF.status >= 200 && uF.status < 300) {
-                 const FF = "undefined" !== typeof Headers ? new Headers : void 0,
-                   cF = uF.getResponseHeader("Content-Type");
-                 cF && FF && FF.set("Content-Type", cF), "undefined" !== typeof Response ? sF(new Response(uF.response, {
-                   status: uF.status,
-                   statusText: uF.statusText,
-                   headers: FF
-                 })) : sF({
-                   ok: !0,
-                   status: uF.status,
-                   statusText: uF.statusText,
-                   headers: {
- ... (6 more removed lines; see GitHub link above)
+         this.root.append(Yb), this.splats.push({
+           element: Yb,
+           victimId: bb,
+           feet: Lb,
+           until: performance.now() + (Qb ? 800 : 450)
+         })
+       }
+       frame(bb) {
+         if (0 === this.splats.length) return;
+         const Lb = performance.now();
+         this.splats = this.splats.filter((Qb => {
+           var Yb;
+           if (Lb >= Qb.until) return Qb.element.remove(), !1;
+           const Vb = null !== (Yb = this.api.getPositionView(Qb.victimId)) && void 0 !== Yb ? Yb : Qb.feet;
+           this.target[0] = Vb[0], this.target[1] = Vb[1] + 1.1, this.target[2] = Vb[2];
+           const Hb = bb.projectWorldPosToViewport(this.target);
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1442-L1464` → after: `L1637-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1637-L1638) · [Before (L1442-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1442-L1464)

```diff
-       get requestURL() {
-         return this._requestURL
-       }
-       get onprogress() {
-         return this._xhr.onprogress
-       }
-       set onprogress(FF) {
-         this._xhr.onprogress = FF
-       }
-       get readyState() {
-         return this._xhr.readyState
-       }
-       get status() {
-         return this._xhr.status
-       }
-       get statusText() {
- ... (7 more removed lines; see GitHub link above)
+       dispose() {
+         this.root.remove(), this.splats = []
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1466-L1505` → after: `L1640-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1640-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/315.js#L1640-L1704) · [Before (L1466-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/315.js#L1466-L1505)

```diff
-       get responseText() {
-         return this._xhr.responseText
-       }
-       get responseType() {
-         return this._xhr.responseType
-       }
-       set responseType(FF) {
-         this._xhr.responseType = FF
-       }
-       get timeout() {
-         return this._xhr.timeout
-       }
-       set timeout(FF) {
-         this._xhr.timeout = FF
-       }
-       addEventListener(FF, cF, IF) {
- ... (24 more removed lines; see GitHub link above)
+     }
+     const sL = function(bb, Lb, Qb, Yb) {
+       let {
+         localPlayerId: Vb
+       } = Yb;
+       const Hb = new Pb;
+       let fb = null,
+         mb = null,
+         Ab = null;
+       const Fb = new lL(Hb);
+       let wb = null,
+         Xb = null;
+       return {
+         onCreate: bb => {
+           wb = bb, fb = new AL(bb, Vb, Hb), mb = new SL(bb, Vb, Hb), Ab = new NL(bb), Xb = (0, rb.J)((0, Sb.createElement)(Ub, {
+             store: Hb,
+ ... (49 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L24` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L4) · [Before (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L24)

```diff
-   43566: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => AF
-     });
-     var KF = IF(41720),
-       sF = IF(40111);
-     class AF {
-       static Instantiate(FF) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[FF]) return this.RegisteredExternalClasses[FF];
-         const cF = (0, sF.e)(FF);
-         if (cF) return cF;
-         KF.e.Warn(FF + " not found, you may have missed an import.");
-         const IF = FF.split(".");
-         let AF = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let KF = 0, sF = IF.length; KF < sF; KF++) AF = AF[IF[KF]];
-         return "function" !== typeof AF ? null : AF
- ... (5 more removed lines; see GitHub link above)
+   43670: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L28-L46` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L9) · [Before (L28-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L28-L46)

```diff
-     var KF = IF(43328);
-     class sF {
-       static get Now() {
-         return (0, KF.k)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
-       }
-     }
-   },
-   43402: (FF, cF, IF) => {
-     function KF(FF) {
-       let cF = 1;
-       do {
-         cF *= 2
-       } while (cF < FF);
-       return cF === FF
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     var Yb = Qb(6334);
+     const Vb = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L49-L51` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L12-L18) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L49-L51)

```diff
-       const cF = uF(FF),
-         IF = iF(FF);
-       return cF - FF > FF - IF ? IF : cF
+       return new Promise(((Lb, Qb) => {
+         bb.onsuccess = () => {
+           Lb(bb.result)
+         }, bb.onerror = () => {
+           Qb(bb.error)
+         }
+       }))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L55` → after: `L22-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L22-L31) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L55)

```diff
-       return FF--, FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, FF |= FF >> 16, ++FF
+       return new Promise(((Lb, Qb) => {
+         bb.oncomplete = () => {
+           Lb()
+         }, bb.onerror = () => {
+           Qb(bb.error)
+         }, bb.onabort = () => {
+           var Lb;
+           Qb(null !== (Lb = bb.error) && void 0 !== Lb ? Lb : new Error("IndexedDB transaction aborted"))
+         }
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L59` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L35) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L59)

```diff
-       return FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, (FF |= FF >> 16) - (FF >> 1)
+       return IDBKeyRange.bound([bb], [bb, []])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L63-L74` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L39) · [Before (L63-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L63-L74)

```diff
-       let IF;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           IF = iF(FF);
-           break;
-         case 2:
-           IF = AF(FF);
-           break;
-         default:
-           IF = uF(FF)
-       }
-       return Math.min(IF, cF)
+       return IDBKeyRange.bound([bb, Lb], [bb, Lb, []])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L105-L106` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L42-L43) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L105-L106)

```diff
-       static get BaseUrl() {
-         return kF.e.BaseUrl
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L108-L109` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L45-L46) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L108-L109)

```diff
-       static set BaseUrl(FF) {
-         kF.e.BaseUrl = FF
+       get working() {
+         return !this.failed
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L111-L197` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L48-L53) · [Before (L111-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L111-L197)

```diff
-       static get CleanUrl() {
-         return kF.e.CleanUrl
-       }
-       static set CleanUrl(FF) {
-         kF.e.CleanUrl = FF
-       }
-       static IsAbsoluteUrl(FF) {
-         return 0 === FF.indexOf("//") || -1 !== FF.indexOf("://") && (-1 !== FF.indexOf(".") && (-1 !== FF.indexOf("/") && (!(FF.indexOf(":") > FF.indexOf("/")) && (FF.indexOf("://") < FF.indexOf(".") || (0 === FF.indexOf("data:") || 0 === FF.indexOf("blob:"))))))
-       }
-       static set ScriptBaseUrl(FF) {
-         kF.e.ScriptBaseUrl = FF
-       }
-       static get ScriptBaseUrl() {
-         return kF.e.ScriptBaseUrl
-       }
-       static set CDNBaseUrl(FF) {
- ... (71 more removed lines; see GitHub link above)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L199-L203` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L55-L58) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L199-L203)

```diff
-       static SmoothAngleChange(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const KF = this.ToRadians(FF),
-           sF = this.ToRadians(cF);
-         return this.ToDegrees(Math.atan2((1 - IF) * Math.sin(sF) + IF * Math.sin(KF), (1 - IF) * Math.cos(sF) + IF * Math.cos(KF)))
+       putRecording(bb) {
+         this.write(["recordings"], (Lb => {
+           Lb.objectStore("recordings").put(bb)
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L205-L206` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L60-L67) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L205-L206)

```diff
-       static MakeArray(FF, cF) {
-         return !0 === cF || void 0 !== FF && null != FF ? Array.isArray(FF) ? FF : [FF] : null
+       putVideoSequence(bb, Lb, Qb) {
+         this.write(["recordings", "videoSequences"], (Yb => {
+           Yb.objectStore("recordings").put(bb), Yb.objectStore("videoSequences").put({
+             recordingId: bb.recordingId,
+             segmentId: Lb,
+             sequence: Qb
+           })
+         }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L208-L209` → after: `L69-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L69-L74) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L208-L209)

```diff
-       static GetPointerPrefix(FF) {
-         return (0, AF.k)() && !window.PointerEvent ? "mouse" : "pointer"
+       appendVideo(bb, Lb) {
+         this.write(["videoHeaders", "videoChunks"], (Qb => {
+           Qb.objectStore("videoHeaders").put(bb);
+           const Yb = Qb.objectStore("videoChunks");
+           for (const bb of Lb) Yb.put(bb)
+         }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L211-L212` → after: `L76-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L76-L85) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L211-L212)

```diff
-       static SetCorsBehavior(FF, cF) {
-         (0, kF.C)(FF, cF)
+       putVideoProgress(bb, Lb) {
+         this.write(["videoProgress", "videoChunks"], (Qb => {
+           if (Qb.objectStore("videoProgress").put(bb), Lb > 0) {
+             const {
+               recordingId: Yb,
+               segmentId: Vb
+             } = bb;
+             Qb.objectStore("videoChunks").delete(IDBKeyRange.bound([Yb, Vb, 0], [Yb, Vb, Lb], !1, !0))
+           }
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L214-L215` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L87-L90) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L214-L215)

```diff
-       static SetReferrerPolicyBehavior(FF, cF) {
-         cF.referrerPolicy = FF
+       removeVideoChunks(bb, Lb) {
+         this.write(["videoChunks"], (Qb => {
+           Qb.objectStore("videoChunks").delete(fb(bb, Lb))
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L217-L218` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L92-L95) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L217-L218)

```diff
-       static get PreprocessUrl() {
-         return kF.e.PreprocessUrl
+       removeVideo(bb, Lb) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Qb => {
+           Qb.objectStore("videoHeaders").delete([bb, Lb]), Qb.objectStore("videoChunks").delete(fb(bb, Lb)), Qb.objectStore("videoSequences").delete([bb, Lb]), Qb.objectStore("videoProgress").delete([bb, Lb])
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L220-L221` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L97-L100) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L220-L221)

```diff
-       static set PreprocessUrl(FF) {
-         kF.e.PreprocessUrl = FF
+       putTelemetry(bb) {
+         this.write(["telemetry"], (Lb => {
+           Lb.objectStore("telemetry").put(bb)
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L223-L224` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L102-L105) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L223-L224)

```diff
-       static LoadImage(FF, cF, IF, KF, sF, AF) {
-         return (0, kF.o)(FF, cF, IF, KF, sF, AF)
+       removeTelemetry(bb, Lb) {
+         this.write(["telemetry"], (Qb => {
+           Qb.objectStore("telemetry").delete([bb, Lb])
+         }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L226-L227` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L107-L110) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L226-L227)

```diff
-       static LoadFile(FF, cF, IF, KF, sF, AF) {
-         return (0, kF.m)(FF, cF, IF, KF, sF, AF)
+       putDom(bb) {
+         this.write(["dom"], (Lb => {
+           Lb.objectStore("dom").put(bb)
+         }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L229-L235` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L112-L117) · [Before (L229-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L229-L235)

```diff
-       static async LoadFileAsync(FF) {
-         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return await new Promise(((IF, KF) => {
-           (0, kF.m)(FF, (FF => {
-             IF(FF)
-           }), void 0, void 0, cF, ((FF, cF) => {
-             KF(cF)
+       queueDom(bb, Lb, Qb) {
+         this.write(["recordings", "dom", "domTail"], (Yb => {
+           Yb.objectStore("recordings").put(bb), Yb.objectStore("dom").put(Lb), Yb.objectStore("domTail").delete(fb(Lb.recordingId, Qb))
+         }), (Yb => {
+           console.warn(`Session replay couldn't journal page recording chunk ${Lb.sequence}; a closing tab may lose it.`, Yb), this.write(["recordings", "domTail"], (Yb => {
+             Yb.objectStore("recordings").put(bb), Yb.objectStore("domTail").delete(fb(Lb.recordingId, Qb))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L239-L245` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L121-L124) · [Before (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L239-L245)

```diff
-       static GetAssetUrl(FF) {
-         if (!FF) return "";
-         if (KF.AssetBaseUrl && FF.startsWith(KF._DefaultAssetsUrl)) {
-           const cF = KF.AssetBaseUrl.endsWith("/") ? KF.AssetBaseUrl.slice(0, -1) : KF.AssetBaseUrl;
-           return FF.replace(KF._DefaultAssetsUrl, cF)
-         }
-         return FF
+       putDomTail(bb) {
+         this.tailRecordings.add(bb.recordingId), this.write(["domTail"], (Lb => {
+           Lb.objectStore("domTail").put(bb)
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L247-L257` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L126-L129) · [Before (L247-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L247-L257)

```diff
-       static GetBabylonScriptURL(FF, cF) {
-         if (!FF) return "";
-         if (FF.startsWith(KF._DefaultCdnUrl))
-           if (KF.ScriptBaseUrl) {
-             const cF = KF.ScriptBaseUrl.endsWith("/") ? KF.ScriptBaseUrl.slice(0, -1) : KF.ScriptBaseUrl;
-             FF = FF.replace(KF._DefaultCdnUrl, cF)
-           } else if (KF._CdnVersion) {
-           const cF = `${KF._DefaultCdnUrl}/v${KF._CdnVersion}`;
-           FF.startsWith(cF) || (FF = FF.replace(KF._DefaultCdnUrl, cF))
-         }
-         return FF = KF.ScriptPreprocessUrl(FF), cF && !KF.IsAbsoluteUrl(FF) && (FF = KF.GetAbsoluteUrl(FF)), FF
+       removeDomTail(bb, Lb) {
+         this.write(["domTail"], (Qb => {
+           Qb.objectStore("domTail").delete(fb(bb, Lb))
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L259-L260` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L131-L134) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L259-L260)

```diff
-       static LoadBabylonScript(FF, cF, IF, sF) {
-         FF = KF.GetBabylonScriptURL(FF), KF.LoadScript(FF, cF, IF)
+       removeDom(bb, Lb) {
+         this.write(["dom"], (Qb => {
+           Qb.objectStore("dom").delete([bb, Lb])
+         }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L262-L263` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L136-L139) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L262-L263)

```diff
-       static async LoadBabylonScriptAsync(FF) {
-         return FF = KF.GetBabylonScriptURL(FF), await KF.LoadScriptAsync(FF)
+       putTimeline(bb) {
+         this.write(["timeline"], (Lb => {
+           Lb.objectStore("timeline").put(bb)
+         }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L265-L275` → after: `L141-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L141-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L141-L168) · [Before (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L265-L275)

```diff
-       static _LoadScriptNative(FF, cF, IF, sF) {
-         if (_native) {
-           if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
-             const FF = "Loading a script as an ES module is not supported in Babylon Native";
-             return void IF?.(FF, new Error(FF))
-           }
-           KF.LoadFile(FF, (FF => {
-             try {
-               Function(FF).apply(null), cF && cF()
-             } catch (KF) {
-               IF && IF("LoadScript Error", KF)
+       removeTimeline(bb, Lb) {
+         0 !== Lb.length && this.write(["timeline"], (Qb => {
+           const Yb = Qb.objectStore("timeline");
+           for (const Vb of Lb) Yb.delete([bb, Vb])
+         }))
+       }
+       async listRecordings() {
+         const bb = await this.open();
+         return await Hb(bb.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       }
+       async read(bb) {
+         const Lb = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           Qb = rb(bb.recordingId),
+           Yb = bb => Hb(Lb.objectStore(bb).getAll(Qb)),
+           [Vb, Sb, fb, mb, Ab, Fb, wb, Xb] = await Promise.all([Yb("videoHeaders"), Yb("videoChunks"), Yb("videoSequences"), Yb("videoProgress"), Yb("telemetry"), Yb("dom"), Yb("domTail"), Yb("timeline")]);
+         return {
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L282-L284` → after: `L173-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L173-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L173-L197) · [Before (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L282-L284)

```diff
-       static _LoadScriptWeb(FF, cF, IF, KF) {
-         let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
+       async deleteRecording(bb) {
+         const Lb = (await this.open()).transaction([...Vb], "readwrite");
+         Lb.objectStore("recordings").delete(bb);
+         for (const Qb of Vb.slice(1)) Lb.objectStore(Qb).delete(rb(bb));
+         await Sb(Lb)
+       }
+       async forgetSent(bb, Lb) {
+         const Qb = (await this.open()).transaction([...Vb], "readwrite"),
+           {
+             recordingId: Yb
+           } = bb;
+         Qb.objectStore("recordings").put(bb);
+         for (const Vb of Lb.videoSegmentIds) Qb.objectStore("videoHeaders").delete([Yb, Vb]), Qb.objectStore("videoChunks").delete(fb(Yb, Vb)), Qb.objectStore("videoSequences").delete([Yb, Vb]), Qb.objectStore("videoProgress").delete([Yb, Vb]);
+         for (const Vb of Lb.telemetrySequences) Qb.objectStore("telemetry").delete([Yb, Vb]);
+         for (const Vb of Lb.domSequences) Qb.objectStore("dom").delete([Yb, Vb]);
+         for (const Vb of Lb.domTailChunks) Qb.objectStore("domTail").delete(fb(Yb, Vb));
+ ... (9 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L286` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L199-L201) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L286)

```diff
-             importScripts(FF), cF && cF()
+             var Vb;
+             const Hb = Yb.transaction(bb, "readwrite");
+             Lb(Hb), null === (Vb = Hb.commit) || void 0 === Vb || Vb.call(Hb), Sb(Hb).catch(Qb)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L288` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L203) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L288)

```diff
-             IF?.(`Unable to load script '${FF}' in worker`, bF)
+             Qb(Hb)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L290-L385` → after: `L205-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L205-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L205-L222) · [Before (L290-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L290-L385)

```diff
-           return
-         }
-         if (!(0, AF.k)()) return void IF?.(`Cannot load script '${FF}' outside of a window or a worker`);
-         const uF = document.getElementsByTagName("head")[0],
-           iF = document.createElement("script");
-         sF ? (iF.setAttribute("type", "module"), iF.innerText = FF) : (iF.setAttribute("type", "text/javascript"), iF.setAttribute("src", FF)), KF && (iF.id = KF), iF.onload = () => {
-           cF && cF()
-         }, iF.onerror = cF => {
-           IF && IF(`Unable to load script '${FF}'`, cF)
-         }, uF.appendChild(iF)
-       }
-       static async LoadScriptAsync(FF, cF) {
-         return await new Promise(((IF, KF) => {
-           this.LoadScript(FF, (() => {
-             IF()
-           }), ((FF, cF) => {
- ... (80 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(Yb, (bb => {
+           this.fail(bb)
+         })) : Yb(this.db)
+       }
+       fail(bb) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", bb), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const bb = bb => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", bb)
+         };
+         try {
+           const Lb = this.db.transaction(["domTail"], "readwrite");
+           for (const bb of this.tailRecordings) Lb.objectStore("domTail").delete(rb(bb));
+ ... (2 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L406-L423` → after: `L226-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L226-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L226-L260) · [Before (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L406-L423)

```diff
-       static EncodeScreenshotCanvasData(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           sF = arguments.length > 3 ? arguments[3] : void 0,
-           AF = arguments.length > 4 ? arguments[4] : void 0;
-         if ("string" !== typeof sF && cF) {
-           if (cF) {
-             if (KF._IsOffScreenCanvas(FF)) return void FF.convertToBlob({
-               type: IF,
-               quality: AF
-             }).then((FF => {
-               const IF = new FileReader;
-               IF.readAsDataURL(FF), IF.onloadend = () => {
-                 const FF = IF.result;
-                 cF(FF)
-               }
-             }));
- ... (2 more removed lines; see GitHub link above)
+       open() {
+         return this.opening ??= new Promise(((bb, Lb) => {
+           const Qb = indexedDB.open(Yb.i, 5);
+           Qb.onupgradeneeded = bb => {
+             const Lb = Qb.result;
+             bb.oldVersion < 1 && (Lb.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), Lb.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), Lb.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), Lb.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), Lb.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), bb.oldVersion < 2 && Lb.createObjectStore("videoProgress", {
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L425-L435` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L262) · [Before (L425-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L425-L435)

```diff
-         } else this.ToBlob(FF, (function(FF) {
-           FF && KF.DownloadBlob(FF, sF), cF && cF("")
-         }), IF, AF)
-       }
-       static Download(FF, cF) {
-         if ("undefined" === typeof URL) return;
-         const IF = window.URL.createObjectURL(FF),
-           KF = document.createElement("a");
-         document.body.appendChild(KF), KF.style.display = "none", KF.href = IF, KF.download = cF, KF.addEventListener("click", (() => {
-           KF.parentElement && KF.parentElement.removeChild(KF)
-         })), KF.click(), window.URL.revokeObjectURL(IF)
+         })), this.opening
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L437-L441` → after: `L264-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L264-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L264-L309) · [Before (L437-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L437-L441)

```diff
-       static BackCompatCameraNoPreventDefault(FF) {
-         return "boolean" === typeof FF[0] ? FF[0] : "boolean" === typeof FF[1] && FF[1]
-       }
-       static CreateScreenshot(FF, cF, IF, KF) {
-         throw (0, oF.j)("ScreenshotTools")
+     }
+   },
+   43633: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => fb,
+       g: () => Hb,
+       k: () => rb
+     });
+     var Yb = Qb(43608);
+     const Vb = new TextEncoder;
+ 
+     function Hb(bb, Lb) {
+       return new Blob([Vb.encode(`${JSON.stringify(bb)}\n`), Lb], {
+         type: "text/plain"
+       })
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L443-L444` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L311-L318) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L443-L444)

```diff
-       static async CreateScreenshotAsync(FF, cF, IF) {
-         throw (0, oF.j)("ScreenshotTools")
+       beacon(bb, Lb, Qb, Yb) {
+         if (this.goesDirect(Lb, Qb)) return null;
+         const Vb = Hb({
+           token: this.token,
+           contentType: Qb,
+           target: bb
+         }, Lb);
+         return Yb.sendUploadBeacon(this.relay.url, Vb, Vb.size)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L446-L447` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L320-L321) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L446-L447)

```diff
-       static CreateScreenshotUsingRenderTarget(FF, cF, IF, KF) {
-         throw (0, oF.j)("ScreenshotTools")
+       goesDirect(bb, Lb) {
+         return this.refused || this.nowMs() < this.skipUntilMs || bb.byteLength > this.relay.maxBytes || "video/mp4" === Lb
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L449-L450` → after: `L323-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L323-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L323-L330) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L449-L450)

```diff
-       static async CreateScreenshotUsingRenderTargetAsync(FF, cF, IF) {
-         throw (0, oF.j)("ScreenshotTools")
+     }
+ 
+     function rb(bb) {
+       return void 0 === (null === bb || void 0 === bb ? void 0 : bb.relay) ? null : new Sb(bb.token, bb.relay)
+     }
+     class fb {
+       constructor() {
+         this.relays = new Map
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L452-L453` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L332-L334) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L452-L453)

```diff
-       static RandomId() {
-         return (0, zF.c)()
+       for (bb) {
+         let Lb = this.relays.get(bb.recordingId);
+         return void 0 === Lb && (Lb = rb(bb.partJoiner), this.relays.set(bb.recordingId, Lb)), Lb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L455-L456` → after: `L336-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L336-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L336-L361) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L455-L456)

```diff
-       static IsBase64(FF) {
-         return (0, kF.k)(FF)
+     }
+   },
+   43647: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Gb,
+       e: () => Xb,
+       f: () => fb
+     });
+     var Yb = Qb(43608),
+       Vb = Qb(1497),
+       Hb = Qb(43642);
+     const Sb = 1024;
+ 
+     function rb(bb) {
+       return 6e4 + Math.ceil(bb / 16384 * 1e3)
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L458-L459` → after: `L363-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L363-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L363-L383) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L458-L459)

```diff
-       static DecodeBase64(FF) {
-         return (0, kF.b)(FF)
+     }
+ 
+     function mb(bb, Lb, Qb) {
+       return new Hb.d(`Segment ${bb} failed with ${Lb}${null===Qb?"":` (${Qb})`}`, Lb, Qb)
+     }
+ 
+     function Ab(bb) {
+       if (bb < 200 || bb > 299) throw mb("POST", bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     }
+ 
+     function Fb(bb, Lb) {
+       if ((bb < 200 || bb > 299) && (!Lb || 412 !== bb)) throw mb("PUT", bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function wb(bb) {
+       var Lb, Qb;
+       if (bb.ok) return null;
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L461-L462` → after: `L385-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L385-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L385-L454) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L461-L462)

```diff
-       static get errorsCount() {
-         return uF.e.errorsCount
+       return null !== (Lb = null === (Qb = /<Code>([^<]+)<\/Code>/.exec(Yb)) || void 0 === Qb ? void 0 : Qb[1]) && void 0 !== Lb ? Lb : null
+     }
+     class Xb {
+       constructor(bb) {
+         var Lb;
+         let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.segmentUploadUrl = bb, this.deadline = void 0, this.relay = void 0, this.deadline = Qb.deadline, this.relay = null !== (Lb = Qb.relay) && void 0 !== Lb ? Lb : null
+       }
+       requestPutUrl(bb) {
+         return this.presign(bb)
+       }
+       requestPostTargets(bb) {
+         return this.presign(bb)
+       }
+       async presign(bb) {
+         const Lb = await fetch(this.segmentUploadUrl, {
+ ... (54 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L464-L465` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L456-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L456-L462) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L464-L465)

```diff
-       static Log(FF) {
-         uF.e.Log(FF)
+     }
+     class Gb {
+       async requestPutUrl(bb) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L467-L468` → after: `L464-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L464-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L464-L473) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L467-L468)

```diff
-       static Warn(FF) {
-         uF.e.Warn(FF)
+       async requestPostTargets(bb) {
+         return {
+           targets: Array.from({
+             length: bb.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
+         }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L470-L471` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L475-L476) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L470-L471)

```diff
-       static Error(FF) {
-         uF.e.Error(FF)
+       put() {
+         return Promise.resolve()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L473-L474` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L478-L479) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L473-L474)

```diff
-       static get LogCache() {
-         return uF.e.LogCache
+       post() {
+         return Promise.resolve()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L476-L477` → after: `L481-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L481-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L481-L513) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L476-L477)

```diff
-       static ClearLogCache() {
-         uF.e.ClearLogCache()
+     }
+   },
+   43584: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(39088),
+       Vb = Qb.n(Yb);
+ 
+     function Hb() {
+       return Vb()('(()=>{var bb={16:(bb,Lb,Qb)=>{function Yb(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Vb(bb){return bb instanceof Uint8Array&&(!Yb()||!Buffer.isBuffer(bb))}function Hb(bb){return bb  … [truncated]
+     }
+     class Sb {
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = bb, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+ ... (17 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L479-L480` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L515-L516) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L479-L480)

```diff
-       static set LogLevels(FF) {
-         uF.e.LogLevels = FF
+       forgetWaiting() {
+         this.waiting.clear(), this.stopWatchdog()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L482-L483` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L518-L519) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L482-L483)

```diff
-       static set PerformanceLogLevel(FF) {
-         (FF & KF.PerformanceUserMarkLogLevel) !== KF.PerformanceUserMarkLogLevel ? (FF & KF.PerformanceConsoleLogLevel) !== KF.PerformanceConsoleLogLevel ? (KF.StartPerformanceCounter = KF._StartPerformanceCounterDisabled, KF.EndPerformanceCounter = KF._EndPerformanceCounterDisab … [truncated]
+       close() {
+         this.fail(new Error("page recording packer closed"))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L485-L491` → after: `L521-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L521-L526) · [Before (L485-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L485-L491)

```diff
-       static _StartPerformanceCounterDisabled(FF, cF) {}
-       static _EndPerformanceCounterDisabled(FF, cF) {}
-       static _StartUserMark(FF) {
-         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!KF._Performance) {
-           if (!(0, AF.k)()) return;
-           KF._Performance = window.performance
+       start() {
+         if (null !== this.failure) return null;
+         try {
+           this.worker = new Hb
+         } catch (bb) {
+           return this.broke(`didn't start: ${String(bb)}`), null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L493-L500` → after: `L528-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L528-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L528-L564) · [Before (L493-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L493-L500)

```diff
-         cF && KF._Performance.mark && KF._Performance.mark(FF + "-Begin")
-       }
-       static _EndUserMark(FF) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && KF._Performance.mark && (KF._Performance.mark(FF + "-End"), KF._Performance.measure(FF, FF + "-Begin", FF + "-End"))
-       }
-       static _StartPerformanceConsole(FF) {
-         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         cF && (KF._StartUserMark(FF, cF), console.time && console.time(FF))
+         return this.worker.onmessage = bb => {
+           const {
+             id: Lb,
+             bytes: Qb,
+             inflatedBytes: Yb
+           } = bb.data, Vb = this.waiting.get(Lb);
+           this.waiting.delete(Lb), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Vb || void 0 === Vb || Vb.resolve({
+             bytes: Qb,
+             inflatedBytes: Yb
+           })
+         }, this.worker.onerror = bb => {
+           this.broke(bb.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L502-L504` → after: `L566-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L566-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L566-L578) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L502-L504)

```diff
-       static _EndPerformanceConsole(FF) {
-         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         cF && (KF._EndUserMark(FF, cF), console.timeEnd(FF))
+     }
+   },
+   43557: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb
+     });
+     var Yb = Qb(43566);
+ 
+     function Vb(bb) {
+       const Lb = (new TextEncoder).encode(bb);
+       return {
+         bytes: (0, Yb.b)(Lb),
+         inflatedBytes: Lb.byteLength
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L506-L512` → after: `L580-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L580-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L580-L611) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L506-L512)

```diff
-       static _StartMarkNative(FF) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (KF._NativePerformanceCounterHandles.has(FF)) KF.Warn(`Performance counter with name ${FF} is already started.`);
-           else {
-             const cF = _native.startPerformanceCounter(FF);
-             KF._NativePerformanceCounterHandles.set(FF, cF)
-           }
+     }
+   },
+   43589: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Hb
+     });
+     const Yb = 20;
+     let Vb = Date.now() - performance.now();
+ 
+     function Hb() {
+       const bb = performance.now(),
+         Lb = Date.now();
+       return Math.abs(Lb - (bb + Vb)) > Yb && (Vb = Lb - bb), bb + Vb
+     }
+   },
+   43593: (bb, Lb, Qb) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L514-L517` → after: `L613-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L613-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L613-L646) · [Before (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L514-L517)

```diff
-       static _EndMarkNative(FF) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
-           const cF = KF._NativePerformanceCounterHandles.get(FF);
-           cF ? (_native.endPerformanceCounter(cF), KF._NativePerformanceCounterHandles.delete(FF)) : KF.Warn(`Performance counter with name ${FF} was not started.`)
+     }
+   },
+   43608: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb,
+       i: () => Sb,
+       k: () => Hb
+     });
+     var Yb = Qb(2067);
+     const Vb = 32768;
+ 
+     function Hb(bb) {
+       return (new TextEncoder).encode(bb).byteLength
+     }
+     const Sb = new class {
+       constructor() {
+ ... (18 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L520-L521` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L650-L652) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L520-L521)

```diff
-       static get Now() {
-         return bF.e.Now
+       isInFlight(bb) {
+         var Lb;
+         return (null !== (Lb = this.inFlightLabels.get(bb)) && void 0 !== Lb ? Lb : 0) > 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L523-L533` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L654-L658) · [Before (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L523-L533)

```diff
-       static GetClassName(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           IF = null;
-         if (!cF && FF.getClassName) IF = FF.getClassName();
-         else {
-           if (FF instanceof Object) {
-             IF = (cF ? FF : Object.getPrototypeOf(FF)).constructor.__bjsclassName__
-           }
-           IF || (IF = typeof FF)
-         }
-         return IF
+       sendBeacon(bb, Lb) {
+         const Qb = Hb(Lb);
+         return !(this.inFlightBytes + Qb > 57344) && this.beaconSent(navigator.sendBeacon(bb, new Blob([Lb], {
+           type: "text/plain"
+         })), Qb)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L535-L552` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L660-L661) · [Before (L535-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L535-L552)

```diff
-       static First(FF, cF) {
-         for (const IF of FF)
-           if (cF(IF)) return IF;
-         return null
-       }
-       static getFullClassName(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           IF = null,
-           KF = null;
-         if (!cF && FF.getClassName) IF = FF.getClassName();
-         else {
-           if (FF instanceof Object) {
-             const sF = cF ? FF : Object.getPrototypeOf(FF);
-             IF = sF.constructor.__bjsclassName__, KF = sF.constructor.__bjsmoduleName__
-           }
-           IF || (IF = typeof FF)
- ... (2 more removed lines; see GitHub link above)
+       sendUploadBeacon(bb, Lb, Qb) {
+         return !(this.inFlightBytes + Qb > 40960) && this.beaconSent(navigator.sendBeacon(bb, Lb), Qb)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L554-L559` → after: `L663-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L663-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L663-L670) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L554-L559)

```diff
-       static async DelayAsync(FF) {
-         await new Promise((cF => {
-           setTimeout((() => {
-             cF()
-           }), FF)
-         }))
+       countLabel(bb, Lb) {
+         var Qb;
+         void 0 !== bb && this.inFlightLabels.set(bb, (null !== (Qb = this.inFlightLabels.get(bb)) && void 0 !== Qb ? Qb : 0) + Lb)
+       }
+       beaconSent(bb, Lb) {
+         return bb && (this.inFlightBytes += Lb, setTimeout((() => {
+           this.inFlightBytes -= Lb
+         }), 1e4)), bb
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L561-L562` → after: `L672-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L672-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L672-L698) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L561-L562)

```diff
-       static IsSafari() {
-         return !!(0, AF.g)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+     }
+   },
+   43617: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(43608),
+       Vb = Qb(1497);
+     const Hb = 6e4;
+     async function Sb(bb, Lb) {
+       const Qb = JSON.stringify(Lb);
+       try {
+         const Lb = await Yb.i.fetch(bb, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L567-L569` → after: `L713-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L713-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L713-L745) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L567-L569)

```diff
-       return IF => {
-         IF.__bjsclassName__ = FF, IF.__bjsmoduleName__ = null != cF ? cF : null
-       }
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb;
+       const {
+         domSegments: rb,
+         ...fb
+       } = bb.manifest, mb = () => ({
+         ...bb,
+         manifest: {
+           ...fb,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), Ab = (0, Yb.k)(JSON.stringify(mb())), Fb = [];
+       let wb = {
+           request: mb(),
+ ... (17 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L571-L606` → after: `L747-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L747-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L747-L783) · [Before (L571-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L571-L606)

```diff
-     KF = JF, JF.AssetBaseUrl = "", JF.UseCustomRequestHeaders = !1, JF.CustomRequestHeaders = rF.d.CustomRequestHeaders, JF.GetDOMTextContent = AF.b, JF._DefaultCdnUrl = "https://cdn.babylonjs.com", JF._CdnVersion = "9.28.0", JF._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const cF = document.createElement("a");
-       return cF.href = FF, cF.href
-     } : "function" === typeof URL && "object" === typeof location ? FF => new URL(FF, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, JF.NoneLogLevel = uF.e.NoneLogLevel, JF.MessageLogLevel = uF.e.MessageLogLevel, JF.WarningLogLevel = uF.e.WarningLogLevel, JF.ErrorLogLevel = uF.e.ErrorLogLevel, JF.AllLogLevel = uF.e.AllLogLevel, JF.IsWindowObjectExist = AF.k, JF.PerformanceNoneLogLevel = 0, JF.Performanc … [truncated]
-     class VF {
-       constructor(FF, cF, IF) {
-         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = FF, this.index = KF - 1, this._done = !1, this._fn = cF, this._successCallback = IF
-       }
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
-       }
-       breakLoop() {
-         this._done = !0, this._successCallback()
- ... (20 more removed lines; see GitHub link above)
+ 
+     function fb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb;
+       return rb(bb, function(bb) {
+         var Lb;
+         return [...bb.creatorGrants.map((bb => ({
+           list: "creatorGrants",
+           value: bb
+         }))), ...bb.manifest.games.map((bb => ({
+           list: "games",
+           value: bb
+         }))), ...bb.manifest.videoSegments.map((bb => ({
+           list: "videoSegments",
+           value: bb
+         }))), ...bb.manifest.telemetrySegments.map((bb => ({
+           list: "telemetrySegments",
+ ... (21 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L609` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L786-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L786-L812) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L609)

```diff
-     let tF = !1;
+   },
+   43606: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb,
+       h: () => Hb,
+       j: () => Sb,
+       k: () => rb,
+       n: () => Yb
+     });
+     const Yb = "/index/replay/timeline",
+       Vb = 102400,
+       Hb = 100,
+       Sb = 64,
+       rb = 32768
+   },
+   43597: (bb, Lb, Qb) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L611-L612` → after: `L814-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L814-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/316.js#L814-L818) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/316.js#L611-L612)

```diff
-     function RF() {
-       tF || (tF = !0, JF.Mix = BF.l, JF.IsExponentOfTwo = BF.h, GF.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+     function Sb(bb) {
+       return {
+         count: Math.ceil(bb.segmentDurationMs / bb.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * bb.bitrate / 8 * (bb.partDurationMs / 1e3)) + 32768
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L4)

```diff
-   43894: (FF, cF, IF) => {
+   43697: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L7) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L12)

```diff
-       e: () => KF
-     });
-     let KF = !1
-   },
-   43454: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => YF
+       c: () => im,
+       f: () => WX
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L14-L35` → after: `L9-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L9-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L9-L219) · [Before (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L14-L35)

```diff
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(40097),
-       uF = IF(40071),
-       iF = IF(40093),
-       bF = IF(40896),
-       oF = IF(43478);
-     class rF {
-       get wrapU() {
-         return this._wrapU
-       }
-       set wrapU(FF) {
-         this._wrapU = FF
-       }
-       get wrapV() {
-         return this._wrapV
- ... (6 more removed lines; see GitHub link above)
+     const Yb = "0.9.4",
+       Vb = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Yb
+       };
+     var Hb = Vb;
+     const Sb = "$early_access_features",
+       rb = "$active_feature_flags",
+       fb = "$feature_flag_details",
+       mb = "$feature_flag_errors",
+       Ab = "$feature_flag_evaluated_at",
+       Fb = "$feature_flag_request_id",
+       wb = "$minimal_flag_called_events",
+       Xb = "$enabled_feature_flags",
+ ... (195 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L37-L38` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L221-L231) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L37-L38)

```diff
-       get isCube() {
-         return !!this._texture && this._texture.isCube
+     }
+     const tQ = [!0, "true", 1, "1", "yes"],
+       CQ = bb => wQ(tQ, bb),
+       qQ = [!1, "false", 0, "0", "no"];
+ 
+     function uQ(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       try {
+         var rb = bb[Hb](Sb),
+           fb = rb.value
+       } catch (bb) {
+         return void Qb(bb)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L40-L41` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L233-L251) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L40-L41)

```diff
-       set isCube(FF) {
-         this._texture && (this._texture.isCube = FF)
+       rb.done ? Lb(fb) : Promise.resolve(fb).then(Yb, Vb)
+     }
+ 
+     function cQ(bb) {
+       return function() {
+         var Lb = this,
+           Qb = arguments;
+         return new Promise((function(Yb, Vb) {
+           var Hb = bb.apply(Lb, Qb);
+ 
+           function Sb(bb) {
+             uQ(Hb, Yb, Vb, Sb, rb, "next", bb)
+           }
+ 
+           function rb(bb) {
+             uQ(Hb, Yb, Vb, Sb, rb, "throw", bb)
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L43-L44` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L253-L279) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L43-L44)

```diff
-       get is3D() {
-         return !!this._texture && this._texture.is3D
+     }
+     const yQ = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       WQ = new Map,
+       DQ = function(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!bb) return !1;
+         const Qb = function(bb, Lb) {
+             let Qb = "";
+             for (let Yb = 0; Lb.length > Yb; Yb++) {
+               const bb = Lb[Yb];
+               Qb += bb.length + ":" + bb
+             }
+             return bb.length + ":" + bb + "|" + Lb.length + ":" + Qb
+           }(bb, Lb),
+           Yb = WQ.get(Qb);
+         if (void 0 !== Yb) return Yb;
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L46-L47` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L281-L283) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L46-L47)

```diff
-       set is3D(FF) {
-         this._texture && (this._texture.is3D = FF)
+       _applyRefill(bb, Lb) {
+         const Qb = Math.floor((Lb - bb.lastAccess) / this._refillInterval);
+         Qb > 0 && (bb.tokens = Math.min(bb.tokens + Qb * this._refillRate, this._bucketSize), bb.lastAccess = bb.lastAccess + Qb * this._refillInterval)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L49-L50` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L285-L293) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L49-L50)

```diff
-       get is2DArray() {
-         return !!this._texture && this._texture.is2DArray
+       consumeRateLimit(bb) {
+         var Lb;
+         const Qb = Date.now(),
+           Yb = String(bb);
+         let Vb = this._buckets[Yb];
+         return Vb ? this._applyRefill(Vb, Qb) : (Vb = {
+           tokens: this._bucketSize,
+           lastAccess: Qb
+         }, this._buckets[Yb] = Vb), 0 === Vb.tokens || (Vb.tokens--, 0 === Vb.tokens && (null === (Lb = this._onBucketRateLimited) || void 0 === Lb || Lb.call(this, bb)), 0 === Vb.tokens)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L52-L53` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L295-L296) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L52-L53)

```diff
-       set is2DArray(FF) {
-         this._texture && (this._texture.is2DArray = FF)
+       stop() {
+         this._buckets = {}
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L55-L56` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L298-L484) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L55-L56)

```diff
-       getClassName() {
-         return "ThinTexture"
+     };
+     const nQ = "Mobile",
+       vQ = "Android",
+       RQ = "Tablet",
+       dQ = "Android Tablet",
+       bY = "iPad",
+       LY = "Apple Watch",
+       QY = "Safari",
+       YY = "BlackBerry",
+       VY = "Samsung Internet",
+       HY = "Chrome",
+       SY = "Chrome iOS",
+       rY = "Internet Explorer",
+       fY = "Internet Explorer Mobile",
+       mY = "Opera",
+       AY = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L58-L59` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L486-L495) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L58-L59)

```diff
-       static _IsRenderTargetWrapper(FF) {
-         return void 0 !== FF?.shareDepth
+       return Lb
+     }
+ 
+     function VV(bb, Lb) {
+       if (!Lb) return bb;
+       let Qb = [];
+       try {
+         Qb = Object.keys(Lb)
+       } catch (bb) {
+         Qb = []
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L61-L62` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L497-L509) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L61-L62)

```diff
-       constructor(FF) {
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = oF.b.Zero(), this._cachedBaseSize = oF.b.Zero(), this._initialSamplingMode = 2, this._texture = rF. … [truncated]
+       for (const Yb of Qb) {
+         let Qb;
+         try {
+           Qb = Lb[Yb]
+         } catch (bb) {
+           Qb = QV
+         }
+         Object.defineProperty(bb, Yb, {
+           value: Qb,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L64-L65` → after: `L511-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L511-L524) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L64-L65)

```diff
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       return bb
+     }
+     Date, Date;
+     const HV = 3e5;
+     var SV = class {
+       record(bb) {
+         if ("too-large" === bb.kind) return;
+         if ("retry-later" !== bb.kind) return void this.reset();
+         if (!bb.retryAfterMs) return;
+         const Lb = this.isOpen(),
+           Qb = Date.now(),
+           Yb = Math.min(bb.retryAfterMs, HV);
+         if (!Lb) return this._installedAt = Qb, void(this._until = Qb + Yb);
+         this._until = Math.max(this._until, Math.min(Qb + Yb, this._installedAt + HV))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L67-L69` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L526-L530) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L67-L69)

```diff
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
+       remainingMs() {
+         const bb = Date.now();
+         if (this._installedAt - 5e3 > bb) return this.reset(), 0;
+         const Lb = Math.min(HV, Math.max(0, this._until - bb));
+         return 0 === Lb && this.reset(), Lb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L71-L76` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L532-L533) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L71-L76)

```diff
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
-           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
-         }
-         return this._cachedSize
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L78-L79` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L535-L536) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L78-L79)

```diff
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L81-L82` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L538-L539) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L84-L86` → after: `L541-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L541-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L541-L570) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L84-L86)

```diff
-       updateSamplingMode(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(FF, this._texture, this._texture.generateMipMaps && cF)
+     };
+     const rV = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function fV(bb, Lb) {
+       return "string" == typeof(Qb = bb) && rV.test(Qb) ? bb : Lb();
+       var Qb
+     }
+ 
+     function mV(bb, Lb) {
+       const Qb = new Error(Lb);
+       try {
+         Object.defineProperty(Qb, "name", {
+           value: bb,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L88-L89` → after: `L572-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L572-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L572-L637) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+     }
+ 
+     function wV(bb, Lb) {
+       const Qb = setTimeout(bb, Lb);
+       return null != Qb && Qb.unref && (null == Qb || Qb.unref()), Qb
+     }
+ 
+     function XV(bb, Lb, Qb) {
+       return GV.apply(this, arguments)
+     }
+ 
+     function GV() {
+       return (GV = cQ((function*(bb, Lb, Qb) {
+         let Yb;
+         try {
+           return yield Promise.race([bb, new Promise(((bb, Vb) => {
+ ... (50 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L91-L92` → after: `L639-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L639-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L639-L649) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L91-L92)

```diff
-       dispose() {
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
+       return Qb
+     }
+ 
+     function aV(bb) {
+       for (var Lb = 1; arguments.length > Lb; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? iV(Object(Qb), !0).forEach((function(Lb) {
+           kV(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : iV(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L95-L97` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L653-L655) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L95-L97)

```diff
-     var GF, kF = IF(43481),
-       QF = IF(43351);
-     let YF = (() => {
+     let lV, NV, sV, xV;
+ 
+     function zV(bb) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L99-L206` → after: `L657-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L657-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L657-L791) · [Before (L99-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L99-L206)

```diff
-       let cF, IF, oF, GF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF, PF, TF, dF = rF,
-         XF = [],
-         yF = [],
-         lF = [],
-         HF = [],
-         OF = [],
-         UF = [],
-         hF = [],
-         mF = [],
-         nF = [],
-         ZF = [],
-         jF = [],
-         NF = [],
-         wF = [],
-         EF = [],
-         gF = [],
- ... (92 more removed lines; see GitHub link above)
+       const Qb = globalThis._posthogChunkIds,
+         Yb = globalThis._debugIds;
+       if (!Qb && !Yb) return;
+       const Vb = Qb ? Object.keys(Qb) : [],
+         Hb = Yb ? Object.keys(Yb) : [];
+       if (xV && PV(Qb, Vb, NV) && PV(Yb, Hb, sV)) return xV;
+       NV = Qb ? aV({}, Qb) : void 0, sV = Yb ? aV({}, Yb) : void 0, xV = {}, null !== (Lb = lV) && void 0 !== Lb || (lV = {});
+       const Sb = (Lb, Qb) => {
+         for (const Vb of Lb) {
+           const Lb = Qb[Vb];
+           if (!Lb) continue;
+           const Hb = null == lV ? void 0 : lV[Vb];
+           if (Hb) {
+             xV[Hb] = Lb;
+             continue
+           }
+ ... (119 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L208-L209` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L793-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L793-L918) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L208-L209)

```diff
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+       }
+       getAggregateErrors(bb) {
+         try {
+           if (OQ(bb)) {
+             let Qb = Object.getPrototypeOf(bb);
+             for (let Yb = 0; Qb && 100 > Yb; Yb++) {
+               var Lb;
+               const Yb = null === (Lb = Object.getOwnPropertyDescriptor(Qb, "constructor")) || void 0 === Lb ? void 0 : Lb.value;
+               if ("function" == typeof Yb && "AggregateError" === Yb.name) {
+                 const Lb = bb.errors;
+                 return lQ(Lb) ? Lb : void 0
+               }
+               Qb = Object.getPrototypeOf(Qb)
+             }
+           }
+         } catch (bb) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L211-L212` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L920-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L920-L927) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L211-L212)

```diff
-         set lodGenerationOffset(FF) {
-           this._texture && (this._texture._lodGenerationOffset = FF)
+         const Yb = jV.exec(bb);
+         if (Yb) {
+           if (Yb[2] && 0 === Yb[2].indexOf("eval")) {
+             const bb = IV.exec(Yb[2]);
+             bb && (Yb[2] = bb[1], Yb[3] = bb[2], Yb[4] = bb[3])
+           }
+           const [bb, Qb] = MV(Yb[1] || "?", Yb[2]);
+           return pV(Lb, Qb, bb, Yb[3] ? +Yb[3] : void 0, Yb[4] ? +Yb[4] : void 0)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L214-L215` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L929-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L929-L941) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L214-L215)

```diff
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
+       },
+       OV = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       BV = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       hV = (bb, Lb) => {
+         const Qb = OV.exec(bb);
+         if (Qb) {
+           if (Qb[3] && Qb[3].indexOf(" > eval") > -1) {
+             const bb = BV.exec(Qb[3]);
+             bb && (Qb[1] = Qb[1] || "eval", Qb[3] = bb[1], Qb[4] = bb[2], Qb[5] = "")
+           }
+           let bb = Qb[3],
+             Yb = Qb[1] || "?";
+           return [Yb, bb] = MV(Yb, bb), pV(Lb, bb, Yb, Qb[4] ? +Qb[4] : void 0, Qb[5] ? +Qb[5] : void 0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L217-L218` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L943-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L943-L964) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L217-L218)

```diff
-         set lodGenerationScale(FF) {
-           this._texture && (this._texture._lodGenerationScale = FF)
+       },
+       tV = /\(error: (.*)\)/;
+ 
+     function CV(bb, Lb) {
+       return bb.filename === Lb.filename && bb.function === Lb.function && bb.module === Lb.module && bb.lineno === Lb.lineno && bb.colno === Lb.colno
+     }
+ 
+     function qV(bb) {
+       for (let Lb = 1; 10 >= Lb; Lb++) {
+         const Qb = bb.length - 2 * Lb;
+         if (0 > Qb) break;
+         let Yb = !0;
+         for (let Vb = 0; Lb > Vb; Vb++)
+           if (!CV(bb[Qb + Vb], bb[Qb + Lb + Vb])) {
+             Yb = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L220-L221` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L966-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L966-L1005) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L220-L221)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+       }
+     }
+ 
+     function uV(bb, Lb) {
+       const Qb = Lb.start + Lb.length,
+         Yb = yV(bb, Lb);
+       Yb && bb.splice(Qb + Yb === bb.length ? Qb : Lb.start, Yb)
+     }
+ 
+     function cV(bb, Lb) {
+       let Qb = Lb.start;
+       for (; Qb > 0 && CV(bb[Qb - 1], bb[Qb - 1 + Lb.length]);) Qb--;
+       return Lb.start - Qb
+     }
+ 
+     function yV(bb, Lb) {
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L223-L224` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1007-L1015) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L223-L224)

```diff
-         set linearSpecularLOD(FF) {
-           this._texture && (this._texture._linearSpecularLOD = FF)
+         coerce(bb, Lb) {
+           const Qb = PQ(bb.stack);
+           return {
+             type: this.getType(bb),
+             value: this.getValue(bb),
+             stack: Qb ? bb.stack : void 0,
+             cause: bb.cause ? Lb.next(bb.cause) : void 0,
+             synthetic: !1
+           }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L226-L227` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1017-L1018) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L226-L227)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         getType(bb) {
+           return this.isDOMError(bb) ? "DOMError" : "DOMException"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L229-L230` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1020-L1022) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L229-L230)

```diff
-         set irradianceTexture(FF) {
-           this._texture && (this._texture._irradianceTexture = FF)
+         getValue(bb) {
+           const Lb = bb.name || (this.isDOMError(bb) ? "DOMError" : "DOMException");
+           return bb.message ? `${Lb}: ${bb.message}` : Lb
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L232-L233` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1024-L1025) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L232-L233)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, bF.c)()), this._uid
+         isDOMException(bb) {
+           return EQ(bb, "DOMException")
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L235-L236` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1027-L1028) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L235-L236)

```diff
-         toString() {
-           return this.name
+         isDOMError(bb) {
+           return EQ(bb, "DOMError")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L238-L239` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1030-L1033) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L238-L239)

```diff
-         getClassName() {
-           return "BaseTexture"
+       },
+       ZV = class {
+         match(bb) {
+           return OQ(bb)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L241-L242` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1035-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1035-L1046) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L241-L242)

```diff
-         set onDispose(FF) {
-           this._onDisposeObserver && this.Iw.remove(this._onDisposeObserver), this._onDisposeObserver = this.Iw.add(FF)
+         coerce(bb, Lb) {
+           var Qb;
+           const Yb = this.getStack(bb),
+             Vb = void 0 === Yb ? null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack : void 0,
+             Hb = !!Vb;
+           return {
+             type: this.getType(bb),
+             value: this.getMessage(bb, Lb),
+             stack: null != Yb ? Yb : Vb,
+             cause: bb.cause ? Lb.next(bb.cause) : void 0,
+             synthetic: Hb
+           }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L244-L245` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1048-L1049) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L244-L245)

```diff
-         get isBlocking() {
-           return !0
+         getType(bb) {
+           return bb.name || bb.constructor.name
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L247-L248` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1051-L1053) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L247-L248)

```diff
-         get loadingError() {
-           return this._loadingError
+         getMessage(bb, Lb) {
+           const Qb = bb.message;
+           return String(Qb.error && "string" == typeof Qb.error.message ? Qb.error.message : Qb)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L250-L251` → after: `L1055-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1055-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1055-L1063) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L250-L251)

```diff
-         get errorObject() {
-           return this._errorObject
+         getStack(bb) {
+           try {
+             const Lb = bb.stacktrace;
+             if ("string" == typeof Lb && Lb.length > 0) return Lb;
+             const Qb = bb.stack;
+             return "string" == typeof Qb && Qb.length > 0 ? Qb : void 0
+           } catch (bb) {
+             return
+           }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L253-L255` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1065-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1065-L1068) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L253-L255)

```diff
-         constructor(cF) {
-           let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, KF.h)(this, XF), (0, KF.h)(this, yF, void 0)), this.name = ((0, KF.h)(this, lF), (0, KF.h)(this, HF, void 0)), this.displayName = ((0, KF.h)(this, OF), (0, KF.h)(this, UF, void 0)), this.metadata = ((0, KF.h)(this, hF), (0, KF.h)(this,  … [truncated]
+       },
+       nV = class {
+         match(bb) {
+           return !!EQ(bb, "ErrorEvent") && (null != bb.error || this._hasUsableMessage(bb))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L257-L258` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1070-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1070-L1077) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L257-L258)

```diff
-         vN() {
-           return this._scene
+         coerce(bb, Lb) {
+           var Qb;
+           if (null != bb.error) return Lb.apply(bb.error);
+           const Yb = Lb.apply(bb.message);
+           return aV(aV({}, Yb), {}, {
+             stack: null !== (Qb = this._buildLocationStack(bb)) && void 0 !== Qb ? Qb : Yb.stack,
+             synthetic: !0
+           })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L260-L261` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1079-L1080) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L260-L261)

```diff
-         _getEngine() {
-           return this._engine
+         _hasUsableMessage(bb) {
+           return PQ(bb.message) && bb.message.length > 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L263-L264` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1082-L1087) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L263-L264)

```diff
-         getTextureMatrix() {
-           return uF.e.IdentityReadOnly
+         _buildLocationStack(bb) {
+           var Lb, Qb;
+           const Yb = bb,
+             Vb = null !== (Lb = Yb.lineno) && void 0 !== Lb ? Lb : 0,
+             Hb = null !== (Qb = Yb.colno) && void 0 !== Qb ? Qb : 0;
+           if (PQ(Yb.filename) && 0 !== Yb.filename.length && 0 !== Vb) return `Error\n    at ${Yb.filename}:${Vb}:${Hb}`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L266-L267` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1089-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1089-L1102) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L266-L267)

```diff
-         getReflectionTextureMatrix() {
-           return uF.e.IdentityReadOnly
+       };
+     const vV = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var RV = class {
+       match(bb) {
+         return "string" == typeof bb
+       }
+       coerce(bb, Lb) {
+         var Qb;
+         const [Yb, Vb] = this.getInfos(bb);
+         return {
+           type: null != Yb ? Yb : "Error",
+           value: null != Vb ? Vb : bb,
+           stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
+           synthetic: !0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L269-L270` → after: `L1104-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1104-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1104-L1126) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L269-L270)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+       }
+       getInfos(bb) {
+         let Lb = "Error",
+           Qb = bb;
+         const Yb = bb.match(vV);
+         return Yb && (Lb = Yb[1], Qb = Yb[2]), [Lb, Qb]
+       }
+     };
+     const dV = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function bH(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Qb = Object.keys(bb);
+       if (Qb.sort(), !Qb.length) return "[object has no keys]";
+       for (let Yb = Qb.length; Yb > 0; Yb--) {
+         const bb = Qb.slice(0, Yb).join(", ");
+ ... (7 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L272-L273` → after: `L1128-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1128-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1128-L1137) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L272-L273)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         coerce(bb, Lb) {
+           var Qb, Yb;
+           const Vb = this.getErrorPropertyFromObject(bb);
+           return Vb ? Lb.apply(Vb) : {
+             type: this.getType(bb),
+             value: this.getValue(bb),
+             stack: null !== (Qb = this.getStack(bb)) && void 0 !== Qb ? Qb : null === (Yb = Lb.syntheticException) || void 0 === Yb ? void 0 : Yb.stack,
+             level: this.isSeverityLevel(bb.level) ? bb.level : "error",
+             synthetic: !0
+           }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L275-L277` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1139-L1142) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L275-L277)

```diff
-         scale(FF) {}
-         get canRescale() {
-           return !1
+         getType(bb) {
+           if (BQ(bb)) return bb.constructor.name;
+           const Lb = "name" in bb ? bb.name : void 0;
+           return PQ(Lb) && !gQ(Lb) ? Lb : "Error"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L279-L286` → after: `L1144-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1144-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1144-L1147) · [Before (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L279-L286)

```diff
-         _getFromCache(FF, cF, IF, KF, sF, AF) {
-           const uF = this._getEngine();
-           if (!uF) return null;
-           const iF = uF._getUseSRGBBuffer(!!sF, cF),
-             bF = uF.getLoadedTexturesCache();
-           for (let oF = 0; oF < bF.length; oF++) {
-             const uF = bF[oF];
-             if ((void 0 === sF || iF === uF._useSRGBBuffer) && (void 0 === KF || KF === uF.invertY) && uF.url === FF && uF.generateMipMaps === !cF && (!IF || IF === uF.samplingMode) && (void 0 === AF || AF === uF.isCube)) return uF.incrementReferences(), uF
+         getValue(bb) {
+           if ("name" in bb && "string" == typeof bb.name) {
+             let Lb = `'${bb.name}' captured as exception`;
+             return "message" in bb && "string" == typeof bb.message && (Lb += ` with message: '${bb.message}'`), Lb
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L288` → after: `L1149-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1149-L1151) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L288)

```diff
-           return null
+           if ("message" in bb && "string" == typeof bb.message) return bb.message;
+           const Lb = this.getObjectClassName(bb);
+           return `${Lb&&"Object"!==Lb?`'${Lb}'`:"Object"} captured as exception with keys: ${bH(bb)}`
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L290-L292` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1153-L1154) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L290-L292)

```diff
-         _rebuild() {}
-         clone() {
-           return null
+         isSeverityLevel(bb) {
+           return PQ(bb) && !gQ(bb) && dV.indexOf(bb) >= 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L294-L320` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1156) · [Before (L294-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L294-L320)

```diff
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const FF = this.vN();
-           FF && FF.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (11 more removed lines; see GitHub link above)
+         getStack(bb) {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L322` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1158) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L322)

```diff
-             return this._texture.isCube || this._texture.is2DArray ? oF._readTexturePixels(this._texture, iF, bF, FF, cF, IF, KF, sF, AF, uF) : oF._readTexturePixels(this._texture, iF, bF, -1, cF, IF, KF, sF, AF, uF)
+             return PQ(bb.stacktrace) && bb.stacktrace.length > 0 ? bb.stacktrace : PQ(bb.stack) && bb.stack.length > 0 ? bb.stack : void 0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L324-L339` → after: `L1160-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1160-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1160-L1170) · [Before (L324-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L324-L339)

```diff
-             return null
-           }
-         }
-         _readPixelsSync() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           if (!this._texture) return null;
-           const AF = this.getSize();
-           let uF = AF.width,
-             iF = AF.height;
-           const bF = this._getEngine();
-           if (!bF) return null;
-           0 != cF && (uF /= Math.pow(2, cF), iF /= Math.pow(2, cF), uF = Math.round(uF), iF = Math.round(iF));
+             return
+           }
+         }
+         getErrorPropertyFromObject(bb) {
+           for (const Lb in bb)
+             if ({}.hasOwnProperty.call(bb, Lb)) {
+               const Qb = bb[Lb];
+               if (OQ(Qb)) return Qb
+             }
+         }
+         getObjectClassName(bb) {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L341` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1172-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1172-L1173) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L341)

```diff
-             return this._texture.isCube ? bF._readTexturePixelsSync(this._texture, uF, iF, FF, cF, IF, KF, sF) : bF._readTexturePixelsSync(this._texture, uF, iF, -1, cF, IF, KF, sF)
+             const Lb = Object.getPrototypeOf(bb);
+             return Lb ? Lb.constructor.name : void 0
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L343` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1175) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L343)

```diff
-             return null
+             return
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L346-L347` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1178-L1181) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L346-L347)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+       },
+       QH = class {
+         match(bb) {
+           return BQ(bb)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L349-L350` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1183-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1183-L1191) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L349-L350)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         coerce(bb, Lb) {
+           var Qb;
+           const Yb = bb.constructor.name;
+           return {
+             type: Yb,
+             value: `${Yb} captured as exception with keys: ${bH(bb)}`,
+             stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
+             synthetic: !0
+           }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L352-L353` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1193-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1193-L1196) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L352-L353)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+       },
+       YH = class {
+         match(bb) {
+           return IQ(bb)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L355-L552` → after: `L1198-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1198-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1198-L1279) · [Before (L355-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L355-L552)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const FF = this._scene.textures.indexOf(this);
-             if (FF >= 0 && this._scene.textures.splice(FF, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const FF = this._parentContainer.textures.indexOf(this);
-               FF > -1 && this._parentContainer.textures.splice(FF, 1), this._parentContainer = null
-             }
-           }
-           this.Iw.notifyObservers(this), this.Iw.clear(), this.metadata = null, super.dispose()
-         }
-         serialize() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !FF) return null;
-           const cF = kF.b.Serialize(this);
-           return kF.b.AppendSerializedAnimations(this, cF), cF
- ... (182 more removed lines; see GitHub link above)
+         coerce(bb, Lb) {
+           var Qb;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(bb)}`,
+             stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
+             synthetic: !0
+           }
+         }
+       },
+       VH = class {
+         match(bb) {
+           return EQ(bb, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(bb)
+         }
+         isCustomEventWrappingRejection(bb) {
+           if (!BQ(bb)) return !1;
+ ... (66 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L554-L711` → after: `L1281-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1281-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1281-L1313) · [Before (L554-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L554-L711)

```diff
-           },
-           metadata: AF
-         }, ZF, jF), (0, KF.f)(null, null, YF, {
-           kind: "field",
-           name: "_getAlphaFromRGB",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_getAlphaFromRGB" in FF,
-             get: FF => FF._getAlphaFromRGB,
-             set: (FF, cF) => {
-               FF._getAlphaFromRGB = cF
-             }
-           },
-           metadata: AF
-         }, NF, wF), (0, KF.f)(null, null, zF, {
- ... (142 more removed lines; see GitHub link above)
+           } catch (bb) {
+             return
+           }
+         }(bb);
+         if (!Lb) return;
+         const Qb = function(bb) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(bb).length;
+           const Lb = encodeURIComponent(bb);
+           let Qb = 0;
+           for (let Yb = 0; Lb.length > Yb; Yb++) "%" === Lb[Yb] ? (Qb += 1, Yb += 2) : Qb += 1;
+           return Qb
+         }(Lb.json);
+         Qb > this._config.max_bytes || (this._entries.push({
+           step: Lb.step,
+           bytes: Qb
+         }), this._totalBytes += Qb, this._trimToMaxBytes())
+ ... (17 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L714-L737` → after: `L1316-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1316-L1318) · [Before (L714-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L714-L737)

```diff
-       let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const KF = cF.width,
-         sF = cF.height;
-       if (FF instanceof Float32Array) {
-         let cF = FF.byteLength / FF.BYTES_PER_ELEMENT;
-         const IF = new Uint8Array(cF);
-         for (; --cF >= 0;) {
-           let KF = FF[cF];
-           KF < 0 ? KF = 0 : KF > 1 && (KF = 1), IF[cF] = 255 * KF
-         }
-         FF = IF
-       }
-       const AF = document.createElement("canvas");
-       AF.width = KF, AF.height = sF;
-       const uF = AF.getContext("2d");
-       if (!uF) return null;
- ... (8 more removed lines; see GitHub link above)
+       if (!KQ(bb) || 1 / 0 === bb || -1 / 0 === bb) return Lb;
+       const Qb = Math.floor(bb);
+       return 0 > Qb ? Lb : Qb
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L741-L903` → after: `L1330-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1330-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1330-L1357) · [Before (L741-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L741-L903)

```diff
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const KF = FF.getInternalTexture();
-       if (!KF) return null;
-       const sF = FF._readPixelsSync(cF, IF);
-       return sF ? YF(sF, FF.getSize(), KF.invertY) : null
-     }
-     async function BF(FF) {
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const KF = FF.getInternalTexture();
-       if (!KF) return null;
-       const sF = await FF.readPixels(cF, IF);
-       return sF ? YF(sF, FF.getSize(), KF.invertY) : null
-     }
-     var JF = IF(43894),
- ... (147 more removed lines; see GitHub link above)
+       return "string" == typeof bb || bb
+     }
+ 
+     function GH(bb) {
+       return "string" == typeof bb ? bb : void 0
+     }
+     const TH = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
+       kH = "NativeGzipValidationError",
+       iH = bb => bb.length >= 2 && 31 === bb[0] && 139 === bb[1],
+       aH = (bb, Lb) => bb === mQ.GZipJS || Lb === mQ.GZipJS || "gzip" === Lb,
+       lH = bb => !(!bb || "object" != typeof bb) && "NotReadableError" === ("name" in bb ? String(bb.name) : "");
+     let NH;
+     const sH = bb => {
+         throw mV(kH, `Native gzip produced invalid output: ${bb}`)
+       },
+       xH = (zH = cQ((function*(bb, Lb) {
+ ... (12 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L905` → after: `L1359-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1359-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1359-L1535) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L905)

```diff
-             return IF && cF.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))), this._cachedReflectionTextureMatrix
+             return NH
+           })();
+           let Qb = 4294967295;
+           for (let Yb = 0; bb.length > Yb; Yb++) Qb = Lb[255 & (Qb ^ bb[Yb])] ^ Qb >>> 8;
+           return (4294967295 ^ Qb) >>> 0
+         })(Lb) && sH("invalid-crc");
+         const Vb = Lb.length >>> 0;
+         Yb.getUint32(4, !0) !== Vb && sH("invalid-size")
+       })), function(bb, Lb) {
+         return zH.apply(this, arguments)
+       });
+     var zH;
+ 
+     function PH() {
+       return PH = cQ((function*(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (161 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L907-L920` → after: `L1537-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1537-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1537-L1564) · [Before (L907-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L907-L920)

```diff
-           clone() {
-             const cF = {
-               noMipmap: this._noMipmap,
-               invertY: this._invertY,
-               samplingMode: this.samplingMode,
-               onLoad: void 0,
-               onError: void 0,
-               buffer: this._texture ? this._texture._buffer : void 0,
-               deleteBuffer: this._deleteBuffer,
-               format: this.textureFormat,
-               mimeType: this.mimeType,
-               loaderOptions: this._loaderOptions,
-               creationFlags: this._creationFlags,
-               useSRGBBuffer: this._useSRGBBuffer
+         }(Hb.hash);
+       if (bS(Sb) || bS(fb.head) || bS(null !== (Qb = fb.tail) && void 0 !== Qb ? Qb : "")) return JH + Vb;
+       let mb = !1;
+       (Hb.username || Hb.password) && (Hb.username = JH, Hb.password = "", mb = !0);
+       const Ab = QS(Sb, Lb.allowNestedUrls);
+       Ab.changed && (Hb.search = Ab.serialized, mb = !0);
+       const Fb = YS(fb.head, Lb.allowNestedUrls),
+         wb = null === fb.tail ? null : (Xb = fb.tail, Fb.lastFieldSensitive ? {
+           value: "" === Xb ? "" : JH,
+           lastFieldSensitive: !0
+         } : YS(Xb, Lb.allowNestedUrls));
+       var Xb;
+       const Gb = null === wb ? Fb.value : `${Fb.value}?${wb.value}`;
+       Gb !== Hb.hash.slice(1) && (Hb.hash = Gb, mb = !0);
+       const Tb = rb ? null != wb ? wb : Fb : Ab;
+       return (mb ? fS(Hb.toString()) : Yb) + (Tb.lastFieldSensitive ? "" : Vb)
+ ... (12 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L922-L938` → after: `L1566-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1566-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1566-L1572) · [Before (L922-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L922-L938)

```diff
-             return SF.b.Clone((() => new FF(this._texture ? this._texture.url : null, this.vN(), cF)), this)
-           }
-           serialize() {
-             const cF = this.name;
-             FF.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
-             const IF = super.serialize(FF._SerializeInternalTextureUniqueId);
-             if (!IF) return null;
-             if (FF.SerializeBuffers || FF.ForceSerializeBuffers)
-               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) IF.base64String = this._buffer, IF.name = IF.name.replace("data:", "");
-               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
-               const FF = this.mimeType || "image/png";
-               IF.base64String = `data:${FF};base64,${(0,QF.k)(this._buffer)}`
-             } else(FF.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (IF.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? zF(this) : BF(this));
-             return IF.invertY = this._invertY, IF.samplingMode = this.samplingMode, IF._creationFlags = this._creationFlags, IF._useSRGBBuffer = this._useSRGBBuffer, FF._SerializeInternalTextureUniqueId && (IF.internalTextureUniqueId = this._texture?.uniqueId), IF.internalTexture … [truncated]
-           }
-           getClassName() {
- ... (1 more removed lines; see GitHub link above)
+           let Vb = 0,
+             Hb = !1,
+             Sb = "";
+           for (let rb = 0; bb.length > rb && Lb.length > Vb; rb++) {
+             Lb[Vb] === rb && (rb > 0 && "=" !== Sb && Qb.push(rb), Vb++);
+             const fb = bb[rb];
+             HS(fb, Yb, Sb) ? (Sb = fb, Hb = !0) : Hb && "=&".includes(fb) && (Sb = fb)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L940-L941` → after: `L1574-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1574-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1574-L1692) · [Before (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L940-L941)

```diff
-           dispose() {
-             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+           return Qb
+         }(bb);
+         if (0 === Qb.length) return SS(bb, Lb);
+         let Yb = "",
+           Vb = 0;
+         for (const Hb of Qb) Yb += SS(bb.slice(Vb, Hb), aV(aV({}, Lb), {}, {
+           stripPunctuation: !1
+         })), Vb = Hb;
+         return Yb + SS(bb.slice(Vb), Lb)
+       }(Qb, aV(aV({}, Lb), {}, {
+         stripPunctuation: Lb.stripPunctuation && Qb.length !== bb.length
+       }))))
+     }
+ 
+     function fS(bb) {
+       return bb.replace(jH, JH)
+ ... (103 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L943-L946` → after: `L1694-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1694-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1694-L1703) · [Before (L943-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L943-L946)

```diff
-           static Parse(cF, IF, KF) {
-             if (cF.customType) {
-               const FF = GF.b.Instantiate(cF.customType).Parse(cF, IF, KF);
-               return cF.samplingMode && FF.updateSamplingMode && FF._samplingMode && FF._samplingMode !== cF.samplingMode && FF.updateSamplingMode(cF.samplingMode), FF
+         }
+         Qb.ancestors.add(bb);
+         try {
+           try {
+             const Vb = bb.toJSON;
+             if ("function" == typeof Vb) return XS(Vb.call(bb), Lb, Qb, Yb + 1)
+           } catch (bb) {}
+           return lQ(bb) ? {
+             arrayValue: {
+               values: GS(bb, Lb, Qb, Yb + 1)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L948-L958` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1705-L1707) · [Before (L948-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L948-L958)

```diff
-             if (cF.isCube && !cF.isRenderTarget) return FF._CubeTextureParser(cF, IF, KF);
-             const sF = void 0 !== cF.internalTextureUniqueId;
-             if (!cF.name && !cF.isRenderTarget && !sF) return null;
-             let AF;
-             if (sF) {
-               const FF = IF.gY().getLoadedTexturesCache();
-               for (const IF of FF)
-                 if (IF.uniqueId === cF.internalTextureUniqueId) {
-                   AF = IF;
-                   break
-                 }
+           } : {
+             kvlistValue: {
+               values: TS(bb, Lb, Qb, Yb + 1)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L960-L1210` → after: `L1709-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1709-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1709-L1760) · [Before (L960-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L960-L1210)

```diff
-             const uF = FF => {
-               if (FF && FF._texture && (FF._texture._cachedWrapU = null, FF._texture._cachedWrapV = null, FF._texture._cachedWrapR = null), cF.samplingMode) {
-                 const IF = cF.samplingMode;
-                 FF && FF.samplingMode !== IF && FF.updateSamplingMode(IF)
-               }
-               if (FF && cF.animations)
-                 for (let IF = 0; IF < cF.animations.length; IF++) {
-                   const KF = cF.animations[IF],
-                     sF = (0, bF.e)("BABYLON.Animation");
-                   sF && FF.animations.push(sF.Parse(KF))
-                 }
-               FF && FF._texture && (sF && !AF && FF._texture._setUniqueId(cF.internalTextureUniqueId), FF._texture.label = cF.internalTextureLabel)
-             };
-             return SF.b.Parse((() => {
-               let sF = !0;
-               if (cF.noMipmap && (sF = !1), cF.mirrorPlane) {
- ... (235 more removed lines; see GitHub link above)
+           }
+         } finally {
+           Qb.ancestors.delete(bb)
+         }
+       }
+       return {
+         stringValue: YV(String(bb))
+       }
+     }
+ 
+     function GS(bb, Lb, Qb, Yb) {
+       const Vb = [],
+         Hb = Math.min(bb.length, 1e3);
+       let Sb = 0;
+       for (; Hb > Sb && Qb.remainingNodes > 0; Sb++) try {
+         const Hb = Sb in bb ? bb[Sb] : void 0;
+ ... (36 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1212-L1214` → after: `L1762-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1762-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1762-L1866) · [Before (L1212-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1212-L1214)

```diff
-             },
-             metadata: AF
-           }, cc, Ic), AF && Object.defineProperty(FF, Symbol.metadata, {
+             })
+           }
+         } return Vb
+     }
+ 
+     function kS(bb, Lb, Qb) {
+       return aV(aV(aV(aV({}, VV({}, bb.resourceAttributes)), {}, {
+         "service.name": bb.serviceName || "unknown_service"
+       }, bb.environment && {
+         "deployment.environment": bb.environment
+       }), bb.serviceVersion && {
+         "service.version": bb.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": Lb,
+         "telemetry.sdk.version": Qb
+       })
+ ... (89 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1218` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1869) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1218)

```diff
-             value: AF
+             configurable: !0
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1220-L1228` → after: `L1871-L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1871-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1871-L1924) · [Before (L1220-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1220-L1228)

```diff
-         })(), FF.SerializeBuffers = !0, FF.ForceSerializeBuffers = !1, FF.OnTextureLoadErrorObservable = new AF.c, FF._SerializeInternalTextureUniqueId = !1, FF._CubeTextureParser = (FF, cF, IF) => {
-           throw (0, oF.j)("CubeTexture")
-         }, FF._CreateMirror = (FF, cF, IF, KF) => {
-           throw (0, oF.j)("MirrorTexture")
-         }, FF._CreateRenderTargetTexture = (FF, cF, IF, KF, sF) => {
-           throw (0, oF.j)("RenderTargetTexture")
-         }, FF.NEAREST_SAMPLINGMODE = 1, FF.NEAREST_NEAREST_MIPLINEAR = 8, FF.BILINEAR_SAMPLINGMODE = 2, FF.LINEAR_LINEAR_MIPNEAREST = 11, FF.TRILINEAR_SAMPLINGMODE = 3, FF.LINEAR_LINEAR_MIPLINEAR = 3, FF.NEAREST_NEAREST_MIPNEAREST = 4, FF.NEAREST_LINEAR_MIPNEAREST = 5, FF.NEAREST … [truncated]
-       })(),
-       tF = !1;
+         }
+       }
+       const Fb = {
+         timeUnixNano: rb,
+         observedTimeUnixNano: rb,
+         severityNumber: Sb,
+         severityText: Hb,
+         body: {
+           stringValue: xS(bb.body)
+         },
+         attributes: wS(mb, Qb)
+       };
+       return bb.trace_id && (Fb.traceId = bb.trace_id), bb.span_id && (Fb.spanId = bb.span_id), zQ(bb.trace_flags) || (Fb.flags = bb.trace_flags), Fb
+     }
+ 
+     function PS(bb, Lb, Qb) {
+ ... (38 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1231` → after: `L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1927) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1231)

```diff
-       tF || (tF = !0, (0, bF.i)("BABYLON.Texture", VF), SF.b._TextureParser = VF.Parse)
+       return .75 + .5 * Math.random()
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1233-L1240` → after: `L1929-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1929-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1929-L1943) · [Before (L1233-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1233-L1240)

```diff
-   },
-   43478: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => KF
-     });
-     class KF {
-       constructor(FF, cF) {
-         this.width = FF, this.height = cF
+ 
+     function KS(bb, Lb, Qb, Yb) {
+       const Vb = Math.min(Math.max(0, Lb - 1), 6),
+         Hb = bb * Math.pow(2, Vb);
+       return Math.round((void 0 === Yb ? Hb : Math.min(Hb, Math.max(Yb, bb))) * Qb)
+     }
+     var pS = class {
+       constructor(bb, Lb, Qb, Yb, Vb) {
+         let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Sb = arguments.length > 6 ? arguments[6] : void 0;
+         var rb;
+         this._instance = bb, this._config = Lb, this._logger = Qb, this._getContext = Yb, this._onReady = Vb, this._waitForStoragePersist = Hb, this._scopeName = Sb, this._flushTimer = new JS((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(fQ.LogsQueue, [])
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1242-L1243` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1945-L1946) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1242-L1243)

```diff
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1245-L1246` → after: `L1948-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1948-L1949) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1245-L1246)

```diff
-       getClassName() {
-         return "Size"
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1248-L1250` → after: `L1951-L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1951-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1951-L1963) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1248-L1250)

```diff
-       getHashCode() {
-         let FF = 0 | this.width;
-         return FF = 397 * FF ^ this.height, FF
+       captureLog(bb, Lb) {
+         var Qb;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == bb ? void 0 : bb.body)) return;
+         const Yb = this._runBeforeSend(bb);
+         if (null === Yb) return;
+         if (!Yb.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
+         const Vb = {
+           record: zS(Yb, null !== (Qb = null == Lb ? void 0 : Lb.context) && void 0 !== Qb ? Qb : this._getContext(), this._logger, null == Lb ? void 0 : Lb.occurredAtMs)
+         };
+         this._onReady((() => this._enqueue(Vb)))
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1252-L1253` → after: `L1965-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1965-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1965-L1977) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1252-L1253)

```diff
-       vy(FF) {
-         this.width = FF.width, this.height = FF.height
+       _runBeforeSend(bb) {
+         const Lb = this._config.beforeSend;
+         if (!Lb) return bb;
+         const Qb = lQ(Lb) ? Lb : [Lb];
+         let Yb = bb;
+         for (const Vb of Qb) try {
+           const bb = Vb(Yb);
+           if (!bb) return this._logger.info("Log was rejected in beforeSend function"), null;
+           Yb = bb
+         } catch (bb) {
+           return this._logger.error("Error in beforeSend function for log:", bb), null
+         }
+         return Yb
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1255-L1256` → after: `L1979-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1979-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1979-L1983) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1255-L1256)

```diff
-       gIF(FF, cF) {
-         return this.width = FF, this.height = cF, this
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const bb = Date.now(),
+           Lb = bb - this._intervalWindowStart;
+         return this._rateCapWindowMs > Lb && Lb >= 0 || (this._intervalWindowStart = bb, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1258-L1259` → after: `L1985-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1985-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1985-L1991) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1258-L1259)

```diff
-       set(FF, cF) {
-         return this.gIF(FF, cF)
+       flush() {
+         var bb = this;
+         return cQ((function*() {
+           if (!bb._instance.isDisabled) return bb._flushPromise || (bb._flushPromise = bb._flushInner().finally((() => {
+             bb._flushPromise = null
+           }))), bb._flushPromise
+         }))()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1261-L1262` → after: `L1993-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1993-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L1993-L2017) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1261-L1262)

```diff
-       multiplyByFloats(FF, cF) {
-         return new KF(this.width * FF, this.height * cF)
+       _flushInner() {
+         var bb = this;
+         return cQ((function*() {
+           var Lb;
+           bb._flushTimer.clear();
+           let Qb = null !== (Lb = bb._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Lb ? Lb : [];
+           if (0 === Qb.length) return;
+           const Yb = Qb.length;
+           let Vb = 0;
+           for (; Qb.length > 0 && Yb > Vb;) {
+             var Hb, Sb;
+             const Lb = bb._queueGeneration;
+             bb._evictedSinceAdvance = 0;
+             const Yb = Math.min(Qb.length, bb._maxBatchRecordsPerPost),
+               rb = Qb.slice(0, Yb),
+               fb = gS(rb.map((bb => bb.record)), bb._buildResourceAttributes(), null !== (Hb = bb._scopeName) && void 0 !== Hb ? Hb : bb._instance.getLibraryId(), bb._instance.getLibraryVersion()),
+ ... (9 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1264-L1265` → after: `L2019-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L2019-L2026) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1264-L1265)

```diff
-       clone() {
-         return new KF(this.width, this.height)
+       _persistQueueAdvance(bb) {
+         var Lb = this;
+         return cQ((function*() {
+           var Qb;
+           const Yb = Math.max(0, bb - Lb._evictedSinceAdvance),
+             Vb = null !== (Qb = Lb._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Qb ? Qb : [];
+           Lb._instance.setPersistedProperty(fQ.LogsQueue, Vb.slice(Yb)), yield Lb._waitForStoragePersist()
+         }))()
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1267-L1268` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L2028-L2029) · [Before (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1267-L1268)

```diff
-       equals(FF) {
-         return !!FF && (this.width === FF.width && this.height === FF.height)
+       _buildResourceAttributes() {
+         return PS(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1270-L1271` → after: `L2031-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2031-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L2031-L2035) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1270-L1271)

```diff
-       get surface() {
-         return this.width * this.height
+       _enqueue(bb) {
+         var Lb;
+         if (this._instance.optedOut) return;
+         const Qb = null !== (Lb = this._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Lb ? Lb : [];
+         this._maxQueueSize > Qb.length || (Qb.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Qb.push(bb), this._instance.setPersistedProperty(fQ.LogsQueue, Qb), this._maxBufferSize > Qb.length || this._retryAfter.isOpen()  … [truncated]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1273-L1274` → after: `L2037-L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2037-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L2037-L2038) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1273-L1274)

```diff
-       static Zero() {
-         return new KF(0, 0)
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
```
