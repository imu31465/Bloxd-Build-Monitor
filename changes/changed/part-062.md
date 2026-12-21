# Changed — Bundle Modifications Report (Part 062 / 145)

- **Updated at**: `2026-12-21T13:26 JST`
- **Part**: `62 / 145` (**423** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 061](part-061.md) · [Part 063 →](part-063.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (wnn0nb.b9159c50 → dgk76.0ac415f8 · continued)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (2330 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L31-L32)

```diff
-         const te = ye ? Pe : Pe * Float32Array.BYTES_PER_ELEMENT,
-           se = Me ? ye ? Me : Me * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         const Tk = Qk ? Rk : Rk * Float32Array.BYTES_PER_ELEMENT,
+           yk = rk ? Qk ? rk : rk * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
```

#### 6. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L56)

```diff
-           qe.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+           Yk.b.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
```

#### 7. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L64)

```diff
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ee, Me ? Pe : Pe * Float32Array.BYTES_PER_ELEMENT, Ne ? Ne * this.byteStride : void 0), this._data = 0 === Pe && void 0 === Ne ? ee : null)
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, kk, rk ? Rk : Rk * Float32Array.BYTES_PER_ELEMENT, jk ? jk * this.byteStride : void 0), this._data = 0 === Rk && void 0 === jk ? kk : null)
```

#### 8. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L97-L98) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L97-L98)

```diff
-         const Ve = (0, ye.q)(this.type);
-         He ? (this._size = Le || (Ye ? Ye / Ve : se(Ne)), this.byteStride = Ye || this._buffer.byteStride || this._size * Ve, this.byteOffset = Re || 0) : (this._size = Le || Ye || se(Ne), this.byteStride = Ye ? Ye * Ve : this._buffer.byteStride || this._size * Ve, this.byteOffse … [truncated]
+         const dk = (0, Qk.l)(this.type);
+         bk ? (this._size = Ek || (wk ? wk / dk : yk(jk)), this.byteStride = wk || this._buffer.byteStride || this._size * dk, this.byteOffset = Ck || 0) : (this._size = Ek || wk || yk(jk), this.byteStride = wk ? wk * dk : this._buffer.byteStride || this._size * dk, this.byteOffse … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L119)

```diff
-             throw new Error(`Invalid vertex buffer type '${ee}'`)
+             throw new Error(`Invalid vertex buffer type '${kk}'`)
```

#### 10. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L139)

```diff
-         return Ne ? (0, ye.n)(Ne, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ee, Pe) : null
+         return jk ? (0, Qk.h)(jk, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, kk, Rk) : null
```

#### 11. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L148)

```diff
-         return this.byteStride / (0, ye.q)(this.type)
+         return this.byteStride / (0, Qk.l)(this.type)
```

#### 12. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L150-L151` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L150-L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L150-L151)

```diff
-       qqe() {
-         return this.byteOffset / (0, ye.q)(this.type)
+       BYk() {
+         return this.byteOffset / (0, Qk.l)(this.type)
```

#### 13. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L154)

```diff
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, ye.q)(this.type) : this._size
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Qk.l)(this.type) : this._size
```

#### 14. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L176)

```diff
-         (0, ye.g)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ee, this.normalized, ((ee, Ne) => {
+         (0, Qk.c)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, kk, this.normalized, ((kk, jk) => {
```

#### 15. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L213)

```diff
-       return (0, ye.q)(ee)
+       return (0, Qk.l)(kk)
```

#### 16. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L217)

```diff
-       (0, ye.g)(ee, Pe, Ne, Me, qe, Ye, te, ((ee, Pe) => {
+       (0, Qk.c)(kk, Rk, jk, rk, Yk, wk, Tk, ((kk, Rk) => {
```

#### 17. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L223)

```diff
-       return (0, ye.n)(ee, Pe, Ne, Me, qe, Ye, te, le)
+       return (0, Qk.h)(kk, Rk, jk, rk, Yk, wk, Tk, ck)
```

#### 18. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L232)

```diff
-   43218: (ee, Pe, Ne) => {
+   43395: (kk, Rk, jk) => {
```

#### 19. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L235-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L236-L239) · [Before (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L235-L239)

```diff
-       g: () => le,
-       j: () => Re,
-       n: () => se,
-       q: () => te,
-       r: () => Qe
+       e: () => Ck,
+       h: () => yk,
+       l: () => Tk,
+       p: () => Uk
```

#### 20. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L241-L242` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L241-L242) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L241-L242)

```diff
-     var Me = Ne(42956),
-       qe = Ne(43220);
+     var rk = jk(43185),
+       Yk = jk(43400);
```

#### 21. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L248)

```diff
-           return Me && (Pe = Math.max(Pe / 127, -1)), Pe
+           return rk && (Rk = Math.max(Rk / 127, -1)), Rk
```

#### 22. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L252)

```diff
-           return Me && (Pe /= 255), Pe
+           return rk && (Rk /= 255), Rk
```

#### 23. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L256)

```diff
-           return Me && (Pe = Math.max(Pe / 32767, -1)), Pe
+           return rk && (Rk = Math.max(Rk / 32767, -1)), Rk
```

#### 24. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L260)

```diff
-           return Me && (Pe /= 65535), Pe
+           return rk && (Rk /= 65535), Rk
```

#### 25. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L263)

```diff
-           return (0, qe.d)(ee.getUint16(Ne, !0));
+           return (0, Yk.e)(kk.getUint16(jk, !0));
```

#### 26. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L271)

```diff
-           throw new Error(`Invalid component type ${Pe}`)
+           throw new Error(`Invalid component type ${Rk}`)
```

#### 27. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L290)

```diff
-           ee.setUint16(Ne, (0, qe.j)(ye), !0);
+           kk.setUint16(jk, (0, Yk.k)(Qk), !0);
```

#### 28. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L302)

```diff
-           throw new Error(`Invalid component type ${Pe}`)
+           throw new Error(`Invalid component type ${Rk}`)
```

#### 29. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L320)

```diff
-           throw new Error(`Invalid type '${ee}'`)
+           throw new Error(`Invalid type '${kk}'`)
```

#### 30. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L364)

```diff
-           return 0 !== (3 & Pe) && (Me.c.Warn("Float array must be aligned to 4-bytes border"), Qe = !0), Qe ? new Float32Array(ee.buffer.slice(Pe, Pe + Re * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ee.buffer, Pe, Re)
+           return 0 !== (3 & Rk) && (rk.b.Warn("Float array must be aligned to 4-bytes border"), Uk = !0), Uk ? new Float32Array(kk.buffer.slice(Rk, Rk + Ck * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(kk.buffer, Rk, Ck)
```

#### 31. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L391)

```diff
-               throw new Error(`Invalid component type '${ee}'`)
+               throw new Error(`Invalid component type '${kk}'`)
```

#### 32. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L422)

```diff
-       return 1 !== Qe && 0 !== (me & Qe - 1) && (Me.c.Warn("Array must be aligned to border of element size. Data will be copied."), se = !0), se ? new xe(Le.slice(me, me + Re * Qe)) : new xe(Le, me, Re)
+       return 1 !== Uk && 0 !== (Gk & Uk - 1) && (rk.b.Warn("Array must be aligned to border of element size. Data will be copied."), yk = !0), yk ? new Ak(Ek.slice(Gk, Gk + Ck * Uk)) : new Ak(Ek, Gk, Ck)
```

#### 33. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L435) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L435)

```diff
-         if (0 !== (3 & Pe)) return Me.c.Warn("Float array must be aligned to 4-bytes border"), void Qe.set(new Float32Array(ee.buffer.slice(Pe, Pe + Re * Float32Array.BYTES_PER_ELEMENT)));
+         if (0 !== (3 & Rk)) return rk.b.Warn("Float array must be aligned to 4-bytes border"), void Uk.set(new Float32Array(kk.buffer.slice(Rk, Rk + Ck * Float32Array.BYTES_PER_ELEMENT)));
```

#### 34. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L453)

```diff
-   43055: (ee, Pe, Ne) => {
+   43261: (kk, Rk, jk) => {
```

#### 35. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L455) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L455)

```diff
-       d: () => Me
+       b: () => rk
```

#### 36. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L467)

```diff
-   43366: (ee, Pe, Ne) => {
+   43552: (kk, Rk, jk) => {
```

#### 37. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L469)

```diff
-       d: () => he
+       e: () => Lk
```

#### 38. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L471-L482` → after: `L471-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L471-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L471-L482) · [Before (L471-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L471-L482)

```diff
-     var Me = Ne(43148),
-       qe = Ne(43155),
-       ye = Ne(43258),
-       Ye = Ne(42938),
-       te = Ne(43110),
-       le = Ne(43372),
-       se = Ne(42956),
-       Qe = Ne(43e3),
-       xe = Ne(43378),
-       Re = Ne(43340),
-       Le = Ne(43088),
-       me = Ne(43177);
+     var rk = jk(43345),
+       Yk = jk(43352),
+       Qk = jk(43435),
+       wk = jk(43169),
+       Tk = jk(43312),
+       ck = jk(43554),
+       yk = jk(43185),
+       Uk = jk(43216),
+       Ak = jk(43556),
+       Ck = jk(43535),
+       Ek = jk(43283),
+       Gk = jk(43369);
```

#### 39. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L485)

```diff
-       let Pe, Ne, he, ue, He, Xe, de, Ve, Fe, Se, Ze, je, Ke, ze, We, ke, De, Je, ve = le.b,
+       let Rk, jk, Lk, Dk, bk, Bk, Ik, dk, lk, Sk, qk, nk, Kk, ak, pk, zk, Fk, Hk, Zk = ck.c,
```

#### 40. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L526)

```diff
-           if (this.mode === ee.PERSPECTIVE_CAMERA) this.fovMode === ee.FOVMODE_VERTICAL_FIXED ? (Ne = 2 * this.minZ * Math.tan(this.fov / 2), Pe = this.IH().getAspectRatio(this) * Ne) : (Pe = 2 * this.minZ * Math.tan(this.fov / 2), Ne = Pe / this.IH().getAspectRatio(this));
+           if (this.mode === kk.PERSPECTIVE_CAMERA) this.fovMode === kk.FOVMODE_VERTICAL_FIXED ? (jk = 2 * this.minZ * Math.tan(this.fov / 2), Rk = this.YB().getAspectRatio(this) * jk) : (Rk = 2 * this.minZ * Math.tan(this.fov / 2), jk = Rk / this.YB().getAspectRatio(this));
```

#### 41. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L528-L529` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L528-L529) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L528-L529)

```diff
-             const ee = this.IH().getRenderWidth() / 2,
-               Me = this.IH().getRenderHeight() / 2;
+             const kk = this.YB().getRenderWidth() / 2,
+               rk = this.YB().getRenderHeight() / 2;
```

#### 42. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L584)

```diff
-           (0, Le.b)(), super(Pe, qe, !1), this.inputs = (0, Me.l)(this, pe), this._position = (0, Me.l)(this, Ae, te.q.Zero()), this._upVector = ((0, Me.l)(this, ne), (0, Me.l)(this, Ue, te.q.Up())), this.oblique = ((0, Me.l)(this, we), null), this._orthoLeft = null, this._orthoR … [truncated]
+           (0, Ek.e)(), super(Rk, Yk, !1), this.inputs = (0, rk.j)(this, tk), this._position = (0, rk.j)(this, Xk, Tk.q.Zero()), this._upVector = ((0, rk.j)(this, xk), (0, rk.j)(this, Jk, Tk.q.Up())), this.oblique = ((0, rk.j)(this, Nk), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L599)

```diff
-           return "uL"
+           return "kE"
```

#### 44. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L631)

```diff
-           ee || super._updateCache(), this._cache.position.hC(this.position), this._cache.upVector.hC(this.upVector)
+           kk || super._updateCache(), this._cache.position.U_(this.position), this._cache.upVector.U_(this.upVector)
```

#### 45. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L643)

```diff
-           const Me = this.IH();
+           const rk = this.YB();
```

#### 46. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L678)

```diff
-           return !ee.isReusable() && this._postProcesses.indexOf(ee) > -1 ? (se.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Pe || Pe < 0 ? this._postProcesses.push(ee) : null === this._postProcesses[Pe] ? this._postProcesses[Pe] = ee : … [truncated]
+           return !kk.isReusable() && this._postProcesses.indexOf(kk) > -1 ? (yk.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Rk || Rk < 0 ? this._postProcesses.push(kk) : null === this._postProcesses[Rk] ? this._postProcesses[Rk] = kk : … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L681` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L681) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L681)

```diff
-           const Pe = this._postProcesses.indexOf(ee); - 1 !== Pe && (this._postProcesses[Pe] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.Nqe(), this._cascadePostProcessesToRigCams()
+           const Rk = this._postProcesses.indexOf(kk); - 1 !== Rk && (this._postProcesses[Rk] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.DYk(), this._cascadePostProcessesToRigCams()
```

#### 48. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L687)

```diff
-           return te.c.Identity()
+           return Tk.e.Identity()
```

#### 49. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L690)

```diff
-           return !ee && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.W4().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
+           return !kk && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.e_().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L702-L704` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L702-L704) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L702-L704)

```diff
-           const Me = this.IH(),
-             qe = this.W4(),
-             ye = Me.mC;
+           const rk = this.YB(),
+             Yk = this.e_(),
+             Qk = rk.y_;
```

#### 51. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L707)

```diff
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Me.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Pe = qe.useRightHandedSystem ? te.c.PerspectiveFovRHToRef … [truncated]
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = rk.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Rk = Yk.useRightHandedSystem ? Tk.e.PerspectiveFovRHToRef … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L711)

```diff
-             qe.useRightHandedSystem ? this.oblique ? te.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ee, this.orthoRight ?? ee, this.orthoBottom ?? -Pe, this.orthoTop ?? Pe, ye ? Ne : this.minZ, ye ? this.minZ : Ne, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+             Yk.useRightHandedSystem ? this.oblique ? Tk.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -kk, this.orthoRight ?? kk, this.orthoBottom ?? -Rk, this.orthoTop ?? Rk, Qk ? jk : this.minZ, Qk ? this.minZ : jk, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L722)

```diff
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? Re.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Re.c.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? Ck.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Ck.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 54. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L737)

```diff
-           throw (0, Qe.m)("Ray")
+           throw (0, Uk.o)("Ray")
```

#### 55. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L740)

```diff
-           throw (0, Qe.m)("Ray")
+           throw (0, Uk.o)("Ray")
```

#### 56. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L744)

```diff
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.W4().stopAnimation(this), this.W4().removeCamera … [truncated]
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.e_().stopAnimation(this), this.e_().removeCamera … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L763)

```diff
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.W4().IH().releaseRenderPassId(this.renderPassId), super.dispose(Pe, Ne)
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.e_().YB().releaseRenderPassId(this.renderPassId), super.dispose(Rk, jk)
```

#### 58. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L800)

```diff
-           return te.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.IH().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+           return Tk.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.YB().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L809)

```diff
-           for (let ee = 0; ee < this._rigCameras.length; ee++) this._rigCameras[ee].minZ = this.minZ, this._rigCameras[ee].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ee].fov = this.fov, this._rigCameras[ee].upVector.hC(this.upVector);
+           for (let kk = 0; kk < this._rigCameras.length; kk++) this._rigCameras[kk].minZ = this.minZ, this._rigCameras[kk].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[kk].fov = this.fov, this._rigCameras[kk].upVector.U_(this.upVector);
```

#### 60. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L814-L815` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L814-L815) · [Before (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L814-L815)

```diff
-           const ee = me.e.Serialize(this);
-           return ee.uniqueId = this.uniqueId, ee.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ee), this.inputs && this.inputs.serialize(ee), me.e.AppendSerializedAnimations(this, ee), ee.FR = this.serializeAnimationRanges(), ee.isEnabled = this.isEnab … [truncated]
+           const kk = Gk.d.Serialize(this);
+           return kk.uniqueId = this.uniqueId, kk.type = this.getClassName(), this.parent && this.parent._serializeAsParent(kk), this.inputs && this.inputs.serialize(kk), Gk.d.AppendSerializedAnimations(this, kk), kk.AC = this.serializeAnimationRanges(), kk.isEnabled = this.isEnab … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L819` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L819) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L819)

```diff
-           const Me = me.e.Clone(ee.GetConstructorFromName(this.getClassName(), Pe, this.W4(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           const rk = Gk.d.Clone(kk.GetConstructorFromName(this.getClassName(), Rk, this.e_(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
```

#### 62. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L822)

```diff
-         yqe(ee) {
+         IYk(kk) {
```

#### 63. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L835)

```diff
-           const Ye = le.b.Construct(Pe, Ne, Me, {
+           const wk = ck.c.Construct(Rk, jk, rk, {
```

#### 64. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L845)

```diff
-           let ee = this.W4().useRightHandedSystem ? -1 : 1;
+           let kk = this.e_().useRightHandedSystem ? -1 : 1;
```

#### 65. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L850)

```diff
-         Pe = [(0, qe.G)("position")], Ne = [(0, qe.G)("upVector")], he = [(0, qe.K)()], ue = [(0, qe.K)()], He = [(0, qe.K)()], Xe = [(0, qe.K)()], de = [(0, qe.K)()], Ve = [(0, qe.K)()], Fe = [(0, qe.K)()], Se = [(0, qe.K)()], Ze = [(0, qe.K)()], je = [(0, qe.K)()], Ke = [(0, qe … [truncated]
+         Rk = [(0, Yk.J)("position")], jk = [(0, Yk.J)("upVector")], Lk = [(0, Yk.L)()], Dk = [(0, Yk.L)()], bk = [(0, Yk.L)()], Bk = [(0, Yk.L)()], Ik = [(0, Yk.L)()], dk = [(0, Yk.L)()], lk = [(0, Yk.L)()], Sk = [(0, Yk.L)()], qk = [(0, Yk.L)()], nk = [(0, Yk.L)()], Kk = [(0, Yk … [truncated]
```

#### 66. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L860)

```diff
-         }, null, pe), (0, Me.j)(ee, null, ue, {
+         }, null, tk), (0, rk.i)(kk, null, Dk, {
```

#### 67. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L870)

```diff
-         }, null, pe), (0, Me.j)(ee, null, He, {
+         }, null, tk), (0, rk.i)(kk, null, bk, {
```

#### 68. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L880)

```diff
-         }, null, pe), (0, Me.j)(ee, null, Xe, {
+         }, null, tk), (0, rk.i)(kk, null, Bk, {
```

#### 69. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L890) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L890)

```diff
-         }, null, pe), (0, Me.j)(ee, null, Ze, {
+         }, null, tk), (0, rk.i)(kk, null, qk, {
```

#### 70. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L900` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L900) · [Before (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L900)

```diff
-         }, null, pe), (0, Me.j)(ee, null, je, {
+         }, null, tk), (0, rk.i)(kk, null, nk, {
```

#### 71. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L910)

```diff
-         }, null, pe), (0, Me.j)(null, null, Pe, {
+         }, null, tk), (0, rk.i)(null, null, Rk, {
```

#### 72. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L923)

```diff
-         }, Ae, ne), (0, Me.j)(null, null, Ne, {
+         }, Xk, xk), (0, rk.i)(null, null, jk, {
```

#### 73. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L936)

```diff
-         }, Ue, we), (0, Me.j)(null, null, de, {
+         }, Jk, Nk), (0, rk.i)(null, null, Ik, {
```

#### 74. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L949) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L949)

```diff
-         }, Ee, Te), (0, Me.j)(null, null, Ve, {
+         }, vk, fk), (0, rk.i)(null, null, dk, {
```

#### 75. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L962)

```diff
-         }, oe, ge), (0, Me.j)(null, null, Fe, {
+         }, ik, Vk), (0, rk.i)(null, null, lk, {
```

#### 76. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L975` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L975) · [Before (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L975)

```diff
-         }, Ge, re), (0, Me.j)(null, null, Se, {
+         }, sk, uk), (0, rk.i)(null, null, Sk, {
```

#### 77. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L988` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L988) · [Before (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L988)

```diff
-         }, Be, Ce), (0, Me.j)(null, null, Ke, {
+         }, Pk, mk), (0, rk.i)(null, null, Kk, {
```

#### 78. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1001) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1001)

```diff
-         }, fe, Ie), (0, Me.j)(null, null, ze, {
+         }, hk, gk), (0, rk.i)(null, null, ak, {
```

#### 79. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1014) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1014)

```diff
-         }, ie, Oe), (0, Me.j)(null, null, We, {
+         }, ek, Wk), (0, rk.i)(null, null, pk, {
```

#### 80. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1027) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1027)

```diff
-         }, ce, ae), (0, Me.j)(null, null, ke, {
+         }, Ok, Mk), (0, rk.i)(null, null, zk, {
```

#### 81. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1040)

```diff
-         }, be, eP), (0, Me.j)(null, null, De, {
+         }, kR, RR), (0, rk.i)(null, null, Fk, {
```

#### 82. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1053)

```diff
-         }, PP, NP), (0, Me.j)(null, null, Je, {
+         }, jR, rR), (0, rk.i)(null, null, Hk, {
```

#### 83. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1073` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1073) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1073)

```diff
-         throw (0, Qe.m)("UniversalCamera")
+         throw (0, Uk.o)("UniversalCamera")
```

#### 84. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1077)

```diff
-   43404: (ee, Pe, Ne) => {
+   43578: (kk, Rk, jk) => {
```

#### 85. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1079-L1080` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1079-L1080) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1079-L1080)

```diff
-       e: () => Ye,
-       h: () => te
+       d: () => wk,
+       e: () => Tk
```

#### 86. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1082-L1084` → after: `L1082-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1082-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1082-L1084) · [Before (L1082-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1082-L1084)

```diff
-     var Me = Ne(42956),
-       qe = Ne(43177),
-       ye = Ne(43366),
+     var rk = jk(43185),
+       Yk = jk(43369),
+       Qk = jk(43552),
```

#### 87. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1092` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1092) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1092)

```diff
-         this.attached[Pe] ? Me.c.Warn("camera input of type " + Pe + " already exists on camera") : (this.attached[Pe] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(t … [truncated]
+         this.attached[Rk] ? rk.b.Warn("camera input of type " + Rk + " already exists on camera") : (this.attached[Rk] = kk, kk.camera = this.camera, kk.checkInputs && (this.checkInputs = this._addCheckInputs(kk.checkInputs.bind(kk))), this.attachedToElement && kk.attachControl(t … [truncated]
```

#### 88. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1118` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1118) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1118)

```diff
-           ee = !ye.d.ForceAttachControlToAlwaysPreventDefault && ee, this.attachedToElement = !0, this.noPreventDefault = ee;
+           kk = !Qk.e.ForceAttachControlToAlwaysPreventDefault && kk, this.attachedToElement = !0, this.noPreventDefault = kk;
```

#### 89. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1141` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1141) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1141)

```diff
-             Me = qe.e.Serialize(ee);
+             rk = Yk.d.Serialize(kk);
```

#### 90. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1154` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1154) · [Before (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1154)

```diff
-                 ye = qe.e.Parse((() => new Ne), Me, null);
+                 Qk = Yk.d.Parse((() => new jk), rk, null);
```

#### 91. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1162) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1162)

```diff
-               const Me = qe.e.Parse((() => new Pe), ee, null);
+               const rk = Yk.d.Parse((() => new Rk), kk, null);
```

#### 92. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1169` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1169) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1169)

```diff
-   43391: (ee, Pe, Ne) => {
+   43571: (kk, Rk, jk) => {
```

#### 93. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1173` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1173) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1173)

```diff
-     var Me = Ne(43110);
+     var rk = jk(43312);
```

#### 94. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1176` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1176) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1176)

```diff
-         this._cameraPosition = Pe, this._behavior = Ne, this.activeInput = !1, this.speed = 1, this.Yqe = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+         this._cameraPosition = Rk, this._behavior = jk, this.activeInput = !1, this.speed = 1, this.dYk = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
```

#### 95. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1179` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1179) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1179)

```diff
-         const ee = this._scene.IH().getDeltaTime(),
+         const kk = this._scene.YB().getDeltaTime(),
```

#### 96. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1181-L1183` → after: `L1181-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1181-L1183) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1181-L1183)

```diff
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.pC(0), this.rotationDeltaCurrentFrame.pC(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.gNe(this._calculateCurrentVelocity(this._p … [truncated]
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.B_(0), this.rotationDeltaCurrentFrame.B_(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.jrk(this._calculateCurrentVelocity(this._p … [truncated]
```

#### 97. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1186` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1186) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1186)

```diff
-         this._rotationVelocity.pC(0), this.rotationAccumulatedPixels.pC(0)
+         this._rotationVelocity.B_(0), this.rotationAccumulatedPixels.B_(0)
```

#### 98. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1189` → after: `L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1189) · [Before (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1189)

```diff
-         this._panVelocity.pC(0), this.panAccumulatedPixels.pC(0)
+         this._panVelocity.B_(0), this.panAccumulatedPixels.B_(0)
```

#### 99. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1198` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1198) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1198)

```diff
-         const Pe = this._scene.IH().getDeltaTime(),
+         const Rk = this._scene.YB().getDeltaTime(),
```

#### 100. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1209` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1209) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1209)

```diff
-         return ee > 0 ? ee : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+         return kk > 0 ? kk : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
```

#### 101. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1213)

```diff
-         const qe = this._scene.IH().getDeltaTime(),
+         const Yk = this._scene.YB().getDeltaTime(),
```

#### 102. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1219)

```diff
-           Me += Pe / ye * (ee > 0 ? (1 - Ye) / ee : 1)
+           rk += Rk / Qk * (kk > 0 ? (1 - wk) / kk : 1)
```

#### 103. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1225) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1225)

```diff
-   43395: (ee, Pe, Ne) => {
+   43573: (kk, Rk, jk) => {
```

#### 104. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1227` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1227) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1227)

```diff
-       e: () => Me
+       b: () => rk
```

#### 105. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1339` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1339) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1339)

```diff
-   43362: (ee, Pe, Ne) => {
+   43549: (kk, Rk, jk) => {
```

#### 106. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1341` → after: `L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1341) · [Before (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1341)

```diff
-       e: () => me
+       c: () => Gk
```

#### 107. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1343-L1350` → after: `L1343-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1343-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1343-L1350) · [Before (L1343-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1343-L1350)

```diff
-     var Me = Ne(43148),
-       qe = Ne(43155),
-       ye = Ne(43366),
-       Ye = Ne(43110),
-       te = Ne(43117),
-       le = Ne(43384),
-       se = Ne(43391),
-       Qe = Ne(43395);
+     var rk = jk(43345),
+       Yk = jk(43352),
+       Qk = jk(43552),
+       wk = jk(43312),
+       Tk = jk(43317),
+       ck = jk(43565),
+       yk = jk(43571),
+       Uk = jk(43573);
```

#### 108. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1353` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1353) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1353)

```diff
-         super(ee, Pe, Ne), this.input = new Qe.e({
+         super(kk, Rk, jk), this.input = new Uk.b({
```

#### 109. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1381` → after: `L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1381) · [Before (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1381)

```diff
-     const Re = Ye.c.Zero(),
+     const Ck = wk.e.Zero(),
```

#### 110. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1385` → after: `L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1385) · [Before (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1385)

```diff
-       let Pe, Ne, se, Qe, me = ye.d,
+       let Rk, jk, yk, Uk, Gk = Qk.e,
```

#### 111. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1402` → after: `L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1402) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1402)

```diff
-           super(ee, Pe, Ne, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Ye.q(0, 0, 0), this.cameraRotation = new Ye.o(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Me.l)(this, he, !1), this.rotation = (( … [truncated]
+           super(kk, Rk, jk, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new wk.q(0, 0, 0), this.cameraRotation = new wk.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, rk.j)(this, Lk, !1), this.rotation = (( … [truncated]
```

#### 112. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1406-L1407` → after: `L1406-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1406-L1407) · [Before (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1406-L1407)

```diff
-           const Pe = Ye.k.Cz[0],
-             Ne = Ye.k.Cz[1];
+           const Rk = wk.l.jF[0],
+             jk = wk.l.jF[1];
```

#### 113. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1422` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1422) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1422)

```diff
-           return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cam … [truncated]
+           return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cam … [truncated]
```

#### 114. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1430` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1430) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1430)

```diff
-           Pe ? this._cache.lockedTarget ? this._cache.lockedTarget.hC(Pe) : this._cache.lockedTarget = Pe.clone() : this._cache.lockedTarget = null, this._cache.rotation.hC(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.hC(this.rotationQuaternion)
+           Rk ? this._cache.lockedTarget ? this._cache.lockedTarget.U_(Rk) : this._cache.lockedTarget = Rk.clone() : this._cache.lockedTarget = null, this._cache.rotation.U_(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.U_(this.rotationQuaternion)
```

#### 115. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1438` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1438) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1438)

```diff
-           const ee = this.IH();
+           const kk = this.YB();
```

#### 116. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1442) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1442)

```diff
-           this.upVector.normalize(), this._initialFocalDistance = ee.subtract(this.position).length(), this.position.z === ee.z && (this.position.z += te.d), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.W4().useRightHandedSystem ? Ye.c.LookAtRHT … [truncated]
+           this.upVector.normalize(), this._initialFocalDistance = kk.subtract(this.position).length(), this.position.z === kk.z && (this.position.z += Tk.e), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.e_().useRightHandedSystem ? wk.e.LookAtRHT … [truncated]
```

#### 117. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1459-L1460` → after: `L1459-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1459-L1460) · [Before (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1459-L1460)

```diff
-           if (this.parent) return this.parent.getWorldMatrix().invertToRef(Ye.k.Matrix[0]), Ye.q.TransformNormalToRef(this.cameraDirection, Ye.k.Matrix[0], Ye.k.Cz[0]), this._deferredPositionUpdate.addInPlace(Ye.k.Cz[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
-           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.hC(this._deferredPositionUpdate)
+           if (this.parent) return this.parent.getWorldMatrix().invertToRef(wk.l.Matrix[0]), wk.q.TransformNormalToRef(this.cameraDirection, wk.l.Matrix[0], wk.l.jF[0]), this._deferredPositionUpdate.addInPlace(wk.l.jF[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
+           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.U_(this._deferredPositionUpdate)
```

#### 118. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1465)

```diff
-           ee.panAccumulatedPixels.addInPlace(this.cameraDirection), ee.rotationAccumulatedPixels.x += this.cameraRotation.x, ee.rotationAccumulatedPixels.y += this.cameraRotation.y, ee.computeCurrentFrameDeltas(), this.cameraDirection.hC(ee.panDeltaCurrentFrame), this.cameraRotat … [truncated]
+           kk.panAccumulatedPixels.addInPlace(this.cameraDirection), kk.rotationAccumulatedPixels.x += this.cameraRotation.x, kk.rotationAccumulatedPixels.y += this.cameraRotation.y, kk.computeCurrentFrameDeltas(), this.cameraDirection.U_(kk.panDeltaCurrentFrame), this.cameraRotat … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1467` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1467) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1467)

```diff
-           !Pe && Math.abs(this.cameraDirection.x) < Ne && Math.abs(this.cameraDirection.y) < Ne && Math.abs(this.cameraDirection.z) < Ne && (this.cameraDirection.pC(0), ee.resetPanVelocity());
+           !Rk && Math.abs(this.cameraDirection.x) < jk && Math.abs(this.cameraDirection.y) < jk && Math.abs(this.cameraDirection.z) < jk && (this.cameraDirection.B_(0), kk.resetPanVelocity());
```

#### 120. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1471` → after: `L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1471) · [Before (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1471)

```diff
-           if (this._deferredUpdated = !1, this._deferredRotationUpdate.hC(this.rotation), this._deferredPositionUpdate.hC(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.hC(this.rotationQuaternion), qe && this._updatePosition(), ye) {
+           if (this._deferredUpdated = !1, this._deferredRotationUpdate.U_(this.rotation), this._deferredPositionUpdate.U_(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.U_(this.rotationQuaternion), Yk && this._updatePosition(), Qk) {
```

#### 121. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1476-L1477` → after: `L1476-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1476-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1476-L1477) · [Before (L1476-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1476-L1477)

```diff
-             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.hC(this._deferredRotationUpdate), this.rotationQuaternion) {
-               this._deferredRotationUpdate.lengthSquared() && (Ye.g.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
+             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.U_(this._deferredRotationUpdate), this.rotationQuaternion) {
+               this._deferredRotationUpdate.lengthSquared() && (wk.g.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
```

#### 122. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1480` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1480) · [Before (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1480)

```diff
-           this.cameraDirection.pC(0), this.cameraRotation.set(0, 0), super._checkInputs()
+           this.cameraDirection.B_(0), this.cameraRotation.set(0, 0), super._checkInputs()
```

#### 123. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1483` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1483) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1483)

```diff
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Ye.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : wk.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 124. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1489` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1489) · [Before (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1489)

```diff
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1492)

```diff
-           if (this.W4().useRightHandedSystem ? Ye.c.LookAtRHToRef(ee, Pe, Ne, this._viewMatrix) : Ye.c.LookAtLHToRef(ee, Pe, Ne, this._viewMatrix), this.parent) {
+           if (this.e_().useRightHandedSystem ? wk.e.LookAtRHToRef(kk, Rk, jk, this._viewMatrix) : wk.e.LookAtLHToRef(kk, Rk, jk, this._viewMatrix), this.parent) {
```

#### 126. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1498-L1500` → after: `L1498-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1498-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1498-L1500) · [Before (L1498-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1498-L1500)

```diff
-           if (this.cameraRigMode !== ye.d.RIG_MODE_NONE) {
-             const Ne = new ee(Pe, this.position.clone(), this.W4());
-             return Ne.isRigCamera = !0, Ne.rigParent = this, this.cameraRigMode === ye.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Ye.g), Ne._cameraRigParams = {}, Ne.rotationQuaternion = new Ye.g), Ne.mode = this.mode, Ne.orthoLeft = this.orthoLef … [truncated]
+           if (this.cameraRigMode !== Qk.e.RIG_MODE_NONE) {
+             const jk = new kk(Rk, this.position.clone(), this.e_());
+             return jk.isRigCamera = !0, jk.rigParent = this, this.cameraRigMode === Qk.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new wk.g), jk._cameraRigParams = {}, jk.rotationQuaternion = new wk.g), jk.mode = this.mode, jk.orthoLeft = this.orthoLef … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1508-L1514` → after: `L1508-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1508-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1508-L1514) · [Before (L1508-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1508-L1514)

```diff
-             case ye.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case ye.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case ye.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case ye.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case ye.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const Ne = this.cameraRigMode === ye.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 Me = this.cameraRigMode === ye.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+             case Qk.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+             case Qk.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+             case Qk.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+             case Qk.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+             case Qk.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+               const jk = this.cameraRigMode === Qk.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                 rk = this.cameraRigMode === Qk.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
```

#### 128. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1518-L1519` → after: `L1518-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1518-L1519) · [Before (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1518-L1519)

```diff
-             case ye.d.RIG_MODE_VR:
-               ee.rotationQuaternion && Pe.rotationQuaternion && this.rotationQuaternion ? (ee.rotationQuaternion.hC(this.rotationQuaternion), Pe.rotationQuaternion.hC(this.rotationQuaternion)) : (ee.rotation.hC(this.rotation), Pe.rotation.hC(this.rotation)), ee.position.hC(this.p … [truncated]
+             case Qk.e.RIG_MODE_VR:
+               kk.rotationQuaternion && Rk.rotationQuaternion && this.rotationQuaternion ? (kk.rotationQuaternion.U_(this.rotationQuaternion), Rk.rotationQuaternion.U_(this.rotationQuaternion)) : (kk.rotation.U_(this.rotation), Rk.rotation.U_(this.rotation)), kk.position.U_(this.p … [truncated]
```

#### 129. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1526) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1526)

```diff
-           Ye.c.TranslationToRef(-Me.x, -Me.y, -Me.z, ee._TargetTransformMatrix), ee._TargetTransformMatrix.multiplyToRef(Ye.c.RotationAxis(Ne.upVector, Pe), ee._RigCamTransformMatrix), Ye.c.TranslationToRef(Me.x, Me.y, Me.z, ee._TargetTransformMatrix), ee._RigCamTransformMatrix.m … [truncated]
+           wk.e.TranslationToRef(-rk.x, -rk.y, -rk.z, kk._TargetTransformMatrix), kk._TargetTransformMatrix.multiplyToRef(wk.e.RotationAxis(jk.upVector, Rk), kk._RigCamTransformMatrix), wk.e.TranslationToRef(rk.x, rk.y, rk.z, kk._TargetTransformMatrix), kk._RigCamTransformMatrix.m … [truncated]
```

#### 130. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1533` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1533) · [Before (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1533)

```diff
-         Pe = [(0, qe.K)()], Ne = [(0, qe.G)()], se = [(0, qe.K)()], Qe = [(0, qe.y)("lockedTargetId")], (0, Me.j)(null, null, Pe, {
+         Rk = [(0, Yk.L)()], jk = [(0, Yk.J)()], yk = [(0, Yk.L)()], Uk = [(0, Yk.x)("lockedTargetId")], (0, rk.i)(null, null, Rk, {
```

#### 131. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1546` → after: `L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1546) · [Before (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1546)

```diff
-         }, he, ue), (0, Me.j)(null, null, Ne, {
+         }, Lk, Dk), (0, rk.i)(null, null, jk, {
```

#### 132. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1559) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1559)

```diff
-         }, He, Xe), (0, Me.j)(null, null, se, {
+         }, bk, Bk), (0, rk.i)(null, null, yk, {
```

#### 133. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1572` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1572) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1572)

```diff
-         }, de, Ve), (0, Me.j)(null, null, Qe, {
+         }, Ik, dk), (0, rk.i)(null, null, Uk, {
```

#### 134. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1591` → after: `L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1591) · [Before (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1591)

```diff
-       })(), ee._RigCamTransformMatrix = new Ye.c, ee._TargetTransformMatrix = new Ye.c, ee._TargetFocalPoint = new Ye.q, ee
+       })(), kk._RigCamTransformMatrix = new wk.e, kk._TargetTransformMatrix = new wk.e, kk._TargetFocalPoint = new wk.q, kk
```

#### 135. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1594` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1594) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1594)

```diff
-   43440: (ee, Pe, Ne) => {
+   43614: (kk, Rk, jk) => {
```

#### 136. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1596) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1596)

```diff
-       b: () => Me
+       e: () => rk
```

#### 137. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1604)

```diff
-   43281: (ee, Pe, Ne) => {
+   43458: (kk, Rk, jk) => {
```

#### 138. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1606) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1606)

```diff
-       e: () => ye
+       b: () => Qk
```

#### 139. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1608-L1609` → after: `L1608-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1608-L1609) · [Before (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1608-L1609)

```diff
-     var Me = Ne(43110),
-       qe = Ne(43286);
+     var rk = jk(43312),
+       Yk = jk(43466);
```

#### 140. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1617-L1618` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1617-L1618) · [Before (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1617-L1618)

```diff
-         if (!this.pickedMesh || Pe && !this.pickedMesh.isVerticesDataPresent(qe.o.NormalKind)) return null;
-         let Ne, ye = this.pickedMesh.tqe();
+         if (!this.pickedMesh || Rk && !this.pickedMesh.isVerticesDataPresent(Yk.i.NormalKind)) return null;
+         let jk, Qk = this.pickedMesh.lYk();
```

#### 141. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1620-L1622` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1620-L1622) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1620-L1622)

```diff
-         const Ye = Me.k.Cz[0],
-           te = Me.k.Cz[1],
-           le = Me.k.Cz[2];
+         const wk = rk.l.jF[0],
+           Tk = rk.l.jF[1],
+           ck = rk.l.jF[2];
```

#### 142. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1624-L1627` → after: `L1624-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1624-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1624-L1627) · [Before (L1624-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1624-L1627)

```diff
-           const ee = this.pickedMesh.getVerticesData(qe.o.NormalKind);
-           let Pe = ye ? Me.q.FromArrayToRef(ee, 3 * ye[3 * this.faceId], Ye) : Ye.gNe(ee[3 * this.faceId * 3], ee[3 * this.faceId * 3 + 1], ee[3 * this.faceId * 3 + 2]),
-             se = ye ? Me.q.FromArrayToRef(ee, 3 * ye[3 * this.faceId + 1], te) : te.gNe(ee[3 * (3 * this.faceId + 1)], ee[3 * (3 * this.faceId + 1) + 1], ee[3 * (3 * this.faceId + 1) + 2]),
-             Qe = ye ? Me.q.FromArrayToRef(ee, 3 * ye[3 * this.faceId + 2], le) : le.gNe(ee[3 * (3 * this.faceId + 2)], ee[3 * (3 * this.faceId + 2) + 1], ee[3 * (3 * this.faceId + 2) + 2]);
+           const kk = this.pickedMesh.getVerticesData(Yk.i.NormalKind);
+           let Rk = Qk ? rk.q.FromArrayToRef(kk, 3 * Qk[3 * this.faceId], wk) : wk.jrk(kk[3 * this.faceId * 3], kk[3 * this.faceId * 3 + 1], kk[3 * this.faceId * 3 + 2]),
+             yk = Qk ? rk.q.FromArrayToRef(kk, 3 * Qk[3 * this.faceId + 1], Tk) : Tk.jrk(kk[3 * (3 * this.faceId + 1)], kk[3 * (3 * this.faceId + 1) + 1], kk[3 * (3 * this.faceId + 1) + 2]),
+             Uk = Qk ? rk.q.FromArrayToRef(kk, 3 * Qk[3 * this.faceId + 2], ck) : ck.jrk(kk[3 * (3 * this.faceId + 2)], kk[3 * (3 * this.faceId + 2) + 1], kk[3 * (3 * this.faceId + 2) + 2]);
```

#### 143. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1630-L1633` → after: `L1630-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1630-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1630-L1633) · [Before (L1630-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1630-L1633)

```diff
-           const ee = this.pickedMesh.getVerticesData(qe.o.PositionKind),
-             Pe = ye ? Me.q.FromArrayToRef(ee, 3 * ye[3 * this.faceId], Ye) : Ye.gNe(ee[3 * this.faceId * 3], ee[3 * this.faceId * 3 + 1], ee[3 * this.faceId * 3 + 2]),
-             se = ye ? Me.q.FromArrayToRef(ee, 3 * ye[3 * this.faceId + 1], te) : te.gNe(ee[3 * (3 * this.faceId + 1)], ee[3 * (3 * this.faceId + 1) + 1], ee[3 * (3 * this.faceId + 1) + 2]),
-             Qe = ye ? Me.q.FromArrayToRef(ee, 3 * ye[3 * this.faceId + 2], le) : le.gNe(ee[3 * (3 * this.faceId + 2)], ee[3 * (3 * this.faceId + 2) + 1], ee[3 * (3 * this.faceId + 2) + 2]),
+           const kk = this.pickedMesh.getVerticesData(Yk.i.PositionKind),
+             Rk = Qk ? rk.q.FromArrayToRef(kk, 3 * Qk[3 * this.faceId], wk) : wk.jrk(kk[3 * this.faceId * 3], kk[3 * this.faceId * 3 + 1], kk[3 * this.faceId * 3 + 2]),
+             yk = Qk ? rk.q.FromArrayToRef(kk, 3 * Qk[3 * this.faceId + 1], Tk) : Tk.jrk(kk[3 * (3 * this.faceId + 1)], kk[3 * (3 * this.faceId + 1) + 1], kk[3 * (3 * this.faceId + 1) + 2]),
+             Uk = Qk ? rk.q.FromArrayToRef(kk, 3 * Qk[3 * this.faceId + 2], ck) : ck.jrk(kk[3 * (3 * this.faceId + 2)], kk[3 * (3 * this.faceId + 2) + 1], kk[3 * (3 * this.faceId + 2) + 2]),
```

#### 144. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1643-L1644` → after: `L1643-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1643-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1643-L1644) · [Before (L1643-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1643-L1644)

```diff
-               const ee = Me.k.Matrix[0];
-               Me.c.FromArrayToRef(Ne, qe, ee), Me.q.TransformNormalToRef(Pe, ee, Pe)
+               const kk = rk.l.Matrix[0];
+               rk.e.FromArrayToRef(jk, Yk, kk), rk.q.TransformNormalToRef(Rk, kk, Rk)
```

#### 145. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1648` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1648) · [Before (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1648)

```diff
-           ee.nonUniformScaling && (Me.k.Matrix[0].hC(Ne), Ne = Me.k.Matrix[0], Ne.setTranslationFromFloats(0, 0, 0), Ne.invert(), Ne.transposeToRef(Me.k.Matrix[1]), Ne = Me.k.Matrix[1]), Me.q.TransformNormalToRef(Pe, Ne, Pe)
+           kk.nonUniformScaling && (rk.l.Matrix[0].U_(jk), jk = rk.l.Matrix[0], jk.setTranslationFromFloats(0, 0, 0), jk.invert(), jk.transposeToRef(rk.l.Matrix[1]), jk = rk.l.Matrix[1]), rk.q.TransformNormalToRef(Rk, jk, Rk)
```

#### 146. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1651` → after: `L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1651) · [Before (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1651)

```diff
-           const Pe = Me.k.Cz[0].hC(Ne);
+           const Rk = rk.l.jF[0].U_(jk);
```

#### 147. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1657)

```diff
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qe.o.UVKind;
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk.i.UVKind;
```

#### 148. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1659` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1659) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1659)

```diff
-         const Pe = this.pickedMesh.tqe();
+         const Rk = this.pickedMesh.lYk();
```

#### 149. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1663-L1666` → after: `L1663-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1663-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1663-L1666) · [Before (L1663-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1663-L1666)

```diff
-         let ye = Me.o.FromArray(Ne, 2 * Pe[3 * this.faceId]),
-           Ye = Me.o.FromArray(Ne, 2 * Pe[3 * this.faceId + 1]),
-           te = Me.o.FromArray(Ne, 2 * Pe[3 * this.faceId + 2]);
-         return ye = ye.scale(this.bu), Ye = Ye.scale(this.bv), te = te.scale(1 - this.bu - this.bv), new Me.o(ye.x + Ye.x + te.x, ye.y + Ye.y + te.y)
+         let Qk = rk.n.FromArray(jk, 2 * Rk[3 * this.faceId]),
+           wk = rk.n.FromArray(jk, 2 * Rk[3 * this.faceId + 1]),
+           Tk = rk.n.FromArray(jk, 2 * Rk[3 * this.faceId + 2]);
+         return Qk = Qk.scale(this.bu), wk = wk.scale(this.bv), Tk = Tk.scale(1 - this.bu - this.bv), new rk.n(Qk.x + wk.x + Tk.x, Qk.y + wk.y + Tk.y)
```

#### 150. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1670) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1670)

```diff
-   43561: (ee, Pe, Ne) => {
+   43729: (kk, Rk, jk) => {
```

#### 151. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1676)

```diff
-   43451: (ee, Pe, Ne) => {
+   43625: (kk, Rk, jk) => {
```

#### 152. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1678)

```diff
-       c: () => Ye
+       d: () => wk
```

#### 153. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1680-L1682` → after: `L1680-L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1680-L1682) · [Before (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1680-L1682)

```diff
-     var Me = Ne(43119),
-       qe = Ne(43110),
-       ye = Ne(43117);
+     var rk = jk(43323),
+       Yk = jk(43312),
+       Qk = jk(43317);
```

#### 154. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1685` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1685) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1685)

```diff
-         this.vectors = (0, Me.c)(8, qe.q.Zero), this.center = qe.q.Zero(), this.centerWorld = qe.q.Zero(), this.extendSize = qe.q.Zero(), this.extendSizeWorld = qe.q.Zero(), this.directions = (0, Me.c)(3, qe.q.Zero), this.vectorsWorld = (0, Me.c)(8, qe.q.Zero), this.minimumWorld  … [truncated]
+         this.vectors = (0, rk.e)(8, Yk.q.Zero), this.center = Yk.q.Zero(), this.centerWorld = Yk.q.Zero(), this.extendSize = Yk.q.Zero(), this.extendSizeWorld = Yk.q.Zero(), this.directions = (0, rk.e)(3, Yk.q.Zero), this.vectorsWorld = (0, rk.e)(8, Yk.q.Zero), this.minimumWorld  … [truncated]
```

#### 155. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1695` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1695) · [Before (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1695)

```diff
-         this.minimum.gNe(Me, ye, Ye), this.maximum.gNe(te, le, se), Qe[0].gNe(Me, ye, Ye), Qe[1].gNe(te, le, se), Qe[2].gNe(te, ye, Ye), Qe[3].gNe(Me, le, Ye), Qe[4].gNe(Me, ye, se), Qe[5].gNe(te, le, Ye), Qe[6].gNe(Me, le, se), Qe[7].gNe(te, ye, se), Pe.addToRef(ee, this.center) … [truncated]
+         this.minimum.jrk(rk, Qk, wk), this.maximum.jrk(Tk, ck, yk), Uk[0].jrk(rk, Qk, wk), Uk[1].jrk(Tk, ck, yk), Uk[2].jrk(Tk, Qk, wk), Uk[3].jrk(rk, ck, wk), Uk[4].jrk(rk, Qk, yk), Uk[5].jrk(Tk, ck, wk), Uk[6].jrk(rk, ck, yk), Uk[7].jrk(Tk, Qk, yk), Rk.addToRef(kk, this.center) … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1718-L1720` → after: `L1718-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1718-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1718-L1720) · [Before (L1718-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1718-L1720)

```diff
-           Pe.hC(this.minimum), Ne.hC(this.maximum);
-           for (let ee = 0; ee < 8; ++ee) ye[ee].hC(Ye[ee]);
-           this.extendSizeWorld.hC(this.extendSize), this.centerWorld.hC(this.center)
+           Rk.U_(this.minimum), jk.U_(this.maximum);
+           for (let kk = 0; kk < 8; ++kk) Qk[kk].U_(wk[kk]);
+           this.extendSizeWorld.U_(this.extendSize), this.centerWorld.U_(this.center)
```

#### 157. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1722` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1722) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1722)

```diff
-           Pe.pC(Number.MAX_VALUE), Ne.pC(-Number.MAX_VALUE);
+           Rk.B_(Number.MAX_VALUE), jk.B_(-Number.MAX_VALUE);
```

#### 158. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1749` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1749) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1749)

```diff
-           Le = -ye.d;
+           Ek = -Qk.e;
```

#### 159. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1804` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1804) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1804)

```diff
-     Ye._TmpVector3 = (0, Me.c)(3, qe.q.Zero)
+     wk._TmpVector3 = (0, rk.e)(3, Yk.q.Zero)
```

#### 160. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1806` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1806) · [Before (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1806)

```diff
-   43446: (ee, Pe, Ne) => {
+   43622: (kk, Rk, jk) => {
```

#### 161. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1808` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1808) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1808)

```diff
-       b: () => xe
+       e: () => Ak
```

#### 162. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1810-L1812` → after: `L1810-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1810-L1812) · [Before (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1810-L1812)

```diff
-     var Me = Ne(43119),
-       qe = Ne(43110),
-       ye = Ne(43451);
+     var rk = jk(43323),
+       Yk = jk(43312),
+       Qk = jk(43625);
```

#### 163. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1818) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1818)

```diff
-         this.minimum.hC(ee), this.maximum.hC(Pe);
+         this.minimum.U_(kk), this.maximum.U_(Rk);
```

#### 164. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1820` → after: `L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1820) · [Before (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1820)

```diff
-         Pe.addToRef(ee, this.center).scaleInPlace(.5), this.radius = .5 * Me, this._update(Ne || qe.c.IdentityReadOnly)
+         Rk.addToRef(kk, this.center).scaleInPlace(.5), this.radius = .5 * rk, this._update(jk || Yk.e.IdentityReadOnly)
```

#### 165. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1837` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1837) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1837)

```diff
-         if (ee.isIdentity()) this.centerWorld.hC(this.center), this.radiusWorld = this.radius;
+         if (kk.isIdentity()) this.centerWorld.U_(this.center), this.radiusWorld = this.radius;
```

#### 166. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1867) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1867)

```diff
-         this._TmpVector3[0].hC(ee), this._TmpVector3[1].gNe(0, 0, Pe), this._TmpVector3[2].hC(ee), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].KMe(this._TmpVector3[1]);
+         this._TmpVector3[0].U_(kk), this._TmpVector3[1].jrk(0, 0, Rk), this._TmpVector3[2].U_(kk), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].frk(this._TmpVector3[1]);
```

#### 167. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1869` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1869) · [Before (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1869)

```diff
-         return Me._worldMatrix = Ne || qe.c.Identity(), Me
+         return rk._worldMatrix = jk || Yk.e.Identity(), rk
```

#### 168. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1872` → after: `L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1872) · [Before (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1872)

```diff
-     Ye._TmpVector3 = (0, Me.c)(3, qe.q.Zero);
+     wk._TmpVector3 = (0, rk.e)(3, Yk.q.Zero);
```

#### 169. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1889` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1889) · [Before (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1889)

```diff
-         this._isLocked = !1, this.boundingBox = new ye.c(ee, Pe, Ne), this.vMe = new Ye(ee, Pe, Ne)
+         this._isLocked = !1, this.boundingBox = new Qk.d(kk, Rk, jk), this.mrk = new wk(kk, Rk, jk)
```

#### 170. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1892) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1892)

```diff
-         this.boundingBox.reConstruct(ee, Pe, Ne), this.vMe.reConstruct(ee, Pe, Ne)
+         this.boundingBox.reConstruct(kk, Rk, jk), this.mrk.reConstruct(kk, Rk, jk)
```

#### 171. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1907` → after: `L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1907) · [Before (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1907)

```diff
-         this._isLocked || (this.boundingBox._update(ee), this.vMe._update(ee))
+         this._isLocked || (this.boundingBox._update(kk), this.mrk._update(kk))
```

#### 172. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1910-L1912` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1910-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1910-L1912) · [Before (L1910-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1910-L1912)

```diff
-         const Ne = xe._TmpVector3[0].hC(ee).KMe(Pe),
-           Me = xe._TmpVector3[1].hC(ee).addInPlace(Pe);
-         return this.boundingBox.reConstruct(Ne, Me, this.boundingBox.getWorldMatrix()), this.vMe.reConstruct(Ne, Me, this.boundingBox.getWorldMatrix()), this
+         const jk = Ak._TmpVector3[0].U_(kk).frk(Rk),
+           rk = Ak._TmpVector3[1].U_(kk).addInPlace(Rk);
+         return this.boundingBox.reConstruct(jk, rk, this.boundingBox.getWorldMatrix()), this.mrk.reConstruct(jk, rk, this.boundingBox.getWorldMatrix()), this
```

#### 173. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1920` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1920) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1920)

```diff
-         const Pe = qe.k.Matrix[0];
+         const Rk = Yk.l.Matrix[0];
```

#### 174. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1922` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1922) · [Before (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1922)

```diff
-         const Ne = qe.k.Cz[0];
+         const jk = Yk.l.jF[0];
```

#### 175. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1926` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1926) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1926)

```diff
-         return this.boundingBox.scale(ee), this.vMe.scale(ee), this
+         return this.boundingBox.scale(kk), this.mrk.scale(kk), this
```

#### 176. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1930-L1931` → after: `L1930-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1930-L1931) · [Before (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1930-L1931)

```diff
-         if ((2 === Pe || 3 === Pe) && this.vMe.isCenterInFrustum(ee)) return !0;
-         if (!this.vMe.isInFrustum(ee)) return !1;
+         if ((2 === Rk || 3 === Rk) && this.mrk.isCenterInFrustum(kk)) return !0;
+         if (!this.mrk.isInFrustum(kk)) return !1;
```

#### 177. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1942) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1942)

```diff
-         return ee._canDoCollision(this.vMe.centerWorld, this.vMe.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+         return kk._canDoCollision(this.mrk.centerWorld, this.mrk.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
```

#### 178. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1945` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1945) · [Before (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1945)

```diff
-         return !!this.vMe.centerWorld && (!!this.vMe.intersectsPoint(ee) && !!this.boundingBox.intersectsPoint(ee))
+         return !!this.mrk.centerWorld && (!!this.mrk.intersectsPoint(kk) && !!this.boundingBox.intersectsPoint(kk))
```

#### 179. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1948-L1949` → after: `L1948-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1948-L1949) · [Before (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1948-L1949)

```diff
-         if (!Ye.Intersects(this.vMe, ee.vMe)) return !1;
-         if (!ye.c.Intersects(this.boundingBox, ee.boundingBox)) return !1;
+         if (!wk.Intersects(this.mrk, kk.mrk)) return !1;
+         if (!Qk.d.Intersects(this.boundingBox, kk.boundingBox)) return !1;
```

#### 180. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1956) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1956)

```diff
-     xe._TmpVector3 = (0, Me.c)(2, qe.q.Zero)
+     Ak._TmpVector3 = (0, rk.e)(2, Yk.q.Zero)
```

#### 181. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1958)

```diff
-   43088: (ee, Pe, Ne) => {
+   43283: (kk, Rk, jk) => {
```

#### 182. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1960) · [Before (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1960)

```diff
-       b: () => ye
+       e: () => Qk
```

#### 183. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1962` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1962) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1962)

```diff
-     var Me = Ne(43016);
+     var rk = jk(43228);
```

#### 184. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1966) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1966)

```diff
-       qe || (qe = !0, Me.d.prototype.getRenderPassNames = function() {
+       Yk || (Yk = !0, rk.e.prototype.getRenderPassNames = function() {
```

#### 185. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1968) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1968)

```diff
-       }, Me.d.prototype.getCurrentRenderPassName = function() {
+       }, rk.e.prototype.getCurrentRenderPassName = function() {
```

#### 186. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1970-L1971` → after: `L1970-L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1970-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1970-L1971) · [Before (L1970-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1970-L1971)

```diff
-       }, Me.d.prototype.createRenderPassId = function(ee) {
-         const Pe = ++Me.d._RenderPassIdCounter;
+       }, rk.e.prototype.createRenderPassId = function(kk) {
+         const Rk = ++rk.e._RenderPassIdCounter;
```

#### 187. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1973) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1973)

```diff
-       }, Me.d.prototype.releaseRenderPassId = function(ee) {
+       }, rk.e.prototype.releaseRenderPassId = function(kk) {
```

#### 188. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1979-L1981)

```diff
-             if (Me._releaseRenderPassId(ee), Me.FW)
-               for (let Pe = 0; Pe < Me.FW.length; ++Pe) {
-                 Me.FW[Pe]._removeDrawWrapper(ee)
+             if (rk._releaseRenderPassId(kk), rk.JF)
+               for (let Rk = 0; Rk < rk.JF.length; ++Rk) {
+                 rk.JF[Rk]._removeDrawWrapper(kk)
```

#### 189. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1989` → after: `L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1989) · [Before (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1989)

```diff
-   43091: (ee, Pe, Ne) => {
+   43291: (kk, Rk, jk) => {
```

#### 190. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1991` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1991) · [Before (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1991)

```diff
-       c: () => ye
+       d: () => Qk
```

#### 191. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1993` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L1993) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L1993)

```diff
-     var Me = Ne(42946);
+     var rk = jk(43176);
```

#### 192. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2012` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2012) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2012)

```diff
-   43096: (ee, Pe, Ne) => {
+   43298: (kk, Rk, jk) => {
```

#### 193. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2014` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2014) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2014)

```diff
-       c: () => ye
+       b: () => Qk
```

#### 194. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2016` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2016) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2016)

```diff
-     var Me = Ne(42946);
+     var rk = jk(43176);
```

#### 195. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2022` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2022) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2022)

```diff
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ee), Ne = ee.is32Bits ? Pe instanceof Uint32Array ? Pe : new Uint32Array(Pe) : Pe instanceof Uint16Array ? Pe : new Uint16Array(Pe), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ne, … [truncated]
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(kk), jk = kk.is32Bits ? Rk instanceof Uint32Array ? Rk : new Uint32Array(Rk) : Rk instanceof Uint16Array ? Rk : new Uint16Array(Rk), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, jk, … [truncated]
```

#### 196. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2030-L2034` → after: `L2030-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2030-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2030-L2034) · [Before (L2030-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2030-L2034)

```diff
-   43104: (ee, Pe, Ne) => {
-     var Me = Ne(42931),
-       qe = Ne(42956),
-       ye = Ne(42946),
-       Ye = Ne(43077);
+   43301: (kk, Rk, jk) => {
+     var rk = jk(43162),
+       Yk = jk(43185),
+       Qk = jk(43176),
+       wk = jk(43273);
```

#### 197. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2089) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2089)

```diff
-         return Pe.isCube ? 6 * Ne + Me : Pe.is3D ? 0 : Ne
+         return Rk.isCube ? 6 * jk + rk : Rk.is3D ? 0 : jk
```

#### 198. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2111` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2111) · [Before (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2111)

```diff
-         Array.isArray(ee) ? this._textures = ee : this._textures = ee ? [ee] : null
+         Array.isArray(kk) ? this._textures = kk : this._textures = kk ? [kk] : null
```

#### 199. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2185` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2185) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2185)

```diff
-                 lqe: Me,
+                 SYk: rk,
```

#### 200. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2302` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2302) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2302)

```diff
-         if (Ye._bindUnboundFramebuffer(ye), Ye.DW > 1) {
+         if (wk._bindUnboundFramebuffer(Qk), wk.mF > 1) {
```

#### 201. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2308` → after: `L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2308) · [Before (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2308)

```diff
-           const ye = void 0 !== Ne ? ee.TEXTURE_CUBE_MAP_POSITIVE_X + Ne : ee.TEXTURE_2D;
+           const Qk = void 0 !== jk ? kk.TEXTURE_CUBE_MAP_POSITIVE_X + jk : kk.TEXTURE_2D;
```

#### 202. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2380` → after: `L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2380) · [Before (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2380)

```diff
-       if (Qe.label = Pe.label, !this._caps.depthTextureExtension) return qe.c.Error("Depth texture is not supported by your browser or hardware."), Qe;
+       if (Uk.label = Rk.label, !this._caps.depthTextureExtension) return Yk.b.Error("Depth texture is not supported by your browser or hardware."), Uk;
```

#### 203. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2388` → after: `L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2388) · [Before (L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2388)

```diff
-         if (15 !== xe.depthTextureFormat && 16 !== xe.depthTextureFormat && 17 !== xe.depthTextureFormat && 13 !== xe.depthTextureFormat && 14 !== xe.depthTextureFormat && 18 !== xe.depthTextureFormat) return qe.c.Error(`Depth texture ${xe.depthTextureFormat} format is not suppor … [truncated]
+         if (15 !== Ak.depthTextureFormat && 16 !== Ak.depthTextureFormat && 17 !== Ak.depthTextureFormat && 13 !== Ak.depthTextureFormat && 14 !== Ak.depthTextureFormat && 18 !== Ak.depthTextureFormat) return Yk.b.Error(`Depth texture ${Ak.depthTextureFormat} format is not suppor … [truncated]
```

#### 204. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2397` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2397) · [Before (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2397)

```diff
-       if (this.DW < 2 || !ee) return 1;
+       if (this.mF < 2 || !kk) return 1;
```

#### 205. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2423` → after: `L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2423) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2423)

```diff
-       se.texParameteri(Qe, se.TEXTURE_MAG_FILTER, xe.mag), se.texParameteri(Qe, se.TEXTURE_MIN_FILTER, xe.min), se.texParameteri(Qe, se.TEXTURE_WRAP_S, se.CLAMP_TO_EDGE), se.texParameteri(Qe, se.TEXTURE_WRAP_T, se.CLAMP_TO_EDGE), this.DW > 1 && (0 === Me ? (se.texParameteri(Qe, s … [truncated]
+       yk.texParameteri(Uk, yk.TEXTURE_MAG_FILTER, Ak.mag), yk.texParameteri(Uk, yk.TEXTURE_MIN_FILTER, Ak.min), yk.texParameteri(Uk, yk.TEXTURE_WRAP_S, yk.CLAMP_TO_EDGE), yk.texParameteri(Uk, yk.TEXTURE_WRAP_T, yk.CLAMP_TO_EDGE), this.mF > 1 && (0 === rk ? (yk.texParameteri(Uk, y … [truncated]
```

#### 206. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2426` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2426) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2426)

```diff
-   43003: (ee, Pe, Ne) => {
+   43219: (kk, Rk, jk) => {
```

#### 207. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2428` → after: `L2428-L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2428-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2428-L2429) · [Before (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2428)

```diff
-       d: () => je,
+       b: () => nk,
+       c: () => Sk,
```

#### 208. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2430-L2432` → after: `L2431-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2431-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2431-L2432) · [Before (L2430-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2430-L2432)

```diff
-       l: () => Ze,
-       j: () => ve,
-       p: () => pe
+       e: () => Zk,
+       h: () => tk
```

#### 209. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2528` → after: `L2528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2528) · [Before (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2528)

```diff
-             Pe.length -= 2, Pe.push(`(${Me}${Ne}${ee})`)
+             Rk.length -= 2, Rk.push(`(${rk}${jk}${kk})`)
```

#### 210. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2631-L2632` → after: `L2631-L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2631-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2631-L2632) · [Before (L2631-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2631-L2632)

```diff
-     var Re = Ne(43e3),
-       Le = Ne(42992);
+     var Ck = jk(43216),
+       Ek = jk(43212);
```

#### 211. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2652` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2652) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2652)

```diff
-             const Ne = Pe.shouldUseHighPrecisionShader; - 1 === ee.indexOf("precision highp float") ? ee = Ne ? "precision highp float;\n" + ee : "precision mediump float;\n" + ee : Ne || (ee = ee.replace("precision highp float", "precision mediump float"));
+             const jk = Rk.shouldUseHighPrecisionShader; - 1 === kk.indexOf("precision highp float") ? kk = jk ? "precision highp float;\n" + kk : "precision mediump float;\n" + kk : jk || (kk = kk.replace("precision highp float", "precision mediump float"));
```

#### 212. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2706` → after: `L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2706) · [Before (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2706)

```diff
-           const Me = "&&" == qe ? new Qe : new se;
+           const rk = "&&" == Yk ? new Uk : new yk;
```

#### 213. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2742` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2742) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2742)

```diff
-                 Me.children.push(Ye), We(ee, Me, Ye, Ne);
+                 rk.children.push(wk), pk(kk, rk, wk, jk);
```

#### 214. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2754` → after: `L2754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2754) · [Before (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2754)

```diff
-                 Me.children.push(Ye), We(ee, Me, Ye, Ne);
+                 rk.children.push(wk), pk(kk, rk, wk, jk);
```

#### 215. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2760` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2760) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2760)

```diff
-                 Pe.children.push(Me), Me.children.push(Ye), We(ee, Me, Ye, Ne);
+                 Rk.children.push(rk), rk.children.push(wk), pk(kk, rk, wk, jk);
```

#### 216. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2789` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2789) · [Before (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2789)

```diff
-       return 0 === ee.processor?.shaderLanguage && (Me.GL_ES = "true"), Me.__VERSION__ = ee.version, Me[ee.platformName] = "true", (0, Le.f)(Me, Pe?.isNDCHalfZRange, Pe?.mC, Pe?.useExactSrgbConversions), Me
+       return 0 === kk.processor?.shaderLanguage && (rk.GL_ES = "true"), rk.__VERSION__ = kk.version, rk[kk.platformName] = "true", (0, Ek.j)(rk, Rk?.isNDCHalfZRange, Rk?.y_, Rk?.useExactSrgbConversions), rk
```

#### 217. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2840` → after: `L2840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2840) · [Before (L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2840)

```diff
-         throw (0, Re.m)("FileTools")
+         throw (0, Ck.o)("FileTools")
```

#### 218. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2844` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2844) · [Before (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2844)

```diff
-   43071: (ee, Pe, Ne) => {
+   43271: (kk, Rk, jk) => {
```

#### 219. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2846` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2846) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2846)

```diff
-       b: () => Me
+       d: () => rk
```

#### 220. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2883` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2883) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2883)

```diff
-   42992: (ee, Pe, Ne) => {
+   43212: (kk, Rk, jk) => {
```

#### 221. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2889` → after: `L2887-L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2887-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2887-L2889) · [Before (L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2889)

```diff
-       k: () => le
+       j: () => Tk,
+       n: () => wk,
+       p: () => ck
```

#### 222. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2891` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2891) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2891)

```diff
-     var Me = Ne(43e3);
+     var rk = jk(43216);
```

#### 223. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2900` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2900) · [Before (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2900)

```diff
-       if (!se) throw (0, Me.m)("FileTools");
+       if (!yk) throw (0, rk.o)("FileTools");
```

#### 224. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2918` → after: `L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2918) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2918)

```diff
-           return Me && ee.set(new Int8Array(Me)), ee
+           return rk && kk.set(new Int8Array(rk)), kk
```

#### 225. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2922` → after: `L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2922) · [Before (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2922)

```diff
-           return Me && ee.set(new Uint8Array(Me)), ee
+           return rk && kk.set(new Uint8Array(rk)), kk
```

#### 226. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2926` → after: `L2926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2926) · [Before (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2926)

```diff
-           return Me && ee.set(new Int16Array(Me)), ee
+           return rk && kk.set(new Int16Array(rk)), kk
```

#### 227. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2934` → after: `L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2934) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2934)

```diff
-           return Me && ee.set(new Uint16Array(Me)), ee
+           return rk && kk.set(new Uint16Array(rk)), kk
```

#### 228. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2938` → after: `L2938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2938) · [Before (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2938)

```diff
-           return Me && ee.set(new Int32Array(Me)), ee
+           return rk && kk.set(new Int32Array(rk)), kk
```

#### 229. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2947` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2947) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2947)

```diff
-           return Me && ee.set(new Uint32Array(Me)), ee
+           return rk && kk.set(new Uint32Array(rk)), kk
```

#### 230. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2951` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2951) · [Before (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2951)

```diff
-           return Me && ee.set(new Float32Array(Me)), ee
+           return rk && kk.set(new Float32Array(rk)), kk
```

#### 231. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2958` → after: `L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2958) · [Before (L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2958)

```diff
-   43016: (ee, Pe, Ne) => {
+   43228: (kk, Rk, jk) => {
```

#### 232. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2960` → after: `L2960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2960) · [Before (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2960)

```diff
-       d: () => Xe
+       e: () => Bk
```

#### 233. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2962-L2967` → after: `L2962-L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2962-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L2962-L2967) · [Before (L2962-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L2962-L2967)

```diff
-     var Me = Ne(42938),
-       qe = Ne(42948),
-       ye = Ne(42943),
-       Ye = Ne(42956),
-       te = Ne(43024),
-       le = Ne(43031);
+     var rk = jk(43169),
+       Yk = jk(43181),
+       Qk = jk(43174),
+       wk = jk(43185),
+       Tk = jk(43235),
+       ck = jk(43237);
```

#### 234. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3201-L3205` → after: `L3201-L3205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3201-L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3201-L3205) · [Before (L3201-L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3201-L3205)

```diff
-     var Re = Ne(43040),
-       Le = Ne(43e3),
-       me = Ne(42931),
-       he = Ne(42978),
-       ue = Ne(42992);
+     var Ck = jk(43241),
+       Ek = jk(43216),
+       Gk = jk(43162),
+       Lk = jk(43200),
+       Dk = jk(43212);
```

#### 235. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3266` → after: `L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3266) · [Before (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3266)

```diff
-         if (ee) return this.isNDCHalfZRange ? ee.IS_NDC_HALF_ZRANGE = "" : delete ee.IS_NDC_HALF_ZRANGE, this.mC ? ee.USE_REVERSE_DEPTHBUFFER = "" : delete ee.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ee.USE_EXACT_SRGB_CONVERSIONS = "" : delete ee.USE_EXACT_SRG … [truncated]
+         if (kk) return this.isNDCHalfZRange ? kk.IS_NDC_HALF_ZRANGE = "" : delete kk.IS_NDC_HALF_ZRANGE, this.y_ ? kk.USE_REVERSE_DEPTHBUFFER = "" : delete kk.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? kk.USE_EXACT_SRGB_CONVERSIONS = "" : delete kk.USE_EXACT_SRG … [truncated]
```

#### 236. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3269` → after: `L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3269) · [Before (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3269)

```diff
-           return this.isNDCHalfZRange && (ee += "#define IS_NDC_HALF_ZRANGE"), this.mC && (ee && (ee += "\n"), ee += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ee && (ee += "\n"), ee += "#define USE_EXACT_SRGB_CONVERSIONS"), ee
+           return this.isNDCHalfZRange && (kk += "#define IS_NDC_HALF_ZRANGE"), this.y_ && (kk && (kk += "\n"), kk += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (kk && (kk += "\n"), kk += "#define USE_EXACT_SRGB_CONVERSIONS"), kk
```

#### 237. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3285` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3285) · [Before (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3285)

```diff
-         qe.d.ResetCache()
+         Yk.e.ResetCache()
```

#### 238. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3291` → after: `L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3291) · [Before (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3291)

```diff
-         Ye.c.Warn(this.name + " context successfully restored."), this.fNe.notifyObservers(this), this._contextWasLost = !1
+         wk.b.Warn(this.name + " context successfully restored."), this.Trk.notifyObservers(this), this._contextWasLost = !1
```

#### 239. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3352` → after: `L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3352) · [Before (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3352)

```diff
-             ee && ee(this.customAnimationFrameRequester.qMe), delete this.customAnimationFrameRequester.qMe
+             kk && kk(this.customAnimationFrameRequester.Irk), delete this.customAnimationFrameRequester.Irk
```

#### 240. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3385` → after: `L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3385) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3385)

```diff
-           (this.zC || !this.renderEvenInBackground && this._windowIsBackground) && (ee = !1), ee && (this.fW(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.NR())
+           (this.L_ || !this.renderEvenInBackground && this._windowIsBackground) && (kk = !1), kk && (this.DH(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.tA())
```

#### 241. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3403` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3403) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3403)

```diff
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.qMe = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Irk = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
```

#### 242. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3415` → after: `L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3415) · [Before (L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3415)

```diff
-         this._depthCullingState.zOffset = this.mC ? -ee : ee
+         this._depthCullingState.zOffset = this.y_ ? -kk : kk
```

#### 243. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3419` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3419) · [Before (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3419)

```diff
-         return this.mC ? -ee : ee
+         return this.y_ ? -kk : kk
```

#### 244. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3422` → after: `L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3422) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3422)

```diff
-         this._depthCullingState.zOffsetUnits = this.mC ? -ee : ee
+         this._depthCullingState.zOffsetUnits = this.y_ ? -kk : kk
```

#### 245. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3426` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3426) · [Before (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3426)

```diff
-         return this.mC ? -ee : ee
+         return this.y_ ? -kk : kk
```

#### 246. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3495` → after: `L3495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3495) · [Before (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3495)

```diff
-           }), le && le(Ne, Re)) : (Ye.c.Warn(`Failed to load ${ee}, falling back to ${je}`), this._createTextureBase(je, Pe, Ze.invertY, Me, qe, te, le, se, Qe, xe, Ze, Le, he, ue, He, de))
+           }), ck && ck(jk, Ck)) : (wk.b.Warn(`Failed to load ${kk}, falling back to ${nk}`), this._createTextureBase(nk, Rk, qk.invertY, rk, Yk, Tk, ck, yk, Uk, Ak, qk, Ek, Lk, Dk, bk, Ik))
```

#### 247. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3543` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3543) · [Before (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3543)

```diff
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, he.f)() ? document : null
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Lk.g)() ? document : null
```

#### 248. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3603` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3603) · [Before (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3603)

```diff
-         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new Me.b, this.onCanvasFocusObservable = new Me.b, this.onNewSceneAddedObservable = new Me.b, this.onResizeObservable = new Me.b, this.onCanvasPointerOutObservable = new Me.b, this.onE … [truncated]
+         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new rk.e, this.onCanvasFocusObservable = new rk.e, this.onNewSceneAddedObservable = new rk.e, this.onResizeObservable = new rk.e, this.onCanvasPointerOutObservable = new rk.e, this.onE … [truncated]
```

#### 249. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3605` → after: `L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3605) · [Before (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3605)

```diff
-         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
+         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
```

#### 250. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3617) · [Before (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3617)

```diff
-         if ((0, he.m)() && (0, he.f)())
+         if ((0, Lk.m)() && (0, Lk.g)())
```

#### 251. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3641` → after: `L3641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3641) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3641)

```diff
-         throw (0, Le.m)("engine.rawTexture")
+         throw (0, Ek.o)("engine.rawTexture")
```

#### 252. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3644` → after: `L3644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3644) · [Before (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3644)

```diff
-         throw (0, Le.m)("engine.rawTexture")
+         throw (0, Ek.o)("engine.rawTexture")
```

#### 253. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3647` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3647) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3647)

```diff
-         throw (0, Le.m)("engine.rawTexture")
+         throw (0, Ek.o)("engine.rawTexture")
```

#### 254. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3650` → after: `L3650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3650) · [Before (L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3650)

```diff
-         throw (0, Le.m)("engine.rawTexture")
+         throw (0, Ek.o)("engine.rawTexture")
```

#### 255. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3658` → after: `L3658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3658) · [Before (L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3658)

```diff
-           this.hostInformation.isMobile = -1 !== ee.indexOf("Mobile") || -1 !== ee.indexOf("Mac") && (0, he.f)() && "ontouchend" in document
+           this.hostInformation.isMobile = -1 !== kk.indexOf("Mobile") || -1 !== kk.indexOf("Mac") && (0, Lk.g)() && "ontouchend" in document
```

#### 256. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3704-L3705` → after: `L3704-L3705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3704-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3704-L3705) · [Before (L3704-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3704-L3705)

```diff
-         if (!ue.b.loadImage) throw (0, Le.m)("FileTools");
-         return ue.b.loadImage(ee, Pe, Ne, Me, qe, ye, Ye)
+         if (!Dk.e.loadImage) throw (0, Ek.o)("FileTools");
+         return Dk.e.loadImage(kk, Rk, jk, rk, Yk, Qk, wk)
```

#### 257. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3708` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3708) · [Before (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3708)

```diff
-         const Ye = (0, ue.h)(ee, Pe, Ne, Me, qe, ye);
+         const wk = (0, Dk.n)(kk, Rk, jk, rk, Yk, Qk);
```

#### 258. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3714-L3715` → after: `L3714-L3715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3714-L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3714-L3715) · [Before (L3714-L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3714-L3715)

```diff
-         if (ue.b.loadFile) return ue.b.loadFile(ee, Pe, Ne, Me, qe, ye);
-         throw (0, Le.m)("FileTools")
+         if (Dk.e.loadFile) return Dk.e.loadFile(kk, Rk, jk, rk, Yk, Qk);
+         throw (0, Ek.o)("FileTools")
```

#### 259. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3721) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3721)

```diff
-         this.releaseComputeEffects?.(), qe.d.ResetCache();
+         this.releaseComputeEffects?.(), Yk.e.ResetCache();
```

#### 260. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3723` → after: `L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3723) · [Before (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3723)

```diff
-         this._boundRenderFunction = null, this.K8.notifyObservers(this), this.K8.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), … [truncated]
+         this._boundRenderFunction = null, this.H6.notifyObservers(this), this.H6.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), … [truncated]
```

#### 261. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3728` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3728) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3728)

```diff
-         throw (0, Le.m)("LoadingScreen")
+         throw (0, Ek.o)("LoadingScreen")
```

#### 262. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3742` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3742) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3742)

```diff
-   42924: (ee, Pe, Ne) => {
+   43159: (kk, Rk, jk) => {
```

#### 263. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3744` → after: `L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3744) · [Before (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3744)

```diff
-       c: () => Se
+       b: () => Sk
```

#### 264. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3746-L3749` → after: `L3746-L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3746-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3746-L3749) · [Before (L3746-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3746-L3749)

```diff
-     var Me = Ne(42931),
-       qe = Ne(42943),
-       ye = Ne(42946),
-       Ye = Ne(43031);
+     var rk = jk(43162),
+       Yk = jk(43174),
+       Qk = jk(43176),
+       wk = jk(43237);
```

#### 265. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3756` → after: `L3756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3756) · [Before (L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3756)

```diff
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.e.Now;
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.c.Now;
```

#### 266. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3825-L3829` → after: `L3825-L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3825-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3825-L3829) · [Before (L3825-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3825-L3829)

```diff
-     var se = Ne(43050),
-       Qe = Ne(42956),
-       xe = Ne(43071),
-       Re = Ne(43016),
-       Le = Ne(42978);
+     var yk = jk(43255),
+       Uk = jk(43185),
+       Ak = jk(43271),
+       Ck = jk(43228),
+       Ek = jk(43200);
```

#### 267. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3833` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3833) · [Before (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3833)

```diff
-         if (!(0, Le.f)() || !document.body) return null;
+         if (!(0, Ek.g)() || !document.body) return null;
```

#### 268. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3851` → after: `L3851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3851) · [Before (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3851)

```diff
-         return he(Ye) ? Ye : null
+         return Lk(wk) ? wk : null
```

#### 269. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3857` → after: `L3857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3857) · [Before (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3857)

```diff
-           "undefined" !== typeof OffscreenCanvas ? Pe = new OffscreenCanvas(64, 64) : (0, Le.f)() && "function" === typeof document.createElement && (Pe = document.createElement("canvas"), Pe.width = 64, Pe.height = 64);
+           "undefined" !== typeof OffscreenCanvas ? Rk = new OffscreenCanvas(64, 64) : (0, Ek.g)() && "function" === typeof document.createElement && (Rk = document.createElement("canvas"), Rk.width = 64, Rk.height = 64);
```

#### 270. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3869` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3869) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3869)

```diff
-           return he(Ye) ? Ye : null
+           return Lk(wk) ? wk : null
```

#### 271. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3904-L3905` → after: `L3904-L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3904-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3904-L3905) · [Before (L3904-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3904-L3905)

```diff
-     var He = Ne(43079),
-       Xe = Ne(43007);
+     var bk = jk(43281),
+       Bk = jk(43221);
```

#### 272. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3909` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3909) · [Before (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3909)

```diff
-       de || (de = !0, Re.d.prototype.getInputElement = function() {
+       Ik || (Ik = !0, Ck.e.prototype.getInputElement = function() {
```

#### 273. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3911` → after: `L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3911) · [Before (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3911)

```diff
-       }, Re.d.prototype.getRenderingCanvasClientRect = function() {
+       }, Ck.e.prototype.getRenderingCanvasClientRect = function() {
```

#### 274. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3913)

```diff
-       }, Re.d.prototype.getInputElementClientRect = function() {
+       }, Ck.e.prototype.getInputElementClientRect = function() {
```

#### 275. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3915` → after: `L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3915) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3915)

```diff
-       }, Re.d.prototype.getAspectRatio = function(ee) {
+       }, Ck.e.prototype.getAspectRatio = function(kk) {
```

#### 276. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3919` → after: `L3919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3919) · [Before (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3919)

```diff
-       }, Re.d.prototype.getScreenAspectRatio = function() {
+       }, Ck.e.prototype.getScreenAspectRatio = function() {
```

#### 277. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3921` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3921) · [Before (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3921)

```diff
-       }, Re.d.prototype._verifyPointerLock = function() {
+       }, Ck.e.prototype._verifyPointerLock = function() {
```

#### 278. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3925` → after: `L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3925) · [Before (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3925)

```diff
-     var Fe = Ne(43088);
+     var lk = jk(43283);
```

#### 279. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3928` → after: `L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3928) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3928)

```diff
-         return Re.d.NpmPackage
+         return Ck.e.NpmPackage
```

#### 280. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3931` → after: `L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3931) · [Before (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3931)

```diff
-         return Re.d.Version
+         return Ck.e.Version
```

#### 281. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3943` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3943) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3943)

```diff
-         return Re.d.DefaultLoadingScreenFactory(ee)
+         return Ck.e.DefaultLoadingScreenFactory(kk)
```

#### 282. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3956` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3956) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3956)

```diff
-         Ve(), (0, Fe.b)(), super(ee, Pe, Ne, Me), this._performanceMonitor = new te, this._drawCalls = new He.d, ee && (this._features.supportRenderPasses = !0)
+         dk(), (0, lk.e)(), super(kk, Rk, jk, rk), this._performanceMonitor = new Tk, this._drawCalls = new bk.e, kk && (this._features.supportRenderPasses = !0)
```

#### 283. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3980` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3980) · [Before (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3980)

```diff
-             }(Pe), !Re.d.audioEngine && Ne.audioEngine && Re.d.AudioEngineFactory && (Re.d.audioEngine = Re.d.AudioEngineFactory(ee.getRenderingCanvas(), ee.getAudioContext(), ee.getAudioDestination())), (0, Le.f)() && (ee._onFullscreenChange = () => {
+             }(Rk), !Ck.e.audioEngine && jk.audioEngine && Ck.e.AudioEngineFactory && (Ck.e.audioEngine = Ck.e.AudioEngineFactory(kk.getRenderingCanvas(), kk.getAudioContext(), kk.getAudioDestination())), (0, Ek.g)() && (kk._onFullscreenChange = () => {
```

#### 284. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3984` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L3984) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L3984)

```diff
-             }, document.addEventListener("pointerlockchange", ee._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ee._onPointerLockChange, !1)), ee.enableOfflineSupport = void 0 !== Re.d.OfflineProviderFactory, ee._deterministicLockstep = !!Ne.deter … [truncated]
+             }, document.addEventListener("pointerlockchange", kk._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", kk._onPointerLockChange, !1)), kk.enableOfflineSupport = void 0 !== Ck.e.OfflineProviderFactory, kk._deterministicLockstep = !!jk.deter … [truncated]
```

#### 285. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4005` → after: `L4005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4005) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4005)

```diff
-               qe(`Error loading image ${ye.src}`)
+               Yk(`Error loading image ${Qk.src}`)
```

#### 286. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4064` → after: `L4064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4064) · [Before (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4064)

```diff
-         this._measureFps(), super.fW()
+         this._measureFps(), super.DH()
```

#### 287. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4080` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4080) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4080)

```diff
-         if (Me.attachShader(ye, Pe), Me.attachShader(ye, Ne), this.DW > 1 && qe) {
+         if (rk.attachShader(Qk, Rk), rk.attachShader(Qk, jk), this.mF > 1 && Yk) {
```

#### 288. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4084` → after: `L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4084) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4084)

```diff
-         return Me.linkProgram(ye), this.DW > 1 && qe && this.bindTransformFeedback(null), ee.context = Me, ee.vertexShader = Pe, ee.fragmentShader = Ne, ee.isParallelCompiled || this._finalizePipelineContext(ee), ye
+         return rk.linkProgram(Qk), this.mF > 1 && Yk && this.bindTransformFeedback(null), kk.context = rk, kk.vertexShader = Rk, kk.fragmentShader = jk, kk.isParallelCompiled || this._finalizePipelineContext(kk), Qk
```

#### 289. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4129` → after: `L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4129) · [Before (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4129)

```diff
-         const Ye = new xe.b(ee, this._gl),
+         const wk = new Ak.d(kk, this._gl),
```

#### 290. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4139` → after: `L4139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4139) · [Before (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4139)

```diff
-           } ee._hardwareTexture = new xe.b(Pe, this._gl), ee.isReady = !0, ee._cachedCoordinatesMode = null, ee._cachedWrapU = null, ee._cachedWrapV = null, ee._cachedWrapR = null, ee._cachedAnisotropicFilteringLevel = null;
+           } kk._hardwareTexture = new Ak.d(Rk, this._gl), kk.isReady = !0, kk._cachedCoordinatesMode = null, kk._cachedWrapU = null, kk._cachedWrapV = null, kk._cachedWrapR = null, kk._cachedAnisotropicFilteringLevel = null;
```

#### 291. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4167` → after: `L4167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4167) · [Before (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4167)

```diff
-         if (1 === this.DW) return void Qe.c.Error("WebGL 1 does not support texture comparison.");
+         if (1 === this.mF) return void Uk.b.Error("WebGL 1 does not support texture comparison.");
```

#### 292. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4174` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4174) · [Before (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4174)

```diff
-         const Ne = new se.e(Pe);
+         const jk = new yk.d(Rk);
```

#### 293. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4185` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4185) · [Before (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4185)

```diff
-           (0, Xe.g)((() => {
+           (0, Bk.c)((() => {
```

#### 294. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4203` → after: `L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4203) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4203)

```diff
-             1 === qe.d.Instances.length && Re.d.audioEngine && (Re.d.audioEngine.dispose(), Re.d.audioEngine = null);
+             1 === Yk.d.Instances.length && Ck.e.audioEngine && (Ck.e.audioEngine.dispose(), Ck.e.audioEngine = null);
```

#### 295. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4205` → after: `L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4205) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4205)

```diff
-             Ne && "function" === typeof Ne.removeEventListener && (Ne.removeEventListener("blur", ee._onBlur), Ne.removeEventListener("focus", ee._onFocus)), Pe && (Pe.removeEventListener("focus", ee._onCanvasFocus), Pe.removeEventListener("blur", ee._onCanvasBlur), Pe.removeEven … [truncated]
+             jk && "function" === typeof jk.removeEventListener && (jk.removeEventListener("blur", kk._onBlur), jk.removeEventListener("focus", kk._onFocus)), Rk && (Rk.removeEventListener("focus", kk._onCanvasFocus), Rk.removeEventListener("blur", kk._onCanvasBlur), Rk.removeEven … [truncated]
```

#### 296. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4209` → after: `L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4209) · [Before (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4209)

```diff
-     Se.ALPHA_DISABLE = 0, Se.ALPHA_ADD = 1, Se.ALPHA_COMBINE = 2, Se.ALPHA_SUBTRACT = 3, Se.ALPHA_MULTIPLY = 4, Se.ALPHA_MAXIMIZED = 5, Se.ALPHA_ONEONE = 6, Se.ALPHA_PREMULTIPLIED = 7, Se.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Se.ALPHA_INTERPOLATE = 9, Se.ALPHA_SCREENMODE = 10, Se.D … [truncated]
+     Sk.ALPHA_DISABLE = 0, Sk.ALPHA_ADD = 1, Sk.ALPHA_COMBINE = 2, Sk.ALPHA_SUBTRACT = 3, Sk.ALPHA_MULTIPLY = 4, Sk.ALPHA_MAXIMIZED = 5, Sk.ALPHA_ONEONE = 6, Sk.ALPHA_PREMULTIPLIED = 7, Sk.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Sk.ALPHA_INTERPOLATE = 9, Sk.ALPHA_SCREENMODE = 10, Sk.D … [truncated]
```

#### 297. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4230` → after: `L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4230) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4230)

```diff
-     var je = Ne(43062);
+     var nk = jk(43266);
```

#### 298. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4293` → after: `L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4293) · [Before (L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4293)

```diff
-         Le === se.RGB && (Le = se.RGBA), Re !== se.FLOAT || this._caps.textureFloatLinearFiltering ? Re !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? Re !== se.FLOAT || this._caps.textureFloatRender ? Re !== se.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
+         Ek === yk.RGB && (Ek = yk.RGBA), Ck !== yk.FLOAT || this._caps.textureFloatLinearFiltering ? Ck !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? Ck !== yk.FLOAT || this._caps.textureFloatRender ? Ck !== yk.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
```

#### 299. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4297` → after: `L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4297) · [Before (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4297)

```diff
-         if (!this.needPOTTextures || (0, je.k)(xe.width) && (0, je.k)(xe.height) || (ye = !1), ee) this.updateRawCubeTexture(xe, ee, Ne, qe, Ye, le);
+         if (!this.needPOTTextures || (0, nk.i)(Ak.width) && (0, nk.i)(Ak.height) || (Qk = !1), kk) this.updateRawCubeTexture(Ak, kk, jk, Yk, wk, ck);
```

#### 300. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4321` → after: `L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4321) · [Before (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4321)

```diff
-         }(!this.needPOTTextures || (0, je.k)(Pe.width) && (0, je.k)(Pe.height)) && Pe.generateMipMaps && 0 === te && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Pe.isReady = !0
+         }(!this.needPOTTextures || (0, nk.i)(Rk.width) && (0, nk.i)(Rk.height)) && Rk.generateMipMaps && 0 === Tk && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Rk.isReady = !0
```

#### 301. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4337` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4337) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4337)

```diff
-             const Ye = Me instanceof Promise ? await Me : Me,
+             const wk = rk instanceof Promise ? await rk : rk,
```

#### 302. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4364` → after: `L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4364) · [Before (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4364)

```diff
-     var ze = Ne(42992);
+     var ak = jk(43212);
```

#### 303. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4383` → after: `L4383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4383) · [Before (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4383)

```diff
-       return te ? ye || (ye = (0, ze.k)(ee.type, 4 * Pe * Ne)) : xe === Qe.UNSIGNED_BYTE ? (ye || (ye = new Uint8Array(4 * Pe * Ne)), xe = Qe.UNSIGNED_BYTE) : (ye || (ye = new Float32Array(4 * Pe * Ne)), xe = Qe.FLOAT), Ye && this.flushFramebuffer(), Qe.readPixels(le, se, Pe, Ne, … [truncated]
+       return Tk ? Qk || (Qk = (0, ak.p)(kk.type, 4 * Rk * jk)) : Ak === Uk.UNSIGNED_BYTE ? (Qk || (Qk = new Uint8Array(4 * Rk * jk)), Ak = Uk.UNSIGNED_BYTE) : (Qk || (Qk = new Float32Array(4 * Rk * jk)), Ak = Uk.FLOAT), wk && this.flushFramebuffer(), Uk.readPixels(ck, yk, Rk, jk, … [truncated]
```

#### 304. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4393` → after: `L4393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4393) · [Before (L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4393)

```diff
-     }), (0, Ne(43096).c)();
+     }), (0, jk(43298).b)();
```

#### 305. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4397` → after: `L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4397) · [Before (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4397)

```diff
-       if (Ne.isCube = !0, 1 === this.DW) return Qe.c.Error("Depth cube texture is not supported by WebGL 1."), Ne;
+       if (jk.isCube = !0, 1 === this.mF) return Uk.b.Error("Depth cube texture is not supported by WebGL 1."), jk;
```

#### 306. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4430)

```diff
-         ee._useSRGBBuffer && 1 === this.DW && (se = le);
+         kk._useSRGBBuffer && 1 === this.mF && (yk = ck);
```

#### 307. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4433` → after: `L4433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4433) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4433)

```diff
-             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Qe.c.Warn("Cannot create canvas to resize texture.");
+             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Uk.b.Warn("Cannot create canvas to resize texture.");
```

#### 308. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4445` → after: `L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4445) · [Before (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4445)

```diff
-     Ne(43104);
+     jk(43301);
```

#### 309. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4467` → after: `L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4467) · [Before (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4467)

```diff
-       1 !== qe.type || this._caps.textureFloat || (qe.type = 0, Qe.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), ye.texParameteri(ye.TEXTURE_CUBE_MAP, ye.TEXTURE_MAG_FILTER, te.mag), ye.texParameteri(ye.TEXTURE_CUBE_MAP … [truncated]
+       1 !== Yk.type || this._caps.textureFloat || (Yk.type = 0, Uk.b.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Qk.texParameteri(Qk.TEXTURE_CUBE_MAP, Qk.TEXTURE_MAG_FILTER, Tk.mag), Qk.texParameteri(Qk.TEXTURE_CUBE_MAP … [truncated]
```

#### 310. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4472-L4473` → after: `L4472-L4473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4472-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4472-L4473) · [Before (L4472-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4472-L4473)

```diff
-     var ve = Ne(43107),
-       pe = Ne(43141);
+     var Zk = jk(43307),
+       tk = jk(43339);
```

#### 311. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4485` → after: `L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4485) · [Before (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4485)

```diff
-         if (xe ? ee.info.sphericalPolynomial && (te._sphericalPolynomial = ee.info.sphericalPolynomial) : te._sphericalPolynomial = te._sphericalPolynomial ?? new ve.e, te._source = 9, this.getCaps().textureLOD) return void(Ye && Ye(te));
+         if (Ak ? kk.info.sphericalPolynomial && (Tk._sphericalPolynomial = kk.info.sphericalPolynomial) : Tk._sphericalPolynomial = Tk._sphericalPolynomial ?? new Zk.h, Tk._source = 9, this.getCaps().textureLOD) return void(wk && wk(Tk));
```

#### 312. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4491` → after: `L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4491) · [Before (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4491)

```diff
-         } = await Ne.e(379).then((() => Ne(55590))), Le = [];
+         } = await jk.e(379).then((() => jk(55851))), Ek = [];
```

#### 313. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4503` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4503) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4503)

```diff
-           } else Qe.c.Warn("DDS is the only prefiltered cube map supported so far.");
+           } else Uk.b.Warn("DDS is the only prefiltered cube map supported so far.");
```

#### 314. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4505` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4505) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4505)

```diff
-           const Xe = new pe.d(Pe);
+           const Bk = new tk.b(Rk);
```

#### 315. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4515` → after: `L4515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4515) · [Before (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4515)

```diff
-       const Me = new se.e(Ne);
+       const rk = new yk.d(jk);
```

#### 316. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4520` → after: `L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4520) · [Before (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4520)

```diff
-       const Me = new se.e(Ne);
+       const rk = new yk.d(jk);
```

#### 317. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4534` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4534) · [Before (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4534)

```diff
-     Ue || (Ue = !0, Re.d.prototype.displayLoadingUI = function() {
+     Jk || (Jk = !0, Ck.e.prototype.displayLoadingUI = function() {
```

#### 318. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4538` → after: `L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4538) · [Before (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4538)

```diff
-     }, Re.d.prototype.hideLoadingUI = function() {
+     }, Ck.e.prototype.hideLoadingUI = function() {
```

#### 319. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4542` → after: `L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4542) · [Before (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4542)

```diff
-     }, Object.defineProperty(Re.d.prototype, "loadingScreen", {
+     }, Object.defineProperty(Ck.e.prototype, "loadingScreen", {
```

#### 320. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4544` → after: `L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4544) · [Before (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4544)

```diff
-         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = Re.d.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
+         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = Ck.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
```

#### 321. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4551` → after: `L4551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4551) · [Before (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4551)

```diff
-     }), Object.defineProperty(Re.d.prototype, "loadingUIText", {
+     }), Object.defineProperty(Ck.e.prototype, "loadingUIText", {
```

#### 322. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4557` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4557) · [Before (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4557)

```diff
-     }), Object.defineProperty(Re.d.prototype, "loadingUIBackgroundColor", {
+     }), Object.defineProperty(Ck.e.prototype, "loadingUIBackgroundColor", {
```

#### 323. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4565` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4565) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4565)

```diff
-     we || (we = !0, Re.d.prototype.getInputElement = function() {
+     Nk || (Nk = !0, Ck.e.prototype.getInputElement = function() {
```

#### 324. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4567` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4567) · [Before (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4567)

```diff
-     }, Re.d.prototype.getDepthFunction = function() {
+     }, Ck.e.prototype.getDepthFunction = function() {
```

#### 325. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4569` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4569) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4569)

```diff
-     }, Re.d.prototype.setDepthFunction = function(ee) {
+     }, Ck.e.prototype.setDepthFunction = function(kk) {
```

#### 326. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4571` → after: `L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4571) · [Before (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4571)

```diff
-     }, Re.d.prototype.setDepthFunctionToGreater = function() {
+     }, Ck.e.prototype.setDepthFunctionToGreater = function() {
```

#### 327. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4573` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4573) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4573)

```diff
-     }, Re.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
+     }, Ck.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
```

#### 328. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4575` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4575) · [Before (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4575)

```diff
-     }, Re.d.prototype.setDepthFunctionToLess = function() {
+     }, Ck.e.prototype.setDepthFunctionToLess = function() {
```

#### 329. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4577` → after: `L4577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4577) · [Before (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4577)

```diff
-     }, Re.d.prototype.setDepthFunctionToLessOrEqual = function() {
+     }, Ck.e.prototype.setDepthFunctionToLessOrEqual = function() {
```

#### 330. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4579` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4579) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4579)

```diff
-     }, Re.d.prototype.getDepthWrite = function() {
+     }, Ck.e.prototype.getDepthWrite = function() {
```

#### 331. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4581` → after: `L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4581) · [Before (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4581)

```diff
-     }, Re.d.prototype.setDepthWrite = function(ee) {
+     }, Ck.e.prototype.setDepthWrite = function(kk) {
```

#### 332. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4583` → after: `L4583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4583) · [Before (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4583)

```diff
-     }, Re.d.prototype.setAlphaConstants = function(ee, Pe, Ne, Me) {
+     }, Ck.e.prototype.setAlphaConstants = function(kk, Rk, jk, rk) {
```

#### 333. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4585` → after: `L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4585) · [Before (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4585)

```diff
-     }, Re.d.prototype.getAlphaMode = function() {
+     }, Ck.e.prototype.getAlphaMode = function() {
```

#### 334. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4588` → after: `L4588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4588) · [Before (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4588)

```diff
-     }, Re.d.prototype.getAlphaEquation = function() {
+     }, Ck.e.prototype.getAlphaEquation = function() {
```

#### 335. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4593` → after: `L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4593) · [Before (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4593)

```diff
-     Ee || (Ee = !0, Re.d.prototype.getStencilBuffer = function() {
+     vk || (vk = !0, Ck.e.prototype.getStencilBuffer = function() {
```

#### 336. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4595` → after: `L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4595) · [Before (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4595)

```diff
-     }, Re.d.prototype.setStencilBuffer = function(ee) {
+     }, Ck.e.prototype.setStencilBuffer = function(kk) {
```

#### 337. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4597` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4597) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4597)

```diff
-     }, Re.d.prototype.getStencilMask = function() {
+     }, Ck.e.prototype.getStencilMask = function() {
```

#### 338. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4599` → after: `L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4599) · [Before (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4599)

```diff
-     }, Re.d.prototype.setStencilMask = function(ee) {
+     }, Ck.e.prototype.setStencilMask = function(kk) {
```

#### 339. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4601` → after: `L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4601) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4601)

```diff
-     }, Re.d.prototype.getStencilFunction = function() {
+     }, Ck.e.prototype.getStencilFunction = function() {
```

#### 340. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4603` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4603) · [Before (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4603)

```diff
-     }, Re.d.prototype.getStencilBackFunction = function() {
+     }, Ck.e.prototype.getStencilBackFunction = function() {
```

#### 341. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4605` → after: `L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4605) · [Before (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4605)

```diff
-     }, Re.d.prototype.getStencilFunctionReference = function() {
+     }, Ck.e.prototype.getStencilFunctionReference = function() {
```

#### 342. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4607` → after: `L4607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4607) · [Before (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4607)

```diff
-     }, Re.d.prototype.getStencilFunctionMask = function() {
+     }, Ck.e.prototype.getStencilFunctionMask = function() {
```

#### 343. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4609` → after: `L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4609) · [Before (L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4609)

```diff
-     }, Re.d.prototype.setStencilFunction = function(ee) {
+     }, Ck.e.prototype.setStencilFunction = function(kk) {
```

#### 344. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4611` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4611) · [Before (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4611)

```diff
-     }, Re.d.prototype.setStencilBackFunction = function(ee) {
+     }, Ck.e.prototype.setStencilBackFunction = function(kk) {
```

#### 345. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4613` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4613) · [Before (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4613)

```diff
-     }, Re.d.prototype.setStencilFunctionReference = function(ee) {
+     }, Ck.e.prototype.setStencilFunctionReference = function(kk) {
```

#### 346. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4615` → after: `L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4615) · [Before (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4615)

```diff
-     }, Re.d.prototype.setStencilFunctionMask = function(ee) {
+     }, Ck.e.prototype.setStencilFunctionMask = function(kk) {
```

#### 347. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4617` → after: `L4617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4617) · [Before (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4617)

```diff
-     }, Re.d.prototype.getStencilOperationFail = function() {
+     }, Ck.e.prototype.getStencilOperationFail = function() {
```

#### 348. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4619` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4619) · [Before (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4619)

```diff
-     }, Re.d.prototype.getStencilBackOperationFail = function() {
+     }, Ck.e.prototype.getStencilBackOperationFail = function() {
```

#### 349. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4621` → after: `L4621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4621) · [Before (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4621)

```diff
-     }, Re.d.prototype.getStencilOperationDepthFail = function() {
+     }, Ck.e.prototype.getStencilOperationDepthFail = function() {
```

#### 350. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4623` → after: `L4623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4623) · [Before (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4623)

```diff
-     }, Re.d.prototype.getStencilBackOperationDepthFail = function() {
+     }, Ck.e.prototype.getStencilBackOperationDepthFail = function() {
```

#### 351. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4625` → after: `L4625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4625) · [Before (L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4625)

```diff
-     }, Re.d.prototype.getStencilOperationPass = function() {
+     }, Ck.e.prototype.getStencilOperationPass = function() {
```

#### 352. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4627` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4627) · [Before (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4627)

```diff
-     }, Re.d.prototype.getStencilBackOperationPass = function() {
+     }, Ck.e.prototype.getStencilBackOperationPass = function() {
```

#### 353. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4629` → after: `L4629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4629) · [Before (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4629)

```diff
-     }, Re.d.prototype.setStencilOperationFail = function(ee) {
+     }, Ck.e.prototype.setStencilOperationFail = function(kk) {
```

#### 354. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4631` → after: `L4631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4631) · [Before (L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4631)

```diff
-     }, Re.d.prototype.setStencilBackOperationFail = function(ee) {
+     }, Ck.e.prototype.setStencilBackOperationFail = function(kk) {
```

#### 355. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4633` → after: `L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4633) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4633)

```diff
-     }, Re.d.prototype.setStencilOperationDepthFail = function(ee) {
+     }, Ck.e.prototype.setStencilOperationDepthFail = function(kk) {
```

#### 356. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4635` → after: `L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4635) · [Before (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4635)

```diff
-     }, Re.d.prototype.setStencilBackOperationDepthFail = function(ee) {
+     }, Ck.e.prototype.setStencilBackOperationDepthFail = function(kk) {
```

#### 357. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4637` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4637) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4637)

```diff
-     }, Re.d.prototype.setStencilOperationPass = function(ee) {
+     }, Ck.e.prototype.setStencilOperationPass = function(kk) {
```

#### 358. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4639` → after: `L4639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4639) · [Before (L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4639)

```diff
-     }, Re.d.prototype.setStencilBackOperationPass = function(ee) {
+     }, Ck.e.prototype.setStencilBackOperationPass = function(kk) {
```

#### 359. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4641` → after: `L4641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4641) · [Before (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4641)

```diff
-     }, Re.d.prototype.cacheStencilState = function() {
+     }, Ck.e.prototype.cacheStencilState = function() {
```

#### 360. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4643` → after: `L4643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4643) · [Before (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4643)

```diff
-     }, Re.d.prototype.restoreStencilState = function() {
+     }, Ck.e.prototype.restoreStencilState = function() {
```

#### 361. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4645` → after: `L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4645) · [Before (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4645)

```diff
-     }), (0, Fe.b)();
+     }), (0, lk.e)();
```

#### 362. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4647` → after: `L4647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4647) · [Before (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4647)

```diff
-     Te || (Te = !0, Re.d.prototype.createDepthStencilTexture = function(ee, Pe, Ne) {
+     fk || (fk = !0, Ck.e.prototype.createDepthStencilTexture = function(kk, Rk, jk) {
```

#### 363. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4654` → after: `L4654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4654) · [Before (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4654)

```diff
-     var oe = Ne(43191);
+     var ik = jk(43385);
```

#### 364. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4656` → after: `L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4656) · [Before (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4656)

```diff
-     ge || (ge = !0, (0, oe.v)(), Re.d.prototype._loadFileAsync = async function(ee, Pe, Ne) {
+     Vk || (Vk = !0, (0, ik.r)(), Ck.e.prototype._loadFileAsync = async function(kk, Rk, jk) {
```

#### 365. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4665` → after: `L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4665) · [Before (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4665)

```diff
-     var Ge = Ne(43224);
+     var sk = jk(43409);
```

#### 366. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4667` → after: `L4667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4667) · [Before (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4667)

```diff
-     re || (re = !0, Re.d.GetCompatibleTextureLoader = Ge.b);
+     uk || (uk = !0, Ck.e.GetCompatibleTextureLoader = sk.c);
```

#### 367. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4677` → after: `L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4677) · [Before (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4677)

```diff
-   42943: (ee, Pe, Ne) => {
+   43174: (kk, Rk, jk) => {
```

#### 368. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4681` → after: `L4681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4681) · [Before (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4681)

```diff
-     var Me = Ne(42938);
+     var rk = jk(43169);
```

#### 369. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4690` → after: `L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4690) · [Before (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4690)

```diff
-     qe.Instances = [], qe.OnEnginesDisposedObservable = new Me.b, qe._LastCreatedScene = null, qe.UseFallbackTexture = !0, qe.FallbackTexture = ""
+     Yk.Instances = [], Yk.OnEnginesDisposedObservable = new rk.e, Yk._LastCreatedScene = null, Yk.UseFallbackTexture = !0, Yk.FallbackTexture = ""
```

#### 370. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4692` → after: `L4692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4692) · [Before (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4692)

```diff
-   43024: (ee, Pe, Ne) => {
+   43235: (kk, Rk, jk) => {
```

#### 371. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4694` → after: `L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4694) · [Before (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4694)

```diff
-       d: () => Me
+       b: () => rk
```

#### 372. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4710` → after: `L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4710) · [Before (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4710)

```diff
-   42965: (ee, Pe, Ne) => {
+   43187: (kk, Rk, jk) => {
```

#### 373. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4727` → after: `L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4727) · [Before (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4727)

```diff
-   42984: (ee, Pe, Ne) => {
+   43205: (kk, Rk, jk) => {
```

#### 374. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4729-L4731` → after: `L4729-L4731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4729-L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4729-L4731) · [Before (L4729-L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4729-L4731)

```diff
-       e: () => Re,
-       g: () => de,
-       h: () => me,
+       d: () => Ck,
+       f: () => Ik,
+       i: () => Gk,
```

#### 375. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4733-L4734` → after: `L4733-L4734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4733-L4734) · [Before (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4733-L4734)

```diff
-       n: () => he,
-       q: () => Xe,
+       m: () => Lk,
+       p: () => Bk,
```

#### 376. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4736` → after: `L4736-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4736-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4736-L4737) · [Before (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4736)

```diff
-       v: () => se,
+       u: () => yk,
+       y: () => Uk,
```

#### 377. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4738-L4739` → after: `L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4739) · [Before (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4738-L4739)

```diff
-       C: () => le,
-       E: () => te
+       C: () => Tk
```

#### 378. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4779` → after: `L4779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4779) · [Before (L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4779)

```diff
-         const qe = Pe.wNe();
+         const Yk = Rk.Ojk();
```

#### 379. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4875` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4875) · [Before (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4875)

```diff
-         this._cacheMatrix(ee, Pe) && (this.engine.setMatrices(this._uniforms[ee], Pe.wNe()) || (this._valueCache[ee] = null))
+         this._cacheMatrix(kk, Rk) && (this.engine.setMatrices(this._uniforms[kk], Rk.Ojk()) || (this._valueCache[kk] = null))
```

#### 380. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4924` → after: `L4924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L4924) · [Before (L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L4924)

```diff
-     var qe = Ne(42992);
+     var Yk = jk(43212);
```

#### 381. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5022` → after: `L5022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5022) · [Before (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5022)

```diff
-       return He((0, qe.e)(ee, Ne, Me), Pe, ye, Ye)
+       return bk((0, Yk.h)(kk, jk, rk), Rk, Qk, wk)
```

#### 382. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5031` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5031) · [Before (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5031)

```diff
-         throw new Error(`Something went wrong while creating a gl ${Pe} shader object. gl error=${qe}, gl isContextLost=${Ne.isContextLost()}, _contextWasLost=${Me}`)
+         throw new Error(`Something went wrong while creating a gl ${Rk} shader object. gl error=${Yk}, gl isContextLost=${jk.isContextLost()}, _contextWasLost=${rk}`)
```

#### 383. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5049` → after: `L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5049) · [Before (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5049)

```diff
-   42946: (ee, Pe, Ne) => {
+   43176: (kk, Rk, jk) => {
```

#### 384. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5053-L5058` → after: `L5053-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5053-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5053-L5058) · [Before (L5053-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5053-L5058)

```diff
-     var Me = Ne(42948),
-       qe = Ne(42984),
-       ye = Ne(43016),
-       Ye = Ne(43046),
-       te = Ne(42956),
-       le = Ne(42978);
+     var rk = jk(43181),
+       Yk = jk(43205),
+       Qk = jk(43228),
+       wk = jk(43249),
+       Tk = jk(43185),
+       ck = jk(43200);
```

#### 385. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5099-L5106` → after: `L5099-L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5099-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5099-L5106) · [Before (L5099-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5099-L5106)

```diff
-     var Re = Ne(43050),
-       Le = Ne(43062),
-       me = Ne(43071),
-       he = Ne(42931),
-       ue = Ne(42992),
-       He = Ne(42969),
-       Xe = Ne(43077),
-       de = Ne(43040);
+     var Ck = jk(43255),
+       Ek = jk(43266),
+       Gk = jk(43271),
+       Lk = jk(43162),
+       Dk = jk(43212),
+       bk = jk(43193),
+       Bk = jk(43273),
+       Ik = jk(43241);
```

#### 386. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5108` → after: `L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5108) · [Before (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5108)

```diff
-     class Fe extends ye.d {
+     class lk extends Qk.e {
```

#### 387. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5119` → after: `L5119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5119) · [Before (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5119)

```diff
-         return Me.d.ShadersRepository
+         return rk.e.ShadersRepository
```

#### 388. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5122` → after: `L5122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5122) · [Before (L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5122)

```diff
-         Me.d.ShadersRepository = ee
+         rk.e.ShadersRepository = kk
```

#### 389. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5125` → after: `L5125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5125) · [Before (L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5125)

```diff
-         return this.DW > 1 && !this.disableUniformBuffers
+         return this.mF > 1 && !this.disableUniformBuffers
```

#### 390. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5172` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5172) · [Before (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5172)

```diff
-               (0, qe.C)(this._gl)
+               (0, Yk.z)(this._gl)
```

#### 391. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5174` → after: `L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5174) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5174)

```diff
-               ee.preventDefault(), this._contextWasLost = !0, (0, qe.C)(this._gl), te.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
+               kk.preventDefault(), this._contextWasLost = !0, (0, Yk.z)(this._gl), Tk.b.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
```

#### 392. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5198-L5201` → after: `L5198-L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5198-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5198-L5201) · [Before (L5198-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5198-L5201)

```diff
-         this._shaderProcessor = this.DW > 1 ? new xe : new se;
-         const Ye = `Babylon.js v${Fe.Version}`;
-         te.c.Log(Ye + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Ye);
-         const le = (0, qe.E)(this._gl);
+         this._shaderProcessor = this.mF > 1 ? new Ak : new yk;
+         const wk = `Babylon.js v${lk.Version}`;
+         Tk.b.Log(wk + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", wk);
+         const ck = (0, Yk.C)(this._gl);
```

#### 393. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5418` → after: `L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5418) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5418)

```diff
-             if (void 0 !== Ne && (0, Xe.f)(Ne)) {
+             if (void 0 !== jk && (0, Bk.e)(jk)) {
```

#### 394. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5425` → after: `L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5425) · [Before (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5425)

```diff
-         Ne && (this.mC ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Ye |= this._gl.DEPTH_BUFFER_BIT), Me && (this._gl.clearStencil(qe), Ye |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Ye)
+         jk && (this.y_ ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), wk |= this._gl.DEPTH_BUFFER_BIT), rk && (this._gl.clearStencil(Yk), wk |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(wk)
```

#### 395. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5428` → after: `L5428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5428) · [Before (L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5428)

```diff
-         if ((0, Xe.f)(Ne)) {
+         if ((0, Bk.e)(jk)) {
```

#### 396. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5439)

```diff
-         super.NR(), this._badOS && this.flushFramebuffer()
+         super.tA(), this._badOS && this.flushFramebuffer()
```

#### 397. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5452` → after: `L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5452) · [Before (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5452)

```diff
-         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ee, this._integerMRTAttachmentsMask = !ee.isMulti && ee.texture && (0, Xe.f)(ee.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(le._frameb … [truncated]
+         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = kk, this._integerMRTAttachmentsMask = !kk.isMulti && kk.texture && (0, Bk.e)(kk.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(ck._frameb … [truncated]
```

#### 398. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5457` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5457) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5457)

```diff
-           ee.is3D && (ee.texture.width === Qe.width && ee.texture.height === Qe.height && ee.texture.depth === Qe.depth || te.c.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
+           kk.is3D && (kk.texture.width === Uk.width && kk.texture.height === Uk.height && kk.texture.depth === Uk.depth || Tk.b.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
```

#### 399. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5521` → after: `L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5521) · [Before (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5521)

```diff
-         const Me = new Re.e(Ne);
+         const rk = new Ck.d(jk);
```

#### 400. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5532` → after: `L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5532) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5532)

```diff
-           qe = new Re.e(Me);
+           Yk = new Ck.d(rk);
```

#### 401. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5719` → after: `L5719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5719) · [Before (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5719)

```diff
-         Pe && Pe.program && (Pe.program.__SPECTOR_rebuildProgram = null, (0, He.m)(Pe), this._gl && (this._currentProgram === Pe.program && this._setProgram(null), this._gl.deleteProgram(Pe.program)))
+         Rk && Rk.program && (Rk.program.__SPECTOR_rebuildProgram = null, (0, bk.i)(Rk), this._gl && (this._currentProgram === Rk.program && this._setProgram(null), this._gl.deleteProgram(Rk.program)))
```

#### 402. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5722` → after: `L5722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5722) · [Before (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5722)

```diff
-         return (0, ue.f)(ee, this.isNDCHalfZRange, this.mC, this.useExactSrgbConversions)
+         return (0, Dk.j)(kk, this.isNDCHalfZRange, this.y_, this.useExactSrgbConversions)
```

#### 403. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5727-L5728` → after: `L5727-L5728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5727-L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5727-L5728) · [Before (L5727-L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5727-L5728)

```diff
-         const Le = "string" === typeof ee ? ee : ee.vertexToken || ee.vertexSource || ee.vertexElement || ee.vertex,
-           me = "string" === typeof ee ? ee : ee.fragmentToken || ee.fragmentSource || ee.fragmentElement || ee.fragment,
+         const Ek = "string" === typeof kk ? kk : kk.vertexToken || kk.vertexSource || kk.vertexElement || kk.vertex,
+           Gk = "string" === typeof kk ? kk : kk.fragmentToken || kk.fragmentSource || kk.fragmentElement || kk.fragment,
```

#### 404. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5738-L5739` → after: `L5738-L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5738-L5739) · [Before (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5738-L5739)

```diff
-         this._gl && (0, qe.E)(this._gl);
-         const de = new Me.d(ee, Pe, ue ? this : Ne, ye, this, Ye, te, le, se, Qe, Xe, Pe.shaderLanguage ?? xe, Pe.extraInitializationsAsync ?? Re);
+         this._gl && (0, Yk.C)(this._gl);
+         const Ik = new rk.e(kk, Rk, Dk ? this : jk, Qk, this, wk, Tk, ck, yk, Uk, Bk, Rk.shaderLanguage ?? Ak, Rk.extraInitializationsAsync ?? Ck);
```

#### 405. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5747-L5748` → after: `L5747-L5748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5747-L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5747-L5748) · [Before (L5747-L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5747-L5748)

```diff
-         const Ye = (0, qe.E)(this._gl);
-         return Ye._contextWasLost = this._contextWasLost, Ye.validateShaderPrograms = this.validateShaderPrograms, (0, qe.v)(ee, Pe, Ne, Me || this._gl, ye)
+         const wk = (0, Yk.C)(this._gl);
+         return wk._contextWasLost = this._contextWasLost, wk.validateShaderPrograms = this.validateShaderPrograms, (0, Yk.u)(kk, Rk, jk, rk || this._gl, Qk)
```

#### 406. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5752-L5753` → after: `L5752-L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5752-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5752-L5753) · [Before (L5752-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5752-L5753)

```diff
-         const te = (0, qe.E)(this._gl);
-         return te._contextWasLost = this._contextWasLost, te.validateShaderPrograms = this.validateShaderPrograms, (0, qe.z)(ee, Pe, Ne, Me, ye || this._gl, Ye)
+         const Tk = (0, Yk.C)(this._gl);
+         return Tk._contextWasLost = this._contextWasLost, Tk.validateShaderPrograms = this.validateShaderPrograms, (0, Yk.y)(kk, Rk, jk, rk, Qk || this._gl, wk)
```

#### 407. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5760` → after: `L5760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5760) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5760)

```diff
-           (0, qe.E)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+           (0, Yk.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
```

#### 408. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5768` → after: `L5768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5768) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5768)

```diff
-         return (0, qe.h)(ee, this._gl, this.validateShaderPrograms)
+         return (0, Yk.i)(kk, this._gl, this.validateShaderPrograms)
```

#### 409. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5771-L5772` → after: `L5771-L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5771-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5771-L5772) · [Before (L5771-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5771-L5772)

```diff
-         const Re = (0, qe.E)(this._gl);
-         return Re._contextWasLost = this._contextWasLost, Re.validateShaderPrograms = this.validateShaderPrograms, Re._createShaderProgramInjection = this._createShaderProgram.bind(this), Re.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), Re.createShader … [truncated]
+         const Ck = (0, Yk.C)(this._gl);
+         return Ck._contextWasLost = this._contextWasLost, Ck.validateShaderPrograms = this.validateShaderPrograms, Ck._createShaderProgramInjection = this._createShaderProgram.bind(this), Ck.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), Ck.createShader … [truncated]
```

#### 410. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5776` → after: `L5776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5776) · [Before (L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5776)

```diff
-         return (0, qe.e)(ee, Pe, Ne, Me, ye)
+         return (0, Yk.d)(kk, Rk, jk, rk, Qk)
```

#### 411. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5782` → after: `L5782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5782) · [Before (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5782)

```diff
-         (0, qe.g)(ee, Pe)
+         (0, Yk.f)(kk, Rk)
```

#### 412. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5801` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5801) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5801)

```diff
-         (ee = null !== ee && (0, Ye.b)(ee) ? ee.effect : ee) && ee !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(ee), this._currentEffect = ee, ee.onBind && ee.onBind(ee), ee._onBindObservable && ee._onBindObservable.notifyObse … [truncated]
+         (kk = null !== kk && (0, wk.d)(kk) ? kk.effect : kk) && kk !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(kk), this._currentEffect = kk, kk.onBind && kk.onBind(kk), kk._onBindObservable && kk._onBindObservable.notifyObse … [truncated]
```

#### 413. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5951` → after: `L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5951) · [Before (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5951)

```diff
-         return new me.b(this._createTexture(), this._gl)
+         return new Gk.d(this._createTexture(), this._gl)
```

#### 414. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5964` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5964) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5964)

```diff
-         void 0 !== Pe && "object" === typeof Pe ? (Ne = !!Pe.generateMipMaps, ye = !!Pe.createMipMaps, Ye = void 0 === Pe.type ? 0 : Pe.type, le = void 0 === Pe.samplingMode ? 3 : Pe.samplingMode, se = void 0 === Pe.format ? 5 : Pe.format, Qe = void 0 !== Pe.useSRGBBuffer && Pe.u … [truncated]
+         void 0 !== Rk && "object" === typeof Rk ? (jk = !!Rk.generateMipMaps, Qk = !!Rk.createMipMaps, wk = void 0 === Rk.type ? 0 : Rk.type, ck = void 0 === Rk.samplingMode ? 3 : Rk.samplingMode, yk = void 0 === Rk.format ? 5 : Rk.format, Uk = void 0 !== Rk.useSRGBBuffer && Rk.u … [truncated]
```

#### 415. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5984` → after: `L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5984) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5984)

```diff
-         if (de.texParameteri(ze, de.TEXTURE_MAG_FILTER, Ke.mag), de.texParameteri(ze, de.TEXTURE_MIN_FILTER, Ke.min), de.texParameteri(ze, de.TEXTURE_WRAP_S, de.CLAMP_TO_EDGE), de.texParameteri(ze, de.TEXTURE_WRAP_T, de.CLAMP_TO_EDGE), ue && this.DW > 1 && (0 === Le ? (de.texPara … [truncated]
+         if (Ik.texParameteri(ak, Ik.TEXTURE_MAG_FILTER, Kk.mag), Ik.texParameteri(ak, Ik.TEXTURE_MIN_FILTER, Kk.min), Ik.texParameteri(ak, Ik.TEXTURE_WRAP_S, Ik.CLAMP_TO_EDGE), Ik.texParameteri(ak, Ik.TEXTURE_WRAP_T, Ik.CLAMP_TO_EDGE), Dk && this.mF > 1 && (0 === Ek ? (Ik.texPara … [truncated]
```

#### 416. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5994` → after: `L5994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L5994) · [Before (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L5994)

```diff
-         return ee && this._caps.supportSRGBBuffers && (this.DW > 1 || Pe)
+         return kk && this._caps.supportSRGBBuffers && (this.mF > 1 || Rk)
```

#### 417. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6031` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6031) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6031)

```diff
-         return 1 === this.DW ? (Ne = this._getInternalFormat(ee, Pe), Me = Ne) : (Ne = this._getInternalFormat(ee, !1), Me = this._getRGBABufferInternalSizedFormat(0, ee, Pe)), {
+         return 1 === this.mF ? (jk = this._getInternalFormat(kk, Rk), rk = jk) : (jk = this._getInternalFormat(kk, !1), rk = this._getRGBABufferInternalSizedFormat(0, kk, Rk)), {
```

#### 418. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6191` → after: `L6191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6191) · [Before (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6191)

```diff
-         return this.DW > 1 ? 15 === ee ? qe = Me.DEPTH_COMPONENT16 : 16 === ee ? qe = Me.DEPTH_COMPONENT24 : 17 === ee || 13 === ee ? qe = Ne ? Me.DEPTH24_STENCIL8 : Me.DEPTH_COMPONENT24 : 14 === ee ? qe = Me.DEPTH_COMPONENT32F : 18 === ee && (qe = Ne ? Me.DEPTH32F_STENCIL8 : Me. … [truncated]
+         return this.mF > 1 ? 15 === kk ? Yk = rk.DEPTH_COMPONENT16 : 16 === kk ? Yk = rk.DEPTH_COMPONENT24 : 17 === kk || 13 === kk ? Yk = jk ? rk.DEPTH24_STENCIL8 : rk.DEPTH_COMPONENT24 : 14 === kk ? Yk = rk.DEPTH_COMPONENT32F : 18 === kk && (Yk = jk ? rk.DEPTH32F_STENCIL8 : rk. … [truncated]
```

#### 419. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6225` → after: `L6225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6225) · [Before (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6225)

```diff
-         this._currentProgram !== ee && ((0, qe.q)(ee, this._gl), this._currentProgram = ee)
+         this._currentProgram !== kk && ((0, Yk.p)(kk, this._gl), this._currentProgram = kk)
```

#### 420. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6247` → after: `L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6247) · [Before (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6247)

```diff
-           if (this._activateCurrentTexture(), Pe && Pe.isMultiview) throw te.c.Error(["_bindTextureDirectly called with a multiview texture!", ee, Pe]), "_bindTextureDirectly called with a multiview texture!";
+           if (this._activateCurrentTexture(), Rk && Rk.isMultiview) throw Tk.b.Error(["_bindTextureDirectly called with a multiview texture!", kk, Rk]), "_bindTextureDirectly called with a multiview texture!";
```

#### 421. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6259` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6259) · [Before (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6259)

```diff
-         for (let ee = 0; ee < this._maxSimultaneousTextures; ee++) this._activeChannel = ee, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.DW > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), thi … [truncated]
+         for (let kk = 0; kk < this._maxSimultaneousTextures; kk++) this._activeChannel = kk, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.mF > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), thi … [truncated]
```

#### 422. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6282` → after: `L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6282) · [Before (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6282)

```diff
-         if (!Pe) return null != this._boundTexturesCache[ee] && (this._activeChannel = ee, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.DW > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this. … [truncated]
+         if (!Rk) return null != this._boundTexturesCache[kk] && (this._activeChannel = kk, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.mF > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this. … [truncated]
```

#### 423. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6334` → after: `L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6334) · [Before (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6334)

```diff
-         (0, le.m)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
+         (0, ck.m)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
```

#### 424. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6645` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6645) · [Before (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6645)

```diff
-           if (Ye.length < Qe) return te.c.Error(`Data buffer is too small to store the read pixels (${Ye.length} should be more than ${Qe})`), Promise.resolve(Ye)
+           if (wk.length < Uk) return Tk.b.Error(`Data buffer is too small to store the read pixels (${wk.length} should be more than ${Uk})`), Promise.resolve(wk)
```

#### 425. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6658` → after: `L6658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6658) · [Before (L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6658)

```diff
-           const ee = ye.d._CreateCanvas(1, 1),
+           const kk = Qk.e._CreateCanvas(1, 1),
```

#### 426. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6668` → after: `L6668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6668) · [Before (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6668)

```diff
-           const ee = ye.d._CreateCanvas(1, 1),
+           const kk = Qk.e._CreateCanvas(1, 1),
```

#### 427. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6741` → after: `L6741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/341.js#L6741) · [Before (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/341.js#L6741)

```diff
-     }], Fe._ConcatenateShader = ue.e, Fe._IsSupported = null, Fe._HasMajorPerformanceCaveat = null
+     }], lk._ConcatenateShader = Dk.h, lk._IsSupported = null, lk._HasMajorPerformanceCaveat = null
```
