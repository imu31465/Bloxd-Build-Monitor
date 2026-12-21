# Changed — Bundle Modifications Report (Part 018 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `18 / 73` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 8. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L53-L56` → after: `L88-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L88-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L88-L92) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L53-L56)

```diff
-     function Ck(kk) {
-       return wk.add(kk), () => {
-         wk.delete(kk)
-       }
+     function IE(EE, mE) {
+       let XE = EE.charCodeAt(mE);
+       if (!LE(XE) || mE + 1 == EE.length) return XE;
+       let uE = EE.charCodeAt(mE + 1);
+       return cE(uE) ? uE - 56320 + (XE - 55296 << 10) + 65536 : XE
```

#### 9. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L60-L62` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L96) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L60-L62)

```diff
-       return Tk.add(kk), () => {
-         Tk.delete(kk)
-       }
+       return EE >= 56320 && EE < 57344
```

#### 10. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L67-L91` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L100) · [Before (L67-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L67-L91)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk;
-       for (const rk of Rk) try {
-         rk()
-       } catch (jk) {
-         kk ? (0, Yk.n)(jk, Gk) : console.error(Gk, jk)
-       }
-     }
-     const Dk = {
-       fire: function(kk) {
-         if ("connection" === kk.type) {
-           const Rk = kk.phase === rk.w.Activated && kk.conn !== ck && kk.conn > yk,
-             jk = (kk.phase === rk.w.Left || kk.phase === rk.w.Closed) && kk.conn === ck;
-           return void(Rk || jk ? (ck = Rk ? kk.conn : 0, Lk(!0)) : kk.phase === rk.w.Resumed && 0 !== ck && kk.conn > yk && (ck = kk.conn, Lk(!0, Tk)))
-         }
-         const Rk = Qk.get(kk.TT);
-         if (Rk && kk.conn === ck && 0 !== ck)
- ... (9 more removed lines; see GitHub link above)
+       return EE >= 55296 && EE < 56320
```

#### 11. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L102-L105` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L104) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L102-L105)

```diff
-       const Rk = new Qk(kk),
-         jk = Rk.value();
-       if (Rk.at !== kk.length) throw new Error(`msgpack: ${kk.length-Rk.at} bytes after the value`);
-       return jk
+       return EE < 65536 ? 1 : 2
```

#### 12. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L108-L215` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L107-L109) · [Before (L108-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L108-L215)

```diff
-       constructor(kk) {
-         this.bytes = kk, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(kk.buffer, kk.byteOffset, kk.byteLength)
-       }
-       value() {
-         const kk = this.u8();
-         if (kk <= 127) return kk;
-         if (kk >= 224) return kk - 256;
-         if (kk >= 128 && kk <= 143) return this.map(15 & kk);
-         if (kk >= 144 && kk <= 159) return this.array(15 & kk);
-         if (kk >= 160 && kk <= 191) return this.str(31 & kk);
-         switch (kk) {
-           case 192:
-             return null;
-           case 194:
-             return !1;
-           case 195:
- ... (92 more removed lines; see GitHub link above)
+       lineAt(EE) {
+         if (EE < 0 || EE > this.length) throw new RangeError(`Invalid position ${EE} in document of length ${this.length}`);
+         return this.lineInner(EE, !1, 1, 0)
```

#### 13. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L217-L219` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L111-L113) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L217-L219)

```diff
-       bin(kk) {
-         const Rk = this.take(kk);
-         return this.bytes.subarray(Rk, Rk + kk)
+       line(EE) {
+         if (EE < 1 || EE > this.lines) throw new RangeError(`Invalid line number ${EE} in ${this.lines}-line document`);
+         return this.lineInner(EE, !0, 1, 0)
```

#### 14. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L221-L222` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L115-L118) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L221-L222)

```diff
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       replace(EE, mE, XE) {
+         [EE, mE] = hE(this, EE, mE);
+         let uE = [];
+         return this.decompose(0, EE, uE, 2), XE.length && XE.decompose(0, XE.length, uE, 3), this.decompose(mE, this.length, uE, 1), PE.from(uE, this.length - (mE - EE) + XE.length)
```

#### 15. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L224-L228` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L120-L121) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L224-L228)

```diff
-       array(kk) {
-         this.enter();
-         const Rk = [];
-         for (let jk = 0; jk < kk; jk++) Rk.push(this.value());
-         return this.depth--, Rk
+       append(EE) {
+         return this.replace(this.length, this.length, EE)
```

#### 16. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L230-L260` → after: `L123-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L123-L127) · [Before (L230-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L230-L260)

```diff
-       map(kk) {
-         this.enter();
-         const Rk = {};
-         for (let jk = 0; jk < kk; jk++) {
-           const kk = this.value(),
-             jk = this.value();
-           Rk["__proto__" === kk ? "__proto_" : String(kk)] = jk
-         }
-         return this.depth--, Rk
-       }
-       ext(kk) {
-         const Rk = this.view.getInt8(this.take(1)),
-           jk = this.take(kk);
-         if (0 !== Rk) {
-           if (-1 === Rk) {
-             if (1 === kk) return new Date(NaN);
- ... (15 more removed lines; see GitHub link above)
+       slice(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         [EE, mE] = hE(this, EE, mE);
+         let XE = [];
+         return this.decompose(EE, mE, XE, 0), PE.from(XE, mE - EE)
```

#### 17. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L262-L309` → after: `L129-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L129-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L129-L138) · [Before (L262-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L262-L309)

```diff
-     }
-     const wk = new TextEncoder,
-       Tk = -(2n ** 63n),
-       ck = 2n ** 63n - 1n,
-       yk = 2n ** 64n - 1n;
- 
-     function Uk(kk) {
-       const Rk = new Ak;
-       return Rk.value(kk, 0), Rk.bytes()
-     }
-     class Ak {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
-         return this.buf.subarray(0, this.at)
- ... (32 more removed lines; see GitHub link above)
+       eq(EE) {
+         if (EE == this) return !0;
+         if (EE.length != this.length || EE.lines != this.lines) return !1;
+         let mE = this.scanIdentical(EE, 1),
+           XE = this.length - this.scanIdentical(EE, -1),
+           uE = new TE(this),
+           OE = new TE(EE);
+         for (let pE = mE, lE = mE;;) {
+           if (uE.next(pE), OE.next(pE), pE = 0, uE.lineBreak != OE.lineBreak || uE.done != OE.done || uE.value != OE.value) return !1;
+           if (lE += uE.value.length, uE.done || lE >= XE) return !0
```

#### 18. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L312-L318` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L141-L142) · [Before (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L312-L318)

```diff
-       number(kk) {
-         Number.isInteger(kk) && kk >= -2147483648 && kk <= 4294967295 ? kk >= 0 ? kk < 128 ? this.u8(kk) : kk < 256 ? (this.u8(204), this.u8(kk)) : kk < 65536 ? (this.u8(205), this.u16(kk)) : (this.u8(206), this.u32(kk)) : kk >= -32 ? this.u8(kk + 256) : kk >= -128 ? (this.u8(208 … [truncated]
-       }
-       bigint(kk) {
-         const Rk = kk >= Tk && kk <= ck;
-         if (!Rk && (kk < 0n || kk > yk)) throw new Error("msgpack: a BigInt past 64 bits");
-         this.u8(Rk ? 211 : 207), this.room(8), Rk ? this.view.setBigInt64(this.at, kk, !1) : this.view.setBigUint64(this.at, kk, !1), this.at += 8
+       iter() {
+         return new TE(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
```

#### 19. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L320-L322` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L144-L146) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L320-L322)

```diff
-       string(kk) {
-         const Rk = wk.encode(kk);
-         this.head(Rk.length, 217, 160, 218, 219), this.room(Rk.length), this.buf.set(Rk, this.at), this.at += Rk.length
+       iterRange(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         return new yE(this, EE, mE)
```

#### 20. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L324-L332` → after: `L148-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L148-L156) · [Before (L324-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L324-L332)

```diff
-       head(kk, Rk, jk, rk, Yk) {
-         jk >= 0 && kk < (160 === jk ? 32 : 16) ? this.u8(jk | kk) : Rk !== rk && kk < 256 ? (this.u8(Rk), this.u8(kk)) : kk < 65536 ? (this.u8(rk), this.u16(kk)) : (this.u8(Yk), this.u32(kk))
-       }
-       room(kk) {
-         if (this.at + kk <= this.buf.length) return;
-         let Rk = 2 * this.buf.length;
-         for (; Rk < this.at + kk;) Rk *= 2;
-         const jk = new Uint8Array(Rk);
-         jk.set(this.buf.subarray(0, this.at)), this.buf = jk, this.view = new DataView(jk.buffer)
+       iterLines(EE, mE) {
+         let XE;
+         if (null == EE) XE = this.iter();
+         else {
+           null == mE && (mE = this.lines + 1);
+           let uE = this.line(EE).from;
+           XE = this.iterRange(uE, Math.max(uE, mE == this.lines + 1 ? this.length : mE <= 1 ? 0 : this.line(mE - 1).to))
+         }
+         return new bE(XE)
```

#### 21. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L334-L335` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L158-L159) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L334-L335)

```diff
-       u8(kk) {
-         this.room(1), this.buf[this.at++] = kk
+       toString() {
+         return this.sliceString(0)
```

#### 22. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L337-L338` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L161-L163) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L337-L338)

```diff
-       u16(kk) {
-         this.room(2), this.view.setUint16(this.at, kk, !1), this.at += 2
+       toJSON() {
+         let EE = [];
+         return this.flatten(EE), EE
```

#### 23. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L340-L341` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L165-L168) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L340-L341)

```diff
-       u32(kk) {
-         this.room(4), this.view.setUint32(this.at, kk, !1), this.at += 4
+       constructor() {}
+       static of (EE) {
+         if (0 == EE.length) throw new RangeError("A document must have at least one line");
+         return 1 != EE.length || EE[0] ? EE.length <= 32 ? new AE(EE) : PE.from(AE.split(EE, [])) : eE.empty
```

#### 24. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L344-L353` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L171) · [Before (L344-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L344-L353)

```diff
-   },
-   43906: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43886);
-     const Yk = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class Qk {
+     class AE extends eE {
```

#### 25. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L355-L388` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L173-L175) · [Before (L355-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L355-L388)

```diff
-         this.buf = kk, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
-       long() {
-         let kk = this.u8(),
-           Rk = 127 & kk,
-           jk = 128;
-         for (; 128 & kk;) {
-           if (jk > 2 ** 63) throw new RangeError("avro: varint too long");
-           kk = this.u8(), Rk += (127 & kk) * jk, jk *= 128
-         }
-         return Rk % 2 === 1 ? -(Rk + 1) / 2 : Rk / 2
-       }
-       float() {
- ... (18 more removed lines; see GitHub link above)
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(EE) {
+           let mE = -1;
+           for (let XE of EE) mE += XE.length + 1;
```

#### 26. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L390-L391` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L177-L178) · [Before (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L390-L391)

```diff
-         }
-         return Yk.decode(this.buf.subarray(Rk, jk))
+         }(EE);
+         super(), this.text = EE, this.length = mE
```

#### 27. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L393-L394` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L180-L181) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L393-L394)

```diff
-       bytes() {
-         return this.fixed(this.size())
+       get lines() {
+         return this.text.length
```

#### 28. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L396-L403` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L183-L184) · [Before (L396-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L396-L403)

```diff
-       fixed(kk) {
-         const Rk = this.take(kk);
-         return this.buf.slice(Rk, Rk + kk)
-       }
-       index(kk) {
-         const Rk = this.long();
-         if (!(Rk >= 0 && Rk < kk)) throw new RangeError(`avro: index ${Rk} of ${kk}`);
-         return Rk
+       get children() {
+         return null
```

#### 29. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L405-L409` → after: `L186-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L186-L191) · [Before (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L405-L409)

```diff
-       IA(kk) {
-         const Rk = [];
-         for (let jk = this.long(); 0 !== jk; jk = this.long()) {
-           jk = this.block(jk);
-           for (let rk = 0; rk < jk; rk++) Rk.push(kk(this))
+       lineInner(EE, mE, XE, uE) {
+         for (let OE = 0;; OE++) {
+           let pE = this.text[OE],
+             lE = uE + pE.length;
+           if ((mE ? XE : lE) >= EE) return new HE(uE, lE, XE, pE);
+           uE = lE + 1, XE++
```

#### 30. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L413-L418` → after: `L194-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L194-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L194-L202) · [Before (L413-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L413-L418)

```diff
-       map(kk) {
-         const Rk = {};
-         for (let jk = this.long(); 0 !== jk; jk = this.long()) {
-           jk = this.block(jk);
-           for (let rk = 0; rk < jk; rk++) {
-             Rk[this.str()] = kk(this)
+       decompose(EE, mE, XE, uE) {
+         let OE = EE <= 0 && mE >= this.length ? this : new AE(JE(this.text, EE, mE), Math.min(mE, this.length) - Math.max(0, EE));
+         if (1 & uE) {
+           let EE = XE.pop(),
+             mE = oE(OE.text, EE.text.slice(), 0, OE.length);
+           if (mE.length <= 32) XE.push(new AE(mE, EE.length + OE.length));
+           else {
+             let EE = mE.length >> 1;
+             XE.push(new AE(mE.slice(0, EE)), new AE(mE.slice(EE)))
```

#### 31. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L423-L424` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L225-L226) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L423-L424)

```diff
-       end() {
-         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       flatten(EE) {
+         for (let mE of this.text) EE.push(mE)
```

#### 32. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L426-L429` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L228-L229) · [Before (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L426-L429)

```diff
-       block(kk) {
-         let Rk = kk;
-         if (Rk < 0 && (Rk = -Rk, this.long()), Rk > this.buf.length - this.at) throw new RangeError(`avro: block of ${Rk} items in ${this.buf.length-this.at} bytes`);
-         return Rk
+       scanIdentical() {
+         return 0
```

#### 33. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L431-L432` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L231-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L231-L235) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L431-L432)

```diff
-       floats() {
-         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       static split(EE, mE) {
+         let XE = [],
+           uE = -1;
+         for (let OE of EE) XE.push(OE), uE += OE.length + 1, 32 == XE.length && (mE.push(new AE(XE, uE)), XE = [], uE = -1);
+         return uE > -1 && mE.push(new AE(XE, uE)), mE
```

#### 34. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L434-L437` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L237-L241) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L434-L437)

```diff
-       size() {
-         const kk = this.long();
-         if (kk < 0) throw new RangeError(`avro: length ${kk}`);
-         return kk
+     }
+     class PE extends eE {
+       constructor(EE, mE) {
+         super(), this.children = EE, this.length = mE, this.lines = 0;
+         for (let XE of EE) this.lines += XE.lines
```

#### 35. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L439-L442` → after: `L243-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L243-L250) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L439-L442)

```diff
-       u8() {
-         const kk = this.buf[this.at];
-         if (void 0 === kk) throw new RangeError("avro: truncated");
-         return this.at++, kk
+       lineInner(EE, mE, XE, uE) {
+         for (let OE = 0;; OE++) {
+           let pE = this.children[OE],
+             lE = uE + pE.length,
+             UE = XE + pE.lines - 1;
+           if ((mE ? UE : lE) >= EE) return pE.lineInner(EE, mE, XE, uE);
+           uE = lE + 1, XE = UE + 1
+         }
```

#### 36. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L444-L447` → after: `L252-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L252-L261) · [Before (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L444-L447)

```diff
-       take(kk) {
-         const Rk = this.at;
-         if (kk > this.buf.length - Rk) throw new RangeError("avro: truncated");
-         return this.at = Rk + kk, Rk
+       decompose(EE, mE, XE, uE) {
+         for (let OE = 0, pE = 0; pE <= mE && OE < this.children.length; OE++) {
+           let lE = this.children[OE],
+             UE = pE + lE.length;
+           if (EE <= UE && mE >= pE) {
+             let OE = uE & ((pE <= EE ? 1 : 0) | (UE >= mE ? 2 : 0));
+             pE >= EE && UE <= mE && !OE ? XE.push(lE) : lE.decompose(EE - pE, mE - pE, XE, OE)
+           }
+           pE = UE + 1
+         }
```

#### 37. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L449-L677` → after: `L263-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L263-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L263-L275) · [Before (L449-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L449-L677)

```diff
-     }
- 
-     function wk(kk, Rk) {
-       const jk = new Qk(Rk),
-         Yk = (0, rk.ib)(kk, jk);
-       return jk.end(), Yk
-     }
-   },
-   43886: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       B: () => Yk,
-       E: () => Tk,
-       F: () => Ek,
-       I: () => Kk,
-       J: () => nk,
-       K: () => Sk,
- ... (213 more removed lines; see GitHub link above)
+       replace(EE, mE, XE) {
+         if ([EE, mE] = hE(this, EE, mE), XE.lines < this.lines)
+           for (let uE = 0, OE = 0; uE < this.children.length; uE++) {
+             let pE = this.children[uE],
+               lE = OE + pE.length;
+             if (EE >= OE && mE <= lE) {
+               let UE = pE.replace(EE - OE, mE - OE, XE),
+                 DE = this.lines - pE.lines + UE.lines;
+               if (UE.lines < DE >> 4 && UE.lines > DE >> 6) {
+                 let OE = this.children.slice();
+                 return OE[uE] = UE, new PE(OE, this.length - (mE - EE) + XE.length)
+               }
+               return super.replace(OE, lE, UE)
```

#### 38. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L679-L681` → after: `L277-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L277-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L277-L291) · [Before (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L679-L681)

```diff
-           }(Rk);
-         default:
-           throw new Error(`no reader for to-client message ${kk}`)
+             OE = lE + 1
+           }
+         return super.replace(EE, mE, XE)
+       }
+       sliceString(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [EE, mE] = hE(this, EE, mE);
+         let uE = "";
+         for (let OE = 0, pE = 0; OE < this.children.length && pE <= mE; OE++) {
+           let lE = this.children[OE],
+             UE = pE + lE.length;
+           pE > EE && OE && (uE += XE), EE < UE && mE > pE && (uE += lE.sliceString(EE - pE, mE - pE, XE)), pE = UE + 1
+         }
+         return uE
```

#### 39. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L683-L687` → after: `L293-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L293-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L293-L306) · [Before (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L683-L687)

```diff
-     }
- 
-     function Fk(kk) {
-       return {
-         entityName: kk.str()
+       flatten(EE) {
+         for (let mE of this.children) mE.flatten(EE)
+       }
+       scanIdentical(EE, mE) {
+         if (!(EE instanceof PE)) return 0;
+         let XE = 0,
+           [uE, OE, pE, lE] = mE > 0 ? [0, 0, this.children.length, EE.children.length] : [this.children.length - 1, EE.children.length - 1, -1, -1];
+         for (;; uE += mE, OE += mE) {
+           if (uE == pE || OE == lE) return XE;
+           let UE = this.children[uE],
+             DE = EE.children[OE];
+           if (UE != DE) return XE + UE.scanIdentical(DE, mE);
+           XE += UE.length + 1
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L689-L694` → after: `L308-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L308-L330) · [Before (L689-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L689-L694)

```diff
-     }
- 
-     function Hk(kk) {
-       const Rk = kk.index(4);
-       return 0 === Rk ? kk.str() : 1 === Rk ? kk.long() : 2 === Rk ? kk.bool() : Fk(kk)
-     }
+       static from(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE.reduce(((EE, mE) => EE + mE.length + 1), -1),
+           XE = 0;
+         for (let cE of EE) XE += cE.lines;
+         if (XE < 32) {
+           let XE = [];
+           for (let mE of EE) mE.flatten(XE);
+           return new AE(XE, mE)
+         }
+         let uE = Math.max(32, XE >> 5),
+           OE = uE << 1,
+           pE = uE >> 1,
+           lE = [],
+           UE = 0,
+           DE = -1,
+           qE = [];
+ ... (7 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L696-L699` → after: `L332-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L332-L337) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L696-L699)

```diff
-     function Zk(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return kk.map(Hk)
-       }(kk)
+         function IE() {
+           0 != UE && (lE.push(1 == qE.length ? qE[0] : PE.from(qE, DE)), DE = -1, UE = qE.length = 0)
+         }
+         for (let cE of EE) CE(cE);
+         return IE(), 1 == lE.length ? lE[0] : new PE(lE, mE)
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L702-L705` → after: `L340-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L340-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L340-L346) · [Before (L702-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L702-L705)

```diff
-     function tk(kk) {
-       return {
-         translationKey: kk.str(),
-         params: Zk(kk)
+     function oE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
+       for (let OE = 0, pE = 0, lE = !0; pE < EE.length && OE <= uE; pE++) {
+         let UE = EE[pE],
+           DE = OE + UE.length;
+         DE >= XE && (DE > uE && (UE = UE.slice(0, uE - OE)), OE < XE && (UE = UE.slice(XE - OE)), lE ? (mE[mE.length - 1] += UE, lE = !1) : mE.push(UE)), OE = DE + 1
```

#### 43. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L709-L710` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L351-L352) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L709-L710)

```diff
-     function Xk(kk) {
-       return 0 === kk.index(2) ? null : kk.str()
+     function JE(EE, mE, XE) {
+       return oE(EE, [""], mE, XE)
```

#### 44. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L712-L718` → after: `L354-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L354-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L354-L380) · [Before (L712-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L712-L718)

```diff
- 
-     function xk(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return {
-           color: Xk(kk),
-           colour: Xk(kk),
-           fontSize: Xk(kk)
+     eE.empty = new AE([""], 0);
+     class TE {
+       constructor(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.dir = mE, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [EE], this.offsets = [mE > 0 ? 1 : (EE instanceof AE ? EE.text.length : EE.children.length) << 1]
+       }
+       nextInner(EE, mE) {
+         for (this.done = this.lineBreak = !1;;) {
+           let XE = this.nodes.length - 1,
+             uE = this.nodes[XE],
+             OE = this.offsets[XE],
+             pE = OE >> 1,
+             lE = uE instanceof AE ? uE.text.length : uE.children.length;
+           if (pE == (mE > 0 ? lE : 0)) {
+             if (0 == XE) return this.done = !0, this.value = "", this;
+             mE > 0 && this.offsets[XE - 1]++, this.nodes.pop(), this.offsets.pop()
+ ... (11 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L720-L726` → after: `L382-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L382-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L382-L385) · [Before (L720-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L720-L726)

```diff
-       }(kk)
-     }
- 
-     function Jk(kk) {
-       return {
-         icon: kk.str(),
-         style: xk(kk)
+       }
+       next() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return EE < 0 && (this.nextInner(-EE, -this.dir), EE = this.value.length), this.nextInner(EE, this.dir)
```

#### 46. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L729-L737` → after: `L388-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L388-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L388-L407) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L729-L737)

```diff
- 
-     function Nk(kk) {
-       const Rk = kk.index(3);
-       return 0 === Rk ? {
-         string: kk.str()
-       } : 1 === Rk ? {
-         styledEntityName: Fk(kk)
-       } : {
-         styledTranslatedText: tk(kk)
+     class yE {
+       constructor(EE, mE, XE) {
+         this.value = "", this.done = !1, this.cursor = new TE(EE, mE > XE ? -1 : 1), this.pos = mE > XE ? EE.length : 0, this.from = Math.min(mE, XE), this.to = Math.max(mE, XE)
+       }
+       nextInner(EE, mE) {
+         if (mE < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
+         EE += Math.max(0, mE < 0 ? this.pos - this.to : this.from - this.pos);
+         let XE = mE < 0 ? this.pos - this.from : this.to - this.pos;
+         EE > XE && (EE = XE), XE -= EE;
+         let {
+           value: uE
+         } = this.cursor.next(EE);
+         return this.pos += (uE.length + EE) * mE, this.value = uE.length <= XE ? uE : mE < 0 ? uE.slice(uE.length - XE) : uE.slice(0, XE), this.done = !this.value, this
+       }
+       next() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L740-L743` → after: `L410-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L410-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L410-L425) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L740-L743)

```diff
- 
-     function vk(kk) {
-       const Rk = kk.index(3);
-       return 0 === Rk ? null : 1 === Rk ? kk.str() : kk.long()
+     class bE {
+       constructor(EE) {
+         this.inner = EE, this.afterBreak = !0, this.value = "", this.done = !1
+       }
+       next() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           {
+             done: mE,
+             lineBreak: XE,
+             value: uE
+           } = this.inner.next(EE);
+         return mE && this.afterBreak ? (this.value = "", this.afterBreak = !1) : mE ? (this.done = !0, this.value = "") : XE ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = uE, this.afterBreak = !1), this
+       }
+       get lineBreak() {
+         return !1
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L745-L747` → after: `L427-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L427-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L427-L438) · [Before (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L745-L747)

```diff
- 
-     function fk(kk) {
-       return 0 === kk.index(2) ? null : kk.float()
+     "undefined" != typeof Symbol && (eE.prototype[Symbol.iterator] = function() {
+       return this.iter()
+     }, TE.prototype[Symbol.iterator] = yE.prototype[Symbol.iterator] = bE.prototype[Symbol.iterator] = function() {
+       return this
+     });
+     class HE {
+       constructor(EE, mE, XE, uE) {
+         this.from = EE, this.to = mE, this.number = XE, this.text = uE
+       }
+       get length() {
+         return this.to - this.from
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L750-L760` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L441-L442) · [Before (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L750-L760)

```diff
-     function ik(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return {
-           color: Xk(kk),
-           colour: Xk(kk),
-           fontWeight: vk(kk),
-           fontStyle: Xk(kk),
-           fontSize: Xk(kk),
-           opacity: fk(kk)
-         }
-       }(kk)
+     function hE(EE, mE, XE) {
+       return [mE = Math.max(0, Math.min(EE.length, mE)), Math.max(mE, Math.min(EE.length, XE))]
```

#### 50. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L763-L768` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L445-L446) · [Before (L763-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L763-L768)

```diff
-     function Vk(kk) {
-       return {
-         str: Nk(kk),
-         style: ik(kk),
-         clickableUrl: Xk(kk)
-       }
+     function jE(EE, mE) {
+       return DE(EE, mE, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
```

#### 51. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L771-L772` → after: `L449-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L449-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L449-L456) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L771-L772)

```diff
-     function sk(kk) {
-       return kk.str()
+     function zE(EE, mE) {
+       let XE = EE.charCodeAt(mE);
+       if (!((uE = XE) >= 55296 && uE < 56320) || mE + 1 == EE.length) return XE;
+       var uE;
+       let OE = EE.charCodeAt(mE + 1);
+       return function(EE) {
+         return EE >= 56320 && EE < 57344
+       }(OE) ? OE - 56320 + (XE - 55296 << 10) + 65536 : XE
```

#### 52. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L776` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L460) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L776)

```diff
-       return kk.IA(sk)
+       return EE <= 65535 ? String.fromCharCode(EE) : (EE -= 65536, String.fromCharCode(55296 + (EE >> 10), 56320 + (1023 & EE)))
```

#### 53. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L780` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L464) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L780)

```diff
-       return 0 === kk.index(2) ? null : uk(kk)
+       return EE < 65536 ? 1 : 2
```

#### 54. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L782-L790` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L466-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L466-L472) · [Before (L782-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L782-L790)

```diff
- 
-     function mk(kk) {
-       return {
-         type: kk.str(),
-         progress: kk.float(),
-         width: Xk(kk),
-         height: Xk(kk),
-         colours: Pk(kk),
-         backgroundColour: Xk(kk)
+     const iE = /\r\n?|\n/;
+     var sE = function(EE) {
+       return EE[EE.Simple = 0] = "Simple", EE[EE.TrackDel = 1] = "TrackDel", EE[EE.TrackBefore = 2] = "TrackBefore", EE[EE.TrackAfter = 3] = "TrackAfter", EE
+     }(sE || (sE = {}));
+     class RE {
+       constructor(EE) {
+         this.sections = EE
```

#### 55. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L792-L798` → after: `L474-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L474-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L474-L477) · [Before (L792-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L792-L798)

```diff
-     }
- 
-     function hk(kk) {
-       return {
-         type: kk.str(),
-         action: kk.str(),
-         style: ik(kk)
+       get length() {
+         let EE = 0;
+         for (let mE = 0; mE < this.sections.length; mE += 2) EE += this.sections[mE];
+         return EE
```

#### 56. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L800-L817` → after: `L479-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L479-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L479-L564) · [Before (L800-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L800-L817)

```diff
-     }
- 
-     function gk(kk) {
-       const Rk = kk.index(7);
-       return 0 === Rk ? {
-         string: kk.str()
-       } : 1 === Rk ? {
-         entityName: Fk(kk)
-       } : 2 === Rk ? {
-         translatedText: tk(kk)
-       } : 3 === Rk ? {
-         styledIcon: Jk(kk)
-       } : 4 === Rk ? {
-         cR: Vk(kk)
-       } : 5 === Rk ? {
-         styledProgressBar: mk(kk)
- ... (2 more removed lines; see GitHub link above)
+       get newLength() {
+         let EE = 0;
+         for (let mE = 0; mE < this.sections.length; mE += 2) {
+           let XE = this.sections[mE + 1];
+           EE += XE < 0 ? this.sections[mE] : XE
+         }
+         return EE
+       }
+       get empty() {
+         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
+       }
+       iterGaps(EE) {
+         for (let mE = 0, XE = 0, uE = 0; mE < this.sections.length;) {
+           let OE = this.sections[mE++],
+             pE = this.sections[mE++];
+           pE < 0 ? (EE(XE, uE, OE), uE += OE) : uE += pE, XE += OE
+ ... (70 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L820-L835` → after: `L567-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L567-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L567-L627) · [Before (L820-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L820-L835)

```diff
- 
-     function ek(kk) {
-       return kk.IA(gk)
-     }
-     const Wk = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
- 
-     function Ok(kk) {
-       return Wk[kk.index(5)]
-     }
- 
-     function Mk(kk) {
-       return 0 === kk.index(2) ? null : kk.double()
-     }
- 
-     function kR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
+     class BE extends RE {
+       constructor(EE, mE) {
+         super(EE), this.inserted = mE
+       }
+       apply(EE) {
+         if (this.length != EE.length) throw new RangeError("Applying change set to a document with the wrong length");
+         return gE(this, ((mE, XE, uE, OE, pE) => EE = EE.replace(uE, uE + (XE - mE), pE)), !1), EE
+       }
+       mapDesc(EE) {
+         return WE(this, EE, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
+       }
+       invert(EE) {
+         let mE = this.sections.slice(),
+           XE = [];
+         for (let uE = 0, OE = 0; uE < mE.length; uE += 2) {
+           let pE = mE[uE],
+ ... (45 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L837-L844` → after: `L629-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L629-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L629-L691) · [Before (L837-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L837-L844)

```diff
-           QQ: Mk(kk),
-           wQ: kk.double(),
-           TQ: kk.double(),
-           cQ: kk.bool(),
-           description: ek(kk),
-           yQ: kk.str(),
-           scale: Mk(kk),
-           rotation: Mk(kk)
+           changes: new BE(mE, XE),
+           filtered: RE.create(uE)
+         }
+       }
+       toJSON() {
+         let EE = [];
+         for (let mE = 0; mE < this.sections.length; mE += 2) {
+           let XE = this.sections[mE],
+             uE = this.sections[mE + 1];
+           uE < 0 ? EE.push(XE) : 0 == uE ? EE.push([XE]) : EE.push([XE].concat(this.inserted[mE >> 1].toJSON()))
+         }
+         return EE
+       }
+       static of (EE, mE, XE) {
+         let uE = [],
+           OE = [],
+ ... (47 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L846` → after: `L693-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L693-L697) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L846)

```diff
-       }(kk)
+         return new BE(mE, XE)
+       }
+       static createSet(EE, mE) {
+         return new BE(EE, mE)
+       }
```

#### 60. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L849-L850` → after: `L700-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L700-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L700-L704) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L849-L850)

```diff
-     function RR(kk) {
-       return 0 === kk.index(2) ? null : kk.bool()
+     function fE(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == mE && XE <= 0) return;
+       let OE = EE.length - 2;
+       OE >= 0 && XE <= 0 && XE == EE[OE + 1] ? EE[OE] += mE : OE >= 0 && 0 == mE && 0 == EE[OE] ? EE[OE + 1] += XE : uE ? (EE[OE] += mE, EE[OE + 1] += XE) : EE.push(mE, XE)
```

#### 61. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L853-L864` → after: `L707-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L707-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L707-L714) · [Before (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L853-L864)

```diff
-     function jR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return {
-           AQ: kk.double(),
-           icon: kk.str(),
-           label: ek(kk),
-           CQ: kk.bool(),
-           scale: Mk(kk),
-           rotation: Mk(kk),
-           EQ: RR(kk)
-         }
-       }(kk)
+     function KE(EE, mE, XE) {
+       if (0 == XE.length) return;
+       let uE = mE.length - 2 >> 1;
+       if (uE < EE.length) EE[EE.length - 1] = EE[EE.length - 1].append(XE);
+       else {
+         for (; EE.length < uE;) EE.push(eE.empty);
+         EE.push(XE)
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L867-L880` → after: `L717-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L717-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L717-L728) · [Before (L867-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L867-L880)

```diff
-     function rR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return {
-           QQ: Mk(kk),
-           LQ: kk.double(),
-           DQ: kk.double(),
-           bQ: kk.double(),
-           gravity: kk.double(),
-           BQ: kk.double(),
-           IQ: kk.double(),
-           dQ: kk.double(),
-           cQ: kk.bool(),
-           description: ek(kk),
-           icon: Xk(kk)
+     function gE(EE, mE, XE) {
+       let uE = EE.inserted;
+       for (let OE = 0, pE = 0, lE = 0; lE < EE.sections.length;) {
+         let UE = EE.sections[lE++],
+           DE = EE.sections[lE++];
+         if (DE < 0) OE += UE, pE += UE;
+         else {
+           let qE = OE,
+             CE = pE,
+             IE = eE.empty;
+           for (; qE += UE, CE += DE, DE && uE && (IE = IE.append(uE[lE - 2 >> 1])), !(XE || lE == EE.sections.length || EE.sections[lE + 1] < 0);) UE = EE.sections[lE++], DE = EE.sections[lE++];
+           mE(OE, qE, pE, CE, IE), OE = qE, pE = CE
```

#### 63. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L882` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L730) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L882)

```diff
-       }(kk)
+       }
```

#### 64. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L885-L893` → after: `L733-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L733-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L733-L771) · [Before (L885-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L885-L893)

```diff
-     function YR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return {
-           speed: kk.double(),
-           SQ: kk.double(),
-           label: ek(kk),
-           icon: Xk(kk),
-           scale: Mk(kk),
-           rotation: Mk(kk)
+     function WE(EE, mE, XE) {
+       let uE = [],
+         OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
+         pE = new NE(EE),
+         lE = new NE(mE),
+         UE = 0;
+       for (let DE = -1;;) {
+         if (++UE > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
+         if (pE.done && lE.len || lE.done && pE.len) throw new Error("Mismatched change set lengths");
+         if (-1 == pE.ins && -1 == lE.ins) {
+           let EE = Math.min(pE.len, lE.len);
+           fE(uE, EE, -1), pE.forward(EE), lE.forward(EE)
+         } else if (lE.ins >= 0 && (pE.ins < 0 || DE == pE.i || 0 == pE.off && (lE.len < pE.len || lE.len == pE.len && !XE))) {
+           let EE = lE.len;
+           for (fE(uE, lE.ins, -1); EE;) {
+             if (++UE > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
+ ... (23 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L895` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L773) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L895)

```diff
-       }(kk)
+       }
```

#### 66. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L898-L899` → after: `L776-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L776-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L776-L798) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L898-L899)

```diff
-     function QR(kk) {
-       return 0 === kk.index(2) ? null : kk.long()
+     function xE(EE, mE) {
+       let XE = [],
+         uE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
+         OE = new NE(EE),
+         pE = new NE(mE),
+         lE = 0;
+       for (let UE = !1;;) {
+         if (++lE > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
+         if (OE.done && pE.done) return uE ? BE.createSet(XE, uE) : RE.create(XE);
+         if (0 == OE.ins) fE(XE, OE.len, 0, UE), OE.next();
+         else if (0 != pE.len || pE.done) {
+           if (OE.done || pE.done) throw new Error("Mismatched change set lengths");
+           {
+             let EE = Math.min(OE.len2, pE.len),
+               mE = XE.length;
+             if (-1 == OE.ins) {
+ ... (7 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L901-L903` → after: `L800-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L800-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L800-L874) · [Before (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L901-L903)

```diff
- 
-     function wR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
+     class NE {
+       constructor(EE) {
+         this.set = EE, this.i = 0, this.next()
+       }
+       next() {
+         let {
+           sections: EE
+         } = this.set;
+         this.i < EE.length ? (this.len = EE[this.i++], this.ins = EE[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
+       }
+       get done() {
+         return -2 == this.ins
+       }
+       get len2() {
+         return this.ins < 0 ? this.len : this.ins
+       }
+ ... (59 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L905-L910` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L876-L877) · [Before (L905-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L905-L910)

```diff
-           nQ: kk.long(),
-           KQ: kk.double(),
-           aQ: kk.double(),
-           pQ: QR(kk),
-           label: ek(kk),
-           icon: Xk(kk)
+           anchor: this.anchor,
+           head: this.head
```

#### 69. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L912` → after: `L879-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L879-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L879-L886) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L912)

```diff
-       }(kk)
+       }
+       static fromJSON(EE) {
+         if (!EE || "number" != typeof EE.anchor || "number" != typeof EE.head) throw new RangeError("Invalid JSON representation for SelectionRange");
+         return wE.range(EE.anchor, EE.head)
+       }
+       static create(EE, mE, XE) {
+         return new FE(EE, mE, XE)
+       }
```

#### 70. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L914-L922` → after: `L888-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L888-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L888-L965) · [Before (L914-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L914-L922)

```diff
- 
-     function TR(kk) {
-       return {
-         type: Ok(kk),
-         progressBar: kR(kk),
-         timedClick: jR(kk),
-         gravityBar: rR(kk),
-         precisionBar: YR(kk),
-         rhythmClick: wR(kk)
+     class wE {
+       constructor(EE, mE) {
+         this.Dc = EE, this.mainIndex = mE
+       }
+       map(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return EE.empty ? this : wE.create(this.Dc.map((XE => XE.map(EE, mE))), this.mainIndex)
+       }
+       eq(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.Dc.length != EE.Dc.length || this.mainIndex != EE.mainIndex) return !1;
+         for (let XE = 0; XE < this.Dc.length; XE++)
+           if (!this.Dc[XE].eq(EE.Dc[XE], mE)) return !1;
+         return !0
+       }
+       get main() {
+ ... (62 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L927-L930` → after: `L969-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L969-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L969-L971) · [Before (L927-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L927-L930)

```diff
-     function yR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return cR[kk.index(2)]
-       }(kk)
+     function GE(EE, mE) {
+       for (let XE of EE.Dc)
+         if (XE.to > mE) throw new RangeError("Selection points outside of document")
```

#### 72. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L932-L934` → after: `L973-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L973-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L973-L998) · [Before (L932-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L932-L934)

```diff
- 
-     function UR(kk) {
-       return kk.float()
+     let vE = 0;
+     class nE {
+       constructor(EE, mE, XE, uE, OE) {
+         this.combine = EE, this.compareInput = mE, this.compare = XE, this.isStatic = uE, this.id = vE++, this.default = EE([]), this.extensions = "function" == typeof OE ? OE(this) : OE
+       }
+       get reader() {
+         return this
+       }
+       static define() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return new nE(EE.combine || (EE => EE), EE.compareInput || ((EE, mE) => EE === mE), EE.compare || (EE.combine ? (EE, mE) => EE === mE : VE), !!EE.static, EE.enables)
+       }
+       of(EE) {
+         return new YE([], this, 0, EE)
+       }
+       compute(EE, mE) {
+ ... (10 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L937-L938` → after: `L1001-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1001-L1002) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L937-L938)

```diff
-     function AR(kk) {
-       return kk.IA(UR)
+     function VE(EE, mE) {
+       return EE == mE || EE.length == mE.length && EE.every(((EE, XE) => EE === mE[XE]))
```

#### 74. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L940-L942` → after: `L1004-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1004-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1004-L1037) · [Before (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L940-L942)

```diff
- 
-     function CR(kk) {
-       return 0 === kk.index(2) ? null : AR(kk)
+     class YE {
+       constructor(EE, mE, XE, uE) {
+         this.dependencies = EE, this.facet = mE, this.type = XE, this.value = uE, this.id = vE++
+       }
+       dynamicSlot(EE) {
+         var mE;
+         let XE = this.value,
+           uE = this.facet.compareInput,
+           OE = this.id,
+           pE = EE[OE] >> 1,
+           lE = 2 == this.type,
+           UE = !1,
+           DE = !1,
+           qE = [];
+         for (let CE of this.dependencies) "doc" == CE ? UE = !0 : "selection" == CE ? DE = !0 : 0 == (1 & (null !== (mE = EE[CE.id]) && void 0 !== mE ? mE : 1)) && qE.push(EE[CE.id]);
+         return {
+ ... (18 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L945-L946` → after: `L1040-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1040-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1040-L1044) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L945-L946)

```diff
-     function ER(kk) {
-       return 0 === kk.index(2) ? null : ek(kk)
+     function kE(EE, mE, XE) {
+       if (EE.length != mE.length) return !1;
+       for (let uE = 0; uE < EE.length; uE++)
+         if (!XE(EE[uE], mE[uE])) return !1;
+       return !0
```

#### 76. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L949-L950` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1047-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1047-L1050) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L949-L950)

```diff
-     function GR(kk) {
-       return kk.long()
+     function rE(EE, mE) {
+       let XE = !1;
+       for (let uE of mE) 1 & qm(EE, uE) && (XE = !0);
+       return XE
```

#### 77. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L953-L957` → after: `L1053-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1053-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1053-L1057) · [Before (L953-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L953-L957)

```diff
-     function LR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return kk.IA(GR)
-       }(kk)
-     }
+     function ZE(EE, mE, XE) {
+       let uE = XE.map((mE => EE[mE.id])),
+         OE = XE.map((EE => EE.type)),
+         pE = uE.filter((EE => !(1 & EE))),
+         lE = EE[mE.id] >> 1;
```

#### 78. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L959-L960` → after: `L1059-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1059-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1059-L1105) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L959-L960)

```diff
-     function DR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
+       function UE(EE) {
+         let XE = [];
+         for (let mE = 0; mE < uE.length; mE++) {
+           let pE = Cm(EE, uE[mE]);
+           if (2 == OE[mE])
+             for (let EE of pE) XE.push(EE);
+           else XE.push(pE)
+         }
+         return mE.combine(XE)
+       }
+       return {
+         create(EE) {
+           for (let mE of uE) qm(EE, mE);
+           return EE.values[lE] = UE(EE), 1
+         },
+         update(EE, XE) {
+ ... (31 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L962-L963` → after: `L1107-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1107-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1107-L1117) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L962-L963)

```diff
-           KR: kk.str(),
-           aR: kk.long()
+           create: EE => (EE.values[mE] = this.create(EE), 1),
+           update: (EE, XE) => {
+             let uE = EE.values[mE],
+               OE = this.updateF(uE, XE);
+             return this.compareF(uE, OE) ? 0 : (EE.values[mE] = OE, 1)
+           },
+           reconfigure: (EE, XE) => {
+             let uE, OE = EE.facet(dE),
+               pE = XE.facet(dE);
+             return (uE = OE.find((EE => EE.field == this))) && uE != pE.find((EE => EE.field == this)) ? (EE.values[mE] = uE.create(EE), 1) : null != XE.config.address[this.id] ? (EE.values[mE] = XE.field(this), 0) : (EE.values[mE] = this.create(EE), 1)
+           }
```

#### 80. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L965` → after: `L1119-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1119-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1119-L1128) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L965)

```diff
-       }(kk)
+       }
+       init(EE) {
+         return [this, dE.of({
+           field: this,
+           create: EE
+         })]
+       }
+       get extension() {
+         return this
+       }
```

#### 81. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L969-L970` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1136) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L969-L970)

```diff
-       const Rk = kk.index(3);
-       return 0 === Rk ? null : 1 === Rk ? kk.str() : tk(kk)
+       return mE => new pm(mE, EE)
```

#### 82. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L972-L977` → after: `L1138-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1138-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1138-L1147) · [Before (L972-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L972-L977)

```diff
- 
-     function BR(kk) {
-       return {
-         dj: kk.str(),
-         lj: kk.str(),
-         Sj: kk.str()
+     const Om = {
+       highest: um(0),
+       high: um(Xm),
+       default: um(mm),
+       low: um(Em),
+       lowest: um(tE)
+     };
+     class pm {
+       constructor(EE, mE) {
+         this.inner = EE, this.prec = mE
```

#### 83. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L980-L986` → after: `L1150-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1150-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1150-L1236) · [Before (L980-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L980-L986)

```diff
- 
-     function IR(kk) {
-       return {
-         Nk: kk.str(),
-         vk: Xk(kk),
-         fk: Xk(kk),
-         ik: uk(kk)
+     class lm {
+       of(EE) {
+         return new Um(this, EE)
+       }
+       reconfigure(EE) {
+         return lm.reconfigure.of({
+           compartment: this,
+           extension: EE
+         })
+       }
+       get(EE) {
+         return EE.config.compartments.get(this)
+       }
+     }
+     class Um {
+       constructor(EE, mE) {
+ ... (71 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L990-L991` → after: `L1240-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1240-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1240-L1248) · [Before (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L990-L991)

```diff
-     function dR(kk) {
-       return kk.IA(IR)
+     function qm(EE, mE) {
+       if (1 & mE) return 2;
+       let XE = mE >> 1,
+         uE = EE.status[XE];
+       if (4 == uE) throw new Error("Cyclic dependency between fields and/or facets");
+       if (2 & uE) return uE;
+       EE.status[XE] = 4;
+       let OE = EE.computeSlot(EE, EE.config.dynamicSlots[XE]);
+       return EE.status[XE] = 2 | OE
```

#### 85. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L994-L999` → after: `L1251-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1251-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1251-L1343) · [Before (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L994-L999)

```diff
-     function lR(kk) {
-       return {
-         HR: kk.str(),
-         x: kk.long(),
-         y: kk.long(),
-         z: kk.long()
+     function Cm(EE, mE) {
+       return 1 & mE ? EE.config.staticValues[mE >> 1] : EE.values[mE >> 1]
+     }
+     const Im = nE.define(),
+       cm = nE.define({
+         combine: EE => EE.some((EE => EE)),
+         static: !0
+       }),
+       Lm = nE.define({
+         combine: EE => EE.length ? EE[0] : void 0,
+         static: !0
+       }),
+       Mm = nE.define(),
+       em = nE.define(),
+       Am = nE.define(),
+       Pm = nE.define({
+ ... (77 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1004` → after: `L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1433) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1004)

```diff
-       return kk.IA(lR)
+       return null == EE ? Qm : Array.isArray(EE) ? EE : [EE]
```

#### 87. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1008` → after: `L1445-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1445-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1445-L1513) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1008)

```diff
-       return 0 === kk.index(2) ? null : function(kk) {
+       return mE => {
+         if (!/\S/.test(mE)) return im.Space;
+         if (function(EE) {
+             if (Rm) return Rm.test(EE);
+             for (let mE = 0; mE < EE.length; mE++) {
+               let XE = EE[mE];
+               if (/\w/.test(XE) || XE > "\x80" && (XE.toUpperCase() != XE.toLowerCase() || sm.test(XE))) return !0
+             }
+             return !1
+           }(mE)) return im.Word;
+         for (let XE = 0; XE < EE.length; XE++)
+           if (mE.indexOf(EE[XE]) > -1) return im.Word;
+         return im.Other
+       }
+     }
+     class fm {
+ ... (53 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1010-L1012` → after: `L1515-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1515-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1515-L1517) · [Before (L1010-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1010-L1012)

```diff
-           kj: kk.float(),
-           Rj: kk.long(),
-           jj: kk.long()
+           changes: uE,
+           selection: wE.create(OE, mE.mainIndex),
+           effects: pE
```

#### 89. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1014` → after: `L1519-L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1519-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1519-L1621) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1014)

```diff
-       }(kk)
+       }
+       changes() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+         return EE instanceof BE ? EE : BE.of(EE, this.doc.length, this.facet(fm.lineSeparator))
+       }
+       toText(EE) {
+         return eE.of(EE.split(this.facet(fm.lineSeparator) || iE))
+       }
+       sliceDoc() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
+         return this.doc.sliceString(EE, mE, this.lineBreak)
+       }
+       facet(EE) {
+         let mE = this.config.address[EE.id];
+         return null == mE ? EE.default : (qm(this, mE), Cm(this, mE))
+ ... (87 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1017-L1026` → after: `L1624-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1624-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1624-L1656) · [Before (L1017-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1017-L1026)

```diff
-     function nR(kk) {
-       return {
-         blockName: kk.str(),
-         uR: kk.bool(),
-         PR: kk.bool(),
-         mR: kk.bool(),
-         hR: kk.float(),
-         gR: kk.float(),
-         eR: kk.long(),
-         WR: qR(kk)
+     function Km(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         uE = {};
+       for (let OE of EE)
+         for (let EE of Object.keys(OE)) {
+           let mE = OE[EE],
+             pE = uE[EE];
+           if (void 0 === pE) uE[EE] = mE;
+           else if (pE === mE || void 0 === mE);
+           else {
+             if (!Object.hasOwnProperty.call(XE, EE)) throw new Error("Config merge conflict for field " + EE);
+             uE[EE] = XE[EE](pE, mE)
+           }
+         }
+       for (let OE in mE) void 0 === uE[OE] && (uE[OE] = mE[OE]);
+       return uE
+ ... (17 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1030-L1033` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1660-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1660-L1661) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1030-L1033)

```diff
-     function KR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return kk.IA(nR)
-       }(kk)
+     function Wm(EE, mE) {
+       return EE == mE || EE.constructor == mE.constructor && EE.eq(mE)
```

#### 92. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1035-L1039` → after: `L1663-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1663-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1663-L1669) · [Before (L1035-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1035-L1039)

```diff
- 
-     function aR(kk) {
-       return {
-         iR: kk.str(),
-         VR: KR(kk)
+     gm.prototype.startSide = gm.prototype.endSide = 0, gm.prototype.point = !1, gm.prototype.mapMode = sE.TrackDel;
+     class xm {
+       constructor(EE, mE, XE) {
+         this.from = EE, this.to = mE, this.value = XE
+       }
+       static create(EE, mE, XE) {
+         return new xm(EE, mE, XE)
```

#### 93. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1043-L1046` → after: `L1673-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1673-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1673-L1718) · [Before (L1043-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1043-L1046)

```diff
-     function pR(kk) {
-       return {
-         blockName: kk.str(),
-         frequency: kk.float()
+     function Nm(EE, mE) {
+       return EE.from - mE.from || EE.value.startSide - mE.value.startSide
+     }
+     class Fm {
+       constructor(EE, mE, XE, uE) {
+         this.from = EE, this.to = mE, this.value = XE, this.bXE = uE
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(EE, mE, XE) {
+         let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           OE = XE ? this.to : this.from;
+         for (let pE = uE, lE = OE.length;;) {
+           if (pE == lE) return pE;
+           let uE = pE + lE >> 1,
+ ... (30 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1049-L1051` → after: `L1721-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1721-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1721-L1900) · [Before (L1049-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1049-L1051)

```diff
- 
-     function zR(kk) {
-       return kk.IA(pR)
+     class wm {
+       constructor(EE, mE, XE, uE) {
+         this.chunkPos = EE, this.chunk = mE, this.nextLayer = XE, this.bXE = uE
+       }
+       static create(EE, mE, XE, uE) {
+         return new wm(EE, mE, XE, uE)
+       }
+       get length() {
+         let EE = this.chunk.length - 1;
+         return EE < 0 ? 0 : Math.max(this.chunkEnd(EE), this.nextLayer.length)
+       }
+       get size() {
+         if (this.isEmpty) return 0;
+         let EE = this.nextLayer.size;
+         for (let mE of this.chunk) EE += mE.value.length;
+         return EE
+ ... (164 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1054-L1059` → after: `L1903-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1903-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L1903-L2003) · [Before (L1054-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1054-L1059)

```diff
-     function FR(kk) {
-       return {
-         Qj: kk.str(),
-         wj: kk.str(),
-         frequency: kk.float(),
-         Tj: zR(kk)
+     function nm(EE, mE, XE) {
+       let uE = new Map;
+       for (let pE of EE)
+         for (let EE = 0; EE < pE.chunk.length; EE++) pE.chunk[EE].bXE <= 0 && uE.set(pE.chunk[EE], pE.chunkPos[EE]);
+       let OE = new Set;
+       for (let pE of mE)
+         for (let EE = 0; EE < pE.chunk.length; EE++) {
+           let mE = uE.get(pE.chunk[EE]);
+           null == mE || (XE ? XE.mapPos(mE) : mE) != pE.chunkPos[EE] || (null === XE || void 0 === XE ? void 0 : XE.touchesRange(mE, mE + pE.chunk[EE].length)) || OE.add(pE.chunk[EE])
+         }
+       return OE
+     }
+     class Vm {
+       constructor(EE, mE, XE) {
+         let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = EE, this.skip = mE, this.HXE = XE, this.rank = uE
+ ... (85 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1063-L1064` → after: `L2007-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L2007-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L2007-L2089) · [Before (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1063-L1064)

```diff
-     function HR(kk) {
-       return kk.IA(FR)
+     function km(EE, mE) {
+       for (let XE = EE[mE];;) {
+         let uE = 1 + (mE << 1);
+         if (uE >= EE.length) break;
+         let OE = EE[uE];
+         if (uE + 1 < EE.length && OE.compare(EE[uE + 1]) >= 0 && (OE = EE[uE + 1], uE++), XE.compare(OE) < 0) break;
+         EE[uE] = XE, EE[mE] = OE, mE = uE
+       }
+     }
+     class rm {
+       constructor(EE, mE, XE) {
+         this.HXE = XE, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Ym.from(EE, mE, XE)
+       }
+       goto(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(EE, mE), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = EE, this.endSide = mE, this.openStart = -1, this.next(), this
+ ... (67 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1067-L1074` → after: `L2092-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L2092-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L2092-L2104) · [Before (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1067-L1074)

```diff
-     function ZR(kk) {
-       return {
-         blockName: kk.str(),
-         radius: kk.long(),
-         Aj: kk.long(),
-         XR: kk.long(),
-         xR: kk.long(),
-         Cj: kk.float()
+     function Zm(EE, mE, XE, uE, OE, pE) {
+       EE.goto(mE), XE.goto(uE);
+       let lE = uE + OE,
+         UE = uE,
+         DE = uE - mE,
+         qE = !!pE.boundChange;
+       for (let CE = !1;;) {
+         let mE = EE.to + DE - XE.to,
+           uE = mE || EE.endSide - XE.endSide,
+           OE = uE < 0 ? EE.to + DE : XE.to,
+           IE = Math.min(OE, lE);
+         if (EE.point || XE.point ? (EE.point && XE.point && Wm(EE.point, XE.point) && dm(EE.activeForPoint(EE.to), XE.activeForPoint(XE.to)) || pE.comparePoint(UE, IE, EE.point, XE.point), CE = !1) : (CE && pE.boundChange(UE), IE > UE && !dm(EE.active, XE.active) && pE.compareRan … [truncated]
+         UE = OE, uE <= 0 && EE.next(), uE >= 0 && XE.next()
```

#### 98. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1078-L1079` → after: `L2108-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L2108-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L2108-L2112) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1078-L1079)

```diff
-     function oR(kk) {
-       return kk.IA(ZR)
+     function dm(EE, mE) {
+       if (EE.length != mE.length) return !1;
+       for (let XE = 0; XE < EE.length; XE++)
+         if (EE[XE] != mE[XE] && !Wm(EE[XE], mE[XE])) return !1;
+       return !0
```

#### 99. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1082-L1091` → after: `L2115-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L2115-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L2115-L2117) · [Before (L1082-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1082-L1091)

```diff
-     function tR(kk) {
-       return {
-         XR: kk.long(),
-         xR: kk.long(),
-         JR: kk.long(),
-         NR: kk.bool(),
-         vR: aR(kk),
-         rj: HR(kk),
-         yj: oR(kk)
-       }
+     function am(EE, mE) {
+       for (let XE = mE, uE = EE.length - 1; XE < uE; XE++) EE[XE] = EE[XE + 1];
+       EE.pop()
```

#### 100. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1094-L1095` → after: `L2120-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L2120-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L2120-L2122) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1094-L1095)

```diff
-     function XR(kk) {
-       return kk.IA(tR)
+     function tm(EE, mE, XE) {
+       for (let uE = EE.length - 1; uE >= mE; uE--) EE[uE + 1] = EE[uE];
+       EE[mE] = XE
```

#### 101. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1098-L1104` → after: `L2125-L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L2125-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L2125-L2129) · [Before (L1098-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1098-L1104)

```diff
-     function xR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return {
-           name: kk.str(),
-           Dj: Xk(kk)
-         }
-       }(kk)
+     function EX(EE, mE) {
+       let XE = -1,
+         uE = 1e9;
+       for (let OE = 0; OE < mE.length; OE++)(mE[OE] - uE || EE[OE].endSide - EE[XE].endSide) < 0 && (XE = OE, uE = mE[OE]);
+       return XE
```

#### 102. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1107-L1113` → after: `L2132-L2136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L2132-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L2132-L2136) · [Before (L1107-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1107-L1113)

```diff
-     function JR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return {
-           terrain: xR(kk),
-           bj: oR(kk)
-         }
-       }(kk)
+     function mX(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EE.length,
+         uE = 0;
+       for (let OE = 0; OE < XE && OE < EE.length;) 9 == EE.charCodeAt(OE) ? (uE += mE - uE % mE, OE++) : (uE++, OE = jE(EE, OE));
+       return uE
```

#### 103. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1116-L1122` → after: `L2139-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L2139-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L2139-L2145) · [Before (L1116-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L1116-L1122)

```diff
-     function NR(kk) {
-       return 0 === kk.index(2) ? null : function(kk) {
-         return {
-           layers: XR(kk),
-           Ej: JR(kk)
-         }
-       }(kk)
+     function XX(EE, mE, XE, uE) {
+       for (let OE = 0, pE = 0;;) {
+         if (pE >= mE) return OE;
+         if (OE == EE.length) break;
+         pE += 9 == EE.charCodeAt(OE) ? XE - pE % XE : 1, OE = jE(EE, OE)
+       }
+       return !0 === uE ? -1 : EE.length
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/353.js#L4)

```diff
-   44173: (kk, Rk, jk) => {
+   54067: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L24` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/353.js#L6) · [Before (L6-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/353.js#L6-L24)

```diff
-       d: () => wk,
-       e: () => Qk
-     });
-     var rk = jk(3046),
-       Yk = jk(782);
- 
-     function Qk(kk, Rk) {
-       return null !== kk.gameSource && (0, rk.p)(Rk, kk.gameSource)
-     }
- 
-     function wk(kk, Rk) {
-       if (null === kk.gameSource || "" === kk.gameSource || null === Rk) return !0;
-       const jk = (0, Yk.j)(Rk) ? (0, Yk.t)(Rk) : null;
-       return null !== jk && Qk(kk, jk)
-     }
-   },
- ... (3 more removed lines; see GitHub link above)
+       c: () => uE
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L26-L93` → after: `L8-L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/353.js#L8-L6410) · [Before (L26-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/353.js#L26-L93)

```diff
-     var rk = jk(768),
-       Yk = jk(44125),
-       Qk = jk(41788);
-     async function wk(kk) {
-       const Rk = await (0, Yk.i)({
-         Helmet: jk(44130),
-         Chestplate: jk(44138),
-         Gauntlets: jk(44147),
-         Leggings: jk(44152),
-         Boots: jk(44154)
-       } [rk.b[kk]]);
-       try {
-         return (0, Qk.o)(Rk)
-       } finally {
-         Rk.close()
-       }
- ... (52 more removed lines; see GitHub link above)
+     const uE = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (6387 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L95` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/353.js#L6412) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/353.js#L95)

```diff
-   44066: (kk, Rk, jk) => {
+   54063: (EE, mE, XE) => {
```

#### 5. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L99-L455` → after: `L6416-L6697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6416-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/353.js#L6416-L6697) · [Before (L99-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/353.js#L99-L455)

```diff
-     var rk = jk(1040),
-       Yk = jk(1032),
-       Qk = jk(5949);
-     const wk = new class {
-       constructor(kk) {
-         this.deps = kk, this.enabled = void 0, this.restoredCount = 0
-       }
-       beforeFrame(kk, Rk) {
-         this.enabled ??= this.deps.on();
-         const jk = this.enabled && this.restoredCount < 3 && this.deps.hidden(Rk),
-           {
-             Rkk: rk
-           } = kk;
-         null === rk || void 0 === rk || rk(jk)
-       }
-       lost(kk) {
- ... (341 more removed lines; see GitHub link above)
+     const uE = String.raw`import type {
+ 	GameApi,
+ 	Console,
+ 	EntityId,
+ 	Pos,
+ 	LifeformId,
+ 	PlayerId,
+ 	PlayerDbId,
+ 	LifeformBodyPart,
+ 	PlayerAttemptDamageOtherPlayerOpts,
+ 	HittingSoundOverride,
+ 	DamageCause,
+ 	ItemName,
+ 	EnchantmentAttributes,
+ 	EnchantmentPerk,
+ 	EnchantmentTier,
+ ... (266 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L457-L615` → after: `L6699-L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6699-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/353.js#L6699-L7448) · [Before (L457-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/353.js#L457-L615)

```diff
-     function wk(kk, Rk) {
-       return {
-         ...kk,
-         armourAtlasUrl: () => {
-           var jk, rk;
-           return null !== (jk = null === (rk = Rk()) || void 0 === rk ? void 0 : rk.armourAtlasUrl()) && void 0 !== jk ? jk : kk.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: jk => ck(Rk(), (kk => kk.LIFEFORM_ATLAS_PATHS[jk]), (() => kk.lifeformAtlasUrl(jk))),
-         groupAtlasUrl: jk => ck(Rk(), (kk => kk.GROUP_ATLAS_PATHS[jk]), (() => kk.groupAtlasUrl(jk))),
-         particleItemUrl: rk => yk(Rk(), (async () => {
-           const kk = await jk.e(54).then((() => jk(56368))).catch((() => null));
-           return (null === kk || void 0 === kk ? void 0 : kk.particleItemSprite(rk)) || null
-         }), (() => kk.particleItemUrl(rk))),
-         blockImageUrl: jk => yk(Rk(), (async () => {
-           var kk, Rk;
-           return null !== (kk = null === (Rk = await Tk()) || void 0 === Rk ? void 0 : Rk.blockImageName(jk)) && void 0 !== kk ? kk : null
- ... (143 more removed lines; see GitHub link above)
+ declare global {
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	const lobbyOwnerId: string | null
+ 	const console: Console
+ 	/** Game API */
+ 	const api: GameApi
+ 
+ 	/**
+ 	 * Called every tick, 20 times per second
+ ... (734 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/354.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   44068: (kk, Rk, jk) => {
+   54076: (EE, mE, XE) => {
+     function uE() {
+       return uE = Object.assign ? Object.assign.bind() : function(EE) {
+         for (var mE = 1; mE < arguments.length; mE++) {
+           var XE = arguments[mE];
+           for (var uE in XE)({}).hasOwnProperty.call(XE, uE) && (EE[uE] = XE[uE])
+         }
+         return EE
+       }, uE.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L6-L11` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/354.js#L15-L16) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/354.js#L6-L11)

```diff
-       e: () => Sk,
-       g: () => Ck,
-       i: () => Ik,
-       j: () => lk,
-       l: () => dk,
-       p: () => qk
+       c: () => cE,
+       g: () => UE
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L13-L30` → after: `L18-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L18-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/354.js#L18-L218) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/354.js#L13-L30)

```diff
-     var rk = jk(900),
-       Yk = jk(21),
-       Qk = jk(29),
-       wk = jk(5876),
-       Tk = jk(1663),
-       ck = jk(39010),
-       yk = jk(993),
-       Uk = jk(117),
-       Ak = jk(891);
- 
-     function Ck() {
-       var kk;
-       const Rk = (0, wk.E)(),
-         jk = function(kk, Rk) {
-           return {
-             sampleCount: kk.antiAliasing ? 4 : 1,
- ... (2 more removed lines; see GitHub link above)
+     var OE = !1;
+     try {
+       OE = "undefined" !== typeof localStorage
+     } catch (ME) {}
+     var pE = "undefined" !== typeof process,
+       lE = OE && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || pE && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(EE) {
+         return ""
+       };
+ ... (185 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L32-L291` → after: `L220-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/354.js#L220-L229) · [Before (L32-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/354.js#L32-L291)

```diff
-         }(Yk.c.get("clientEscMenuOptions"), Rk);
-       return jk.sampleCount > 1 && (0, ck.d)() && (jk.sampleCount = 1), jk.n = null !== (kk = (0, ck.p)()) && void 0 !== kk ? kk : jk.n, rk.l.includes((0, Uk.getSoftwareRenderer)()) && (jk.sampleCount = 1, jk.n = Math.max(jk.n, (0, wk.t)(Ak.s.pixelScale, Rk))), jk
-     }
-     let Ek = null,
-       Gk = null;
-     const Lk = new Set;
-     let Dk = null;
- 
-     function bk() {
-       for (const kk of Lk) kk()
-     }
- 
-     function Bk() {
-       if (null === Ek) {
-         const kk = document.createElement("div");
-         kk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", kk.setAttribute("aria-hidden", "true"), document.body.append(kk), Gk = kk, Ek = new wk.c(kk, bk)
- ... (244 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(mE) {
+           var XE = OE.has(mE.fileName);
+           return EE.writeFile(mE.fileName, mE.text), OE.set(mE.fileName, mE), XE
+         },
+         deleteFile: function(mE) {
+           var XE = OE.has(mE.fileName);
+           return OE.delete(mE.fileName), EE.deleteFile(mE.fileName), XE
+         }
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L49` → after: `L4-L111620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4-L111620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/355.js#L4-L111620) · [Before (L4-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/355.js#L4-L49)

```diff
-   44090: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Yk,
-       g: () => Qk
-     });
-     let rk = Number.NEGATIVE_INFINITY;
- 
-     function Yk() {
-       rk = performance.now()
-     }
- 
-     function Qk(kk, Rk) {
-       return Rk - rk <= kk
-     }
-   },
-   44075: (kk, Rk, jk) => {
- ... (30 more removed lines; see GitHub link above)
+   54087: (EE, mE, XE) => {
+     var uE = "/index.js",
+       OE = {};
+     (EE => {
+       var mE = Object.defineProperty,
+         OE = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (EE, XE) => {
+           for (var uE in XE) mE(EE, uE, {
+             get: XE[uE],
+             enumerable: !0
+           })
+         }),
+         pE = {};
+       OE(pE, {
+         ANONYMOUS: () => r3,
+         AccessFlags: () => Dp,
+         AssertionLevel: () => TX,
+ ... (111601 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L51-L113` → after: `L111622-L125585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR111622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L111622-L125585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/355.js#L111622-L125585) · [Before (L51-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/355.js#L51-L113)

```diff
-       } finally {
-         wk = !1
-       }
-     }
- 
-     function yk(kk, Rk) {
-       if (wk) return !1;
-       switch (kk) {
-         case rk.M.MouseDown:
-         case rk.M.MouseUp:
-         case rk.M.TouchStart:
-         case rk.M.TouchEnd:
-         case rk.M.TouchCancel:
-         case rk.M.TouchButton:
-           return !0;
-         case rk.M.KeyDown:
- ... (47 more removed lines; see GitHub link above)
+       }
+ 
+       function qAE(EE, mE, XE, uE) {
+         us(EE) || DAE(EE.pos, mE, XE, uE)
+       }
+ 
+       function CAE(EE, mE, XE) {
+         return cAE(Lq(EE, mE), XE)
+       }
+ 
+       function IAE(EE, mE, XE, uE) {
+         let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         return cAE(Lq(!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5] ? EE.getFullStart() : EE.getStart(uE), mE.getEnd()), "code", U_(XE, uE), OE)
+       }
+ 
+       function cAE(EE, mE) {
+ ... (13948 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L4)

```diff
-   44229: (kk, Rk, jk) => {
+   54382: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L6-L8)

```diff
-       d: () => Ck,
-       g: () => ck,
-       i: () => Uk
+       collectImportedWorldCodePluginNames: () => qE
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L10-L72` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L8-L11) · [Before (L10-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L10-L72)

```diff
-     var rk = jk(2613),
-       Yk = jk(1655),
-       Qk = jk(43886),
-       wk = jk(43894),
-       Tk = jk(43912);
-     const ck = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(kk) {
-         const Rk = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const rk of kk.Jk) {
- ... (47 more removed lines; see GitHub link above)
+     var uE = XE(4243),
+       OE = XE(42124),
+       pE = XE(54087),
+       lE = XE.n(pE);
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L75` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L14-L22) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L75)

```diff
-       return yk[kk]
+       return lE().isImportDeclaration(EE) && lE().isStringLiteral(EE.moduleSpecifier) && function(EE) {
+         const mE = EE.importClause;
+         if (!mE) return !0;
+         if (mE.isTypeOnly) return !1;
+         const XE = mE.namedBindings;
+         return !(XE && !lE().isNamespaceImport(XE)) || !!mE.name || XE.elements.some((EE => !EE.isTypeOnly))
+       }(EE) || lE().isExportDeclaration(EE) && EE.moduleSpecifier && lE().isStringLiteral(EE.moduleSpecifier) && function(EE) {
+         return !EE.isTypeOnly && (!EE.exportClause || !lE().isNamedExports(EE.exportClause) || 0 === EE.exportClause.elements.length || EE.exportClause.elements.some((EE => !EE.isTypeOnly)))
+       }(EE) ? EE.moduleSpecifier.text : lE().isImportEqualsDeclaration(EE) && !EE.isTypeOnly && lE().isExternalModuleReference(EE.moduleReference) && EE.moduleReference.expression && lE().isStringLiteral(EE.moduleReference.expression) ? EE.moduleReference.expression.text : lE().i … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L79-L80` → after: `L25-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L25-L37) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L79-L80)

```diff
-     function Ck(kk) {
-       return Ak.add(kk)
+     function DE(EE, mE, XE) {
+       if (!mE.startsWith("./") && !mE.startsWith("../")) return;
+       const OE = ((EE.includes("/") ? EE.slice(0, EE.lastIndexOf("/") + 1) : "") + mE).split("/"),
+         pE = [];
+       for (const uE of OE)
+         if ("" !== uE && "." !== uE)
+           if (".." !== uE) pE.push(uE);
+           else {
+             if (0 === pE.length) return;
+             pE.pop()
+           } const lE = pE.join("/");
+       for (const UE of [lE, `${lE}.ts`, `${lE}.js`])
+         if (UE in XE && !(0, uE.o)(UE)) return UE
```

#### 6. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L84-L99` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L41-L44) · [Before (L84-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L84-L99)

```diff
-       Ak.callEach(kk, "a roster listener")
-     }(0, Tk.l)(Qk.U, (kk => {
-       const Rk = (0, wk.e)(Qk.U, kk);
-       if (void 0 === Rk) return;
-       const jk = Rk.Jk.some((kk => {
-           let {
-             Nk: Rk,
-             vk: jk
-           } = kk;
-           return null !== jk && ck.has(Rk) && ck.getName(Rk) !== jk
-         })),
-         {
-           added: Yk,
-           removed: Tk,
-           settingChanges: yk
-         } = ck.apply(Rk),
+       const mE = new Set,
+         XE = (0, OE.c)(EE);
+       if (!XE) return [];
+       const uE = [XE],
```

#### 7. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L101-L132` → after: `L46-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L46-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L46-L61) · [Before (L101-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L101-L132)

```diff
-       for (const rk of yk)
-         for (const kk in rk.settings) Uk.add(kk);
-       const Ak = jk || Yk.length > 0 || Tk.length > 0;
-       (Ak || Uk.has("hideNameSeed")) && function() {
-         const kk = new Map;
-         for (const Rk of ck.ids()) {
-           const jk = ck.getName(Rk),
-             rk = ck.getSetting(Rk, "hideNameSeed");
-           void 0 !== jk && void 0 !== rk && null !== rk && kk.set(jk, rk)
-         }
-         rk.e.replaceAll(kk)
-       }(), Ek({
-         kind: "roster",
-         members: Ak,
-         settings: Uk
-       })
- ... (16 more removed lines; see GitHub link above)
+       for (; uE.length > 0;) {
+         const XE = uE.pop();
+         if (!XE || pE.has(XE)) continue;
+         pE.add(XE);
+         const qE = lE().createSourceFile(XE, EE[XE], lE().ScriptTarget.Latest, !1),
+           CE = qE => {
+             const IE = UE(qE),
+               cE = IE ? (0, OE.r)(IE) : null;
+             if (cE) mE.add(cE);
+             else if (IE) {
+               const mE = DE(XE, IE, EE);
+               mE && !pE.has(mE) && uE.push(mE)
+             }
+             lE().forEachChild(qE, CE)
+           };
+         CE(qE)
```

#### 8. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L134-L144` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L63-L64) · [Before (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L134-L144)

```diff
-     })), (0, Tk.f)((() => {
-       ck.clear(), yk = {}, rk.e.clear(), Ek({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, Tk.j)((() => {
-       ck.clear(), Ek({
-         kind: "reset",
-         resume: !0
-       })
-     }))
+       return [...mE].sort()
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L146-L157` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L66) · [Before (L146-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L146-L157)

```diff
-   56328: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       packetTapSource: () => Ck
-     });
-     var rk = jk(2633),
-       Yk = jk(43858),
-       Qk = jk(7786),
-       wk = jk(44229),
-       Tk = jk(41718),
-       ck = jk(21),
-       yk = (jk(1802), jk(42216), jk(7800));
- 
+   54129: EE => {
```

#### 10. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L159-L191` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L68-L69) · [Before (L159-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L159-L191)

```diff
-       const Rk = kk.host(),
-         jk = [],
-         rk = [NaN, NaN, NaN];
-       let Qk = Number.MAX_SAFE_INTEGER,
-         wk = !1;
-       if (null !== Rk && void 0 !== Rk && Rk.isCoreRunning)
-         if (Rk.api.readPosition(Rk.api.localId, rk)) {
-           wk = Rk.chunks.isLoaded(rk[0], rk[1], rk[2]);
-           const kk = Rk.api.apiView;
-           Qk = Math.max(Math.abs(Yk.s.localVel(kk, 0, 0)), Math.abs(Yk.s.localVel(kk, 0, 1)), Math.abs(Yk.s.localVel(kk, 0, 2))), wk || jk.push("the player's chunk isn't stored")
-         } else jk.push("the local player hasn't spawned");
-       else jk.push("no game session");
-       const Tk = kk.header();
-       let Uk = !0;
-       if (kk.rendererBound()) {
-         var Ak, Ck;
- ... (17 more removed lines; see GitHub link above)
+       var mE = new Error("Cannot find module '" + EE + "'");
+       throw mE.code = "MODULE_NOT_FOUND", mE
```

#### 11. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L193-L276` → after: `L71-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/356.js#L71-L79) · [Before (L193-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/356.js#L193-L276)

```diff
-     const Ak = [
-       [0, 0, 0],
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 1, 0],
-       [0, -1, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
- 
-     function Ck(kk) {
-       const Rk = () => {
-           const kk = (0, Tk.i)();
-           return null !== kk && void 0 !== kk && kk.isCoreRunning ? kk : null
-         },
-         jk = [0, 0, 0];
- ... (68 more removed lines; see GitHub link above)
+     mE.keys = () => [], mE.resolve = mE, mE.id = 54129, EE.exports = mE
+   },
+   54118: () => {},
+   54103: () => {},
+   54136: () => {},
+   54114: () => {},
+   54107: () => {},
+   54094: () => {},
+   54123: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/357.js#L4)

```diff
-   44292: (kk, Rk, jk) => {
+   54160: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/357.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/357.js#L6-L9)

```diff
-       iconPackKib: () => Ck,
-       loadIconPack: () => ck,
-       packedBlockTexture: () => Uk,
-       packedItemSprite: () => Ak
+       default: () => hE
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L11-L15` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/357.js#L8-L19) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/357.js#L11-L15)

```diff
-     let rk = null,
-       Yk = null,
-       Qk = null;
-     const wk = new Map,
-       Tk = new Set;
+     var uE = XE(86),
+       OE = XE(7771),
+       pE = XE(2306),
+       lE = XE(1392),
+       UE = XE.n(lE),
+       DE = XE(1991),
+       qE = XE(1530),
+       CE = XE(7741),
+       IE = XE(7804),
+       cE = XE(7755),
+       LE = XE(7763),
+       ME = XE(1412);
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L17-L43` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/357.js#L21-L22) · [Before (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/357.js#L17-L43)

```diff
-     function ck() {
-       const kk = "static/media/iconpack.d2e34e1b24e7103e.bin";
-       return Qk ??= (async () => {
-         const Rk = await fetch(`${jk.p}${kk}`, {
-           priority: "low"
-         });
-         if (!Rk.ok) throw new Error(`HTTP ${Rk.status}`);
-         const Qk = await Rk.blob(),
-           wk = new DataView(await Qk.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           Tk = JSON.parse(await Qk.slice(4, 4 + wk).text());
-         let ck = 4 + wk;
-         const yk = kk => {
-             const Rk = new Map;
-             for (const [jk, rk] of kk) Rk.set(jk, {
-               start: ck,
-               end: ck + rk
- ... (11 more removed lines; see GitHub link above)
+     function eE(EE) {
+       return EE.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L46-L55` → after: `L25-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L25-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/357.js#L25-L53) · [Before (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/357.js#L46-L55)

```diff
-     function yk(kk, Rk, jk) {
-       if (null === jk) return null;
-       const Qk = `${kk}/${Rk}`;
-       if (null === rk || null === Yk) return Tk.add(Qk), jk;
-       const ck = wk.get(Qk);
-       if (void 0 !== ck) return ck;
-       const yk = Yk[kk].get(Rk);
-       if (void 0 === yk || Tk.has(Qk)) return jk;
-       const Uk = URL.createObjectURL(rk.slice(yk.start, yk.end, "image/png"));
-       return wk.set(Qk, Uk), Uk
+     function AE(EE) {
+       const mE = [];
+       for (const pE of EE.split("\n")) {
+         const EE = pE.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         EE && mE.push({
+           indent: EE[1].replace(/\t/g, "  ").length,
+           marker: EE[2],
+           content: EE[3]
+         })
+       }
+       let XE = "";
+       const uE = [],
+         OE = "-" !== mE[0].marker ? "ol" : "ul";
+       for (const {
+           indent: pE,
+           content: lE
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L59` → after: `L57-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L57-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/357.js#L57-L72) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/357.js#L59)

```diff
-       return yk("blocks", kk, Rk)
+       const XE = [],
+         uE = EE.toLowerCase(),
+         OE = mE.toLowerCase();
+       let pE = 0;
+       for (; pE < EE.length;) {
+         const lE = uE.indexOf(OE, pE);
+         if (-1 === lE) {
+           XE.push(EE.slice(pE));
+           break
+         }
+         lE > pE && XE.push(EE.slice(pE, lE)), XE.push((0, ME.jsx)("mark", {
+           className: "DocsHighlight",
+           children: EE.slice(lE, lE + mE.length)
+         }, lE)), pE = lE + mE.length
+       }
+       return XE
```

#### 7. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L61-L68` → after: `L74-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L74-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/357.js#L74-L426) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/357.js#L61-L68)

```diff
- 
-     function Ak(kk, Rk) {
-       return yk("items", kk, Rk)
-     }
- 
-     function Ck() {
-       return null === rk ? 0 : Math.round(rk.size / 1024)
-     }
+     var JE = XE(1897),
+       TE = XE(1865),
+       yE = XE(38560),
+       bE = XE(38564);
+     const HE = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+ ... (337 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/358.js#L4)

```diff
-   44395: (kk, Rk, jk) => {
+   54367: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/358.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/358.js#L6)

```diff
-       default: () => rk
+       handleLobbyPromoMessage: () => CE
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L8-L63` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/358.js#L8-L41) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/358.js#L8-L63)

```diff
-     const rk = {
-       welcome: jk.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: jk.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: jk.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: jk.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: jk.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: jk.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: jk.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: jk.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: jk.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: jk.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: jk.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: jk.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: jk.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: jk.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: jk.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var uE = XE(1021),
+       OE = XE(42093),
+       pE = XE(2630),
+       lE = XE(1778);
+     const UE = 6e5;
+ 
+     function DE(EE) {
+       null !== (0, OE.k)(EE) && (0, lE.v)(uE.y, {
+         maxAgeMs: UE
+       }).catch((() => null)).then((EE => {
+         null !== EE && pE.gameBridge.send("setLobbyPromoShown", EE)
+       }))
+     }
+     let qE = !1;
+ 
+     function CE(EE, mE) {
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/359.js#L4)

```diff
-   44668: (kk, Rk, jk) => {
+   54369: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/359.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/359.js#L6-L9)

```diff
-       AchievementsMenuBody: () => ak,
-       AchievementsTabLabel: () => dk,
-       AchievementsTabShown: () => nk,
-       default: () => Sk
+       openSeasonPassRewardsCreditedPopup: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L11-L28` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/359.js#L8-L10) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/359.js#L11-L28)

```diff
-     jk(41814);
-     var rk = jk(76),
-       Yk = jk(460),
-       Qk = jk(1386),
-       wk = jk(1528),
-       Tk = jk(1995),
-       ck = jk(44349),
-       yk = jk(44342),
-       Uk = jk(44676),
-       Ak = jk(44692),
-       Ck = jk(44711),
-       Ek = jk(44698),
-       Gk = jk(44720),
-       Lk = jk(41837),
-       Dk = jk(44735),
-       bk = jk(38891),
- ... (2 more removed lines; see GitHub link above)
+     var uE = XE(1850),
+       OE = XE(1859),
+       pE = XE(1412);
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L31-L52` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/359.js#L13-L35) · [Before (L31-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/359.js#L31-L52)

```diff
-       var Rk, jk;
-       let {
-         nameClassName: rk
-       } = kk;
-       const {
-         t: Yk,
-         selectedLanguage: Qk
-       } = (0, wk.D)(), {
-         claimable: Tk
-       } = (0, yk.h)(), ck = (0, yk.l)(), Uk = (0, Lk.e)(ck ? null : Gk.e), Ak = (0, Gk.f)("loaded" === Uk.status ? Uk.response : null, null), Ck = ck ? Tk.length : null !== (Rk = null === (jk = Ak.snapshot) || void 0 === jk ? void 0 : jk.claimable.length) && void 0 !== Rk ? Rk :  … [truncated]
-       return (0, Bk.jsxs)(Bk.Fragment, {
-         children: [(0, Bk.jsx)("span", {
-           className: rk,
-           children: Yk("achievements:tab")
-         }), Ck > 0 && (0, Bk.jsx)("span", {
-           className: "AchievementsTabCount",
- ... (6 more removed lines; see GitHub link above)
+       uE.NotificationProvider.showCustomPopup({
+         body: mE => (0, pE.jsx)(OE.k, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: mE
+           },
+           children: (0, pE.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: EE.map((EE => {
+               let {
+                 name: mE,
+                 amount: XE
+               } = EE;
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L4)

```diff
-   44676: (kk, Rk, jk) => {
+   54387: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L6)

```diff
-       b: () => tR
+       ensureLocalBloxdTypes: () => PE
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L732` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L8-L17) · [Before (L8-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L8-L732)

```diff
-     var rk = jk(76),
-       Yk = jk(94),
-       Qk = jk(1383),
-       wk = jk.n(Qk),
-       Tk = jk(4490),
-       ck = jk(41835),
-       yk = jk(1528),
-       Uk = jk(4553),
-       Ak = jk(38898),
-       Ck = jk(7047),
-       Ek = jk(44684),
-       Gk = jk(44382),
-       Lk = jk(1970),
-       Dk = jk(1842),
-       bk = jk(1867),
-       Bk = jk(44692),
- ... (709 more removed lines; see GitHub link above)
+     var uE = XE(7807),
+       OE = XE(54067),
+       pE = XE(54063),
+       lE = XE(42113),
+       UE = XE(42124),
+       DE = XE(42130);
+     const qE = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 4. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L735-L743` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L20) · [Before (L735-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L735-L743)

```diff
-       return bR(LR, "dragging" === kk.phase ? {
-         type: "cancel"
-       } : "pending" === kk.phase ? {
-         type: "release"
-       } : DR)
-     }
- 
-     function IR(kk, Rk, jk) {
-       return Math.hypot(Rk - kk.startX, jk - kk.startY) > yR
+       return EE.replace(/^\//, "")
```

#### 5. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L747-L755` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L24) · [Before (L747-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L747-L755)

```diff
-       return String(kk)
-     }
-     var lR = jk(12790);
-     const SR = 600,
-       qR = 150;
- 
-     function nR(kk, Rk) {
-       var jk, rk, Yk;
-       return "off" === (Yk = null === (jk = document.elementFromPoint(kk, Rk)) || void 0 === jk || null === (rk = jk.closest(`[${GR}]`)) || void 0 === rk ? void 0 : rk.getAttribute(GR)) || "row" === Yk ? Yk : null !== Yk && void 0 !== Yk && /^\d+$/.test(Yk) ? Number(Yk) : null
+       return CE((0, UE.t)(EE.name, "")).replace(/\/$/, "")
```

#### 6. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L759-L1171` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L28) · [Before (L759-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L759-L1171)

```diff
-       const Rk = new AbortController;
-       window.addEventListener("click", (jk => {
-         jk.target instanceof Node && kk.contains(jk.target) && (jk.preventDefault(), jk.stopPropagation()), Rk.abort()
-       }), {
-         capture: !0,
-         signal: Rk.signal
-       }), setTimeout((() => {
-         Rk.abort()
-       }), SR)
-     }
- 
-     function aR(kk, Rk, jk, rk, Yk, Qk, wk) {
-       let Tk, ck = LR,
-         yk = 0,
-         Uk = 0,
-         Ak = null,
- ... (397 more removed lines; see GitHub link above)
+       return EE.typesVfsPath.slice(EE.typesVfsPath.lastIndexOf("/") + 1)
```

#### 7. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1175-L1438` → after: `L32-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L32-L35) · [Before (L1175-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L1175-L1438)

```diff
-       let {
-         snapshot: Rk,
-         context: jk,
-         openOnKey: Qk = null,
-         tabsInMenuBar: Lk
-       } = kk;
-       const {
-         t: Dk
-       } = (0, yk.D)(), [bk, Bk] = (0, rk.useState)(null), Ik = (0, rk.useRef)(null), dk = (0, rk.useRef)(null), lk = (0, rk.useRef)(null), Sk = (0, rk.useRef)(null), qk = (0, rk.useRef)(null), nk = (0, rk.useRef)(null), Kk = (0, Jk.t)(Rk.shown.sets), ak = (0, rk.useMemo)((() => ( … [truncated]
-         const [jk, Yk] = (0, rk.useState)(null), Qk = Rk && !1 !== jk, {
-           cabinet: wk,
-           column: Tk,
-           showcase: ck,
-           shelves: yk
-         } = kk;
-         (0, rk.useLayoutEffect)((() => {
- ... (248 more removed lines; see GitHub link above)
+       return JSON.stringify({
+         name: EE.specifier,
+         types: cE(EE)
+       }, null, "\t") + "\n"
```

#### 8. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1729-L1749` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L38-L42) · [Before (L1729-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L1729-L1749)

```diff
-       const Rk = await Qk.userContextManager.getCurrentUserContext(),
-         jk = [];
-       try {
-         for (let Qk = 0; Qk < kk.length; Qk += rk) {
-           const Tk = {
-               achKeys: kk.slice(Qk, Qk + rk)
-             },
-             ck = await Yk.d.makeSocialApiRequest("/social/claim-achievements", Rk, Tk, {
-               retries: 0
-             });
-           if (jk.push(...ck.achClaimed), ck.achPass) {
-             const {
-               achPassSeasonId: kk,
-               achPassXp: jk,
-               achPassGainedXp: rk
-             } = ck.achPass;
- ... (5 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const XE = [];
+       for await (const [uE, OE] of EE.entries()) {
+         const EE = mE ? `${mE}/${uE}` : uE;
+         "directory" !== OE.kind ? XE.push(EE) : XE.push(...await ME(OE, EE))
```

#### 9. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1753-L1793` → after: `L46-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L46-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L46-L59) · [Before (L1753-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L1753-L1793)

```diff
-   },
-   44700: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Ak,
-       i: () => Uk
-     });
-     var rk = jk(76),
-       Yk = jk(2015),
-       Qk = jk(1463),
-       wk = jk(41837);
-     let Tk = 0;
-     const ck = new Set;
- 
-     function yk(kk) {
-       Tk = kk;
-       for (const Rk of ck) Rk()
- ... (25 more removed lines; see GitHub link above)
+     async function eE(EE, mE, XE) {
+       const uE = IE(mE),
+         OE = await (0, DE.h)(EE, uE);
+       if (!OE) return;
+       const pE = new Set([cE(mE), "package.json"]);
+       if (XE)
+         for (const DE of Object.keys(mE.files)) pE.add(DE);
+       const lE = await ME(OE),
+         UE = new Set;
+       for (const IE of lE) {
+         if (pE.has(IE)) continue;
+         await (0, DE.B)(EE, `${uE}/${IE}`);
+         const mE = IE.split("/");
+         for (let EE = 1; EE < mE.length; EE++) UE.add(mE.slice(0, EE).join("/"))
```

#### 10. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1795-L1808` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L61-L66) · [Before (L1795-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L1795-L1808)

```diff
-     }
-   },
-   44705: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => wk,
-       g: () => Qk
-     });
-     var rk = jk(4484);
- 
-     function Yk(kk, Rk) {
-       let jk = 0;
-       for (const Qk in kk.unlocks) {
-         var Yk;
-         (null === (Yk = (0, rk.i)(Qk)) || void 0 === Yk ? void 0 : Yk.scope) === Rk && jk++
+       const qE = [...UE].sort(((EE, mE) => mE.split("/").length - EE.split("/").length));
+       for (const IE of qE) try {
+         await (0, DE.B)(EE, `${uE}/${IE}`)
+       } catch (CE) {
+         if (CE instanceof DOMException && "InvalidModificationError" === CE.name) continue;
+         throw CE
```

#### 11. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1914` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L72) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L1914)

```diff
-         achKey: Rk
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
```

#### 12. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1916` → after: `L74-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L74-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L74-L94) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L1916)

```diff
-       return Yk.d.makeSocialApiRequest("/social/get-achievement-friends", kk, jk).then((kk => kk.achFriends))
+       for (const uE of Object.values(lE.h)) mE[uE.specifier] = [`.${uE.typesVfsPath}`];
+       const XE = [];
+       for (const uE of EE)
+         for (const EE of Object.keys(uE.files)) XE.push(CE((0, UE.t)(uE.name, EE)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+           noLib: !0,
+           skipLibCheck: !0,
+           baseUrl: ".",
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1918-L2145` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/360.js#L96-L107) · [Before (L1918-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/360.js#L1918-L2145)

```diff
-   },
-   44720: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Uk,
-       e: () => Ak,
-       f: () => Ck
-     });
-     var rk = jk(76),
-       Yk = jk(38636),
-       Qk = jk(44318),
-       wk = jk(44725),
-       Tk = jk(44700),
-       ck = jk(44390),
-       yk = jk(44730);
-     const Uk = {
-         saveShowcase: Tk.e,
- ... (212 more removed lines; see GitHub link above)
+     async function PE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const XE = new Set(mE.map((EE => EE.name))),
+         cE = Object.values(lE.h).flatMap((mE => {
+           const uE = CE(mE.typesVfsPath),
+             OE = `${IE(mE)}/package.json`;
+           return [...XE.has(mE.name) ? Object.entries(mE.files).map((XE => {
+             let [uE, OE] = XE;
+             return (0, DE.G)(EE, CE((0, UE.t)(mE.name, uE)), OE)
+           })) : [], (0, DE.G)(EE, uE, mE.types), (0, DE.G)(EE, OE, LE(mE))]
+         }));
+       await Promise.all([(0, DE.G)(EE, "node_modules/@bloxd/index.d.ts", uE.default), (0, DE.G)(EE, "node_modules/@bloxd/globals.d.ts", pE.c), (0, DE.G)(EE, "node_modules/@bloxd/lib.d.ts", OE.c), (0, DE.G)(EE, "node_modules/@bloxd/package.json", qE), (0, DE.G)(EE, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/361.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/361.js#L4-L6)

```diff
-   44737: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       BloxdInformation: () => Ek
+   54424: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => qE
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L16` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/361.js#L8-L156) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/361.js#L8-L16)

```diff
-     var rk = jk(1528),
-       Yk = jk(76),
-       Qk = jk(117),
-       wk = jk(1970),
-       Tk = jk(835),
-       ck = jk(1867),
-       yk = jk(1413);
-     const Uk = (0, Yk.lazy)((() => Promise.all([jk.e(189), jk.e(728)]).then((() => jk(10028))))),
-       Ak = (0, Yk.lazy)((() => jk.e(192).then((() => jk(10049)))));
+     var uE = XE(43025),
+       OE = XE(43048),
+       pE = XE(43020),
+       lE = XE(43034),
+       UE = XE(43110);
+     class DE {
+       constructor(EE, mE, XE, uE) {
+         this.name = EE, this.worldAxisForNormal = mE, this.worldAxisForFileX = XE, this.worldAxisForFileY = uE
+       }
+     }
+     class qE {
+       static _NearestPow2Floor(EE) {
+         return EE <= 1 ? 1 : 1 << Math.floor(Math.log2(EE))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(EE) {
+         if (!EE.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L18-L80` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/361.js#L158-L159) · [Before (L18-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/361.js#L18-L80)

```diff
-     function Ck() {
-       return (0, yk.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, yk.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, yk.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, yk.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, yk.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, yk.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
- ... (47 more removed lines; see GitHub link above)
+     function qE(EE) {
+       return EE.charCodeAt(0) + (EE.charCodeAt(1) << 8) + (EE.charCodeAt(2) << 16) + (EE.charCodeAt(3) << 24)
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L82-L151` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/361.js#L161-L427) · [Before (L82-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/361.js#L82-L151)

```diff
- 
-     function Ek() {
-       const {
-         t: kk
-       } = (0, rk.D)(), [Rk, jk] = (0, Yk.useState)("partnersAndCredits"), Ek = {
-         partnersAndCredits: {
-           title: Qk.featureFlags.usePartnerLinks ? kk("homePage:partnersAndCredits") : kk("homePage:credits"),
-           content: (0, yk.jsxs)(yk.Fragment, {
-             children: [(0, yk.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: Qk.featureFlags.usePartnerLinks ? kk("homePage:partnersAndCredits") : kk("homePage:credits")
-             }), Qk.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: kk("homePage:bloxdIngameRules"),
- ... (54 more removed lines; see GitHub link above)
+     const CE = qE("DXT1"),
+       IE = qE("DXT3"),
+       cE = qE("DXT5"),
+       LE = qE("DX10");
+     class ME {
+       static GetDDSInfo(EE) {
+         const mE = new Int32Array(EE.buffer, EE.byteOffset, 31),
+           XE = new Int32Array(EE.buffer, EE.byteOffset, 35);
+         let uE = 1;
+         mE[2] & UE && (uE = Math.max(1, mE[7]));
+         const OE = mE[21],
+           pE = OE === LE ? XE[32] : 0;
+         let lE = 0;
+         switch (OE) {
+           case 113:
+             lE = 2;
+ ... (251 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/362.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/362.js#L2)

```diff
- export const ids = [362];
+ export const ids = [361, 362];
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/362.js#L4)

```diff
-   44746: (kk, Rk, jk) => {
+   54439: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/362.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/362.js#L6-L7)

```diff
-       blankPhotoCode: () => ck,
-       reportBlankPhoto: () => yk
+       _DDSTextureLoader: () => pE
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L9-L13` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/362.js#L8-L195) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/362.js#L9-L13)

```diff
-     var rk = jk(2421),
-       Yk = jk(1663),
-       Qk = jk(117),
-       wk = jk(989),
-       Tk = jk(6886);
+     var uE = XE(43020),
+       OE = XE(54415);
+     class pE {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(EE, mE, XE, pE) {
+         const lE = mE.LJ();
+         let UE, DE = !1,
+           qE = 1e3;
+         if (Array.isArray(EE))
+           for (let uE = 0; uE < EE.length; uE++) {
+             const XE = EE[uE];
+             UE = OE.DDSTools.GetDDSInfo(XE), mE.width = UE.width, mE.height = UE.height, DE = (UE.isRGB || UE.isLuminance || UE.mipmapCount > 1) && mE.generateMipMaps, lE._unpackFlipY(UE.isCompressed), OE.DDSTools.UploadDDSLevels(lE, mE, XE, UE, DE, 6, -1, uE), UE.isFourCC || 1 ! … [truncated]
+           } else {
+             const pE = EE;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L15-L16` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/362.js#L197-L198) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/362.js#L15-L16)

```diff
-     function ck(kk, Rk, jk, rk, Yk) {
-       return `${kk}-${Rk}-${null===jk?"noloss":jk>=rk?"loss_photo":`loss_${(0,Tk.i)(rk-jk)}`}-${Yk}`
+     function qE(EE) {
+       return EE.charCodeAt(0) + (EE.charCodeAt(1) << 8) + (EE.charCodeAt(2) << 16) + (EE.charCodeAt(3) << 24)
```

#### 6. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18-L24` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/362.js#L200-L466) · [Before (L18-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/362.js#L18-L24)

```diff
- 
-     function yk(kk, Rk, jk, Tk) {
-       var yk, Uk;
-       const Ak = (0, Qk.getOperatingSystem)(),
-         Ck = "ios" === Ak ? `ios_${(0,wk.c)()}` : Ak,
-         Ek = ck(null !== (yk = null === (Uk = (0, Yk.jb)().gameRender()) || void 0 === Uk ? void 0 : Uk.renderer) && void 0 !== yk ? yk : "unknown", Ck, Tk, jk, Rk);
-       (0, rk.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${kk} times on ${(0,Qk.getBrowserName)()}, then ${Rk}`), Ek)
+     const CE = qE("DXT1"),
+       IE = qE("DXT3"),
+       cE = qE("DXT5"),
+       LE = qE("DX10");
+     class ME {
+       static GetDDSInfo(EE) {
+         const mE = new Int32Array(EE.buffer, EE.byteOffset, 31),
+           XE = new Int32Array(EE.buffer, EE.byteOffset, 35);
+         let uE = 1;
+         mE[2] & UE && (uE = Math.max(1, mE[7]));
+         const OE = mE[21],
+           pE = OE === LE ? XE[32] : 0;
+         let lE = 0;
+         switch (OE) {
+           case 113:
+             lE = 2;
+ ... (251 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4-L7)

```diff
-   45286: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Ck,
-       f: () => Tk
+   54454: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       _ENVTextureLoader: () => tE
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9-L3223` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L8-L74) · [Before (L9-L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L9-L3223)

```diff
-     var rk = jk(9701),
-       Yk = jk(9674),
-       Qk = jk(472),
-       wk = jk(6242);
-     const Tk = {
-       "Maple Door": {
-         positions: [{
-           block: "Maple Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Maple Door Top",
-           x: 0,
-           y: 1,
-           z: 0
- ... (3199 more removed lines; see GitHub link above)
+     var uE = XE(42989),
+       OE = XE(43025),
+       pE = XE(43048),
+       lE = XE(43020),
+       UE = XE(42868),
+       DE = XE(43068),
+       qE = (XE(43160), XE(43073)),
+       CE = XE(43187),
+       IE = XE(42877),
+       cE = XE(42896),
+       LE = XE(43078),
+       ME = XE(43094),
+       eE = XE(43063),
+       AE = XE(42947),
+       PE = XE(54463);
+     let oE = (() => {
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3226-L3259` → after: `L607-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L607-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L607-L759) · [Before (L3226-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3226-L3259)

```diff
-       }(),
-       ... function() {
-         const kk = {
-             1: kk => ({
-               x: 0,
-               z: kk
-             }),
-             2: kk => ({
-               x: kk,
-               z: 0
-             }),
-             3: kk => ({
-               x: 0,
-               z: -kk
-             }),
-             4: kk => ({
- ... (18 more removed lines; see GitHub link above)
+       }
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(EE, mE) {
+         let XE;
+         XE = Array.isArray(EE) ? EE : [EE];
+         for (let uE = 0; uE < XE.length; ++uE)
+           for (let EE = 0; EE < this.options.numPasses; ++EE) {
+             let OE = XE[uE];
+ ... (137 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3261` → after: `L761-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L761-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L761-L780) · [Before (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3261)

```diff
-             }))
+             } else if (!mE.isReady(!0)) {
+               XE = !1;
+               continue
+             }
+             let uE = mE._edgesRenderer,
+               OE = mE.hasThinInstances;
+             if (mE.iXE) {
+               const EE = mE.sXE;
+               EE.edgesShareWithInstances && EE._edgesRenderer?.isEnabled && (uE = EE._edgesRenderer, OE = !0)
+             } else mE.RXE && mE.edgesShareWithInstances && (OE = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && uE?.isEnabled && (uE.isReady(OE) || (XE = !1))
+           }
+           if (this.renderParticles && EE.particlesEnabled) {
+             const mE = this.particleSystemList || EE.eW;
+             for (const EE of mE) EE.isReady() || (XE = !1)
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3264-L3289` → after: `L784-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L784-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L784-L806) · [Before (L3264-L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3264-L3289)

```diff
-         return Rk
-       }(),
-       ... function() {
-         const kk = {};
-         for (let Rk = 1; Rk <= rk.p; Rk++) {
-           const jk = (0, rk.Yb)(Rk),
-             Yk = rk.r[Rk - 1],
-             Qk = [{
-               block: jk,
-               x: 0,
-               y: 0,
-               z: 0
-             }];
-           for (const kk of rk.i)
-             for (let Rk = 1; Rk <= Yk; Rk++) {
-               if ("southwest" === kk && 1 === Rk) continue;
- ... (10 more removed lines; see GitHub link above)
+         return this._engine.currentRenderPassId = mE, XE
+       }
+       _prepareRenderingManager() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const XE = this._scene;
+         let uE, OE, pE = null;
+         const lE = this.renderList ? this.renderList : XE.frameGraph ? XE.meshes : XE.getActiveMeshes().data,
+           UE = this.renderList || XE.frameGraph ? lE.length : XE.getActiveMeshes().length;
+         if (this.getCustomRenderList && (pE = this.getCustomRenderList(EE, lE, UE)), pE) uE = pE.length, OE = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !mE && !this._engine.isWebGPU) return lE;
+           this._defaultRenderListPrepared = !0, pE = lE, uE = UE, OE = !this.renderList || this.forceLayerMaskCheck
+         }
+         const DE = XE.activeCamera,
+           qE = this.cameraForLOD ?? DE,
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3295-L3411` → after: `L811-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L811-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L811-L838) · [Before (L3295-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3295-L3411)

```diff
-         return kk
-       }(),
-       "Solar Panel": {
-         positions: [{
-           block: "Solar Panel",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel SE",
-           x: 1,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel NW",
-           x: 0,
- ... (101 more removed lines; see GitHub link above)
+         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), CE && CE.reset(), this.renderMeshes) {
+           const EE = XE.getRenderId(),
+             mE = XE.getFrameId();
+           for (let lE = 0; lE < uE; lE++) {
+             const uE = pE[lE];
+             if (uE && !uE.isBlocked) {
+               if (this.customIsReadyFunction) {
+                 if (!this.customIsReadyFunction(uE, this.refreshRate, !1)) {
+                   this.resetRefreshCounter();
+                   continue
+                 }
+               } else if (!uE.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
+               }
+               let pE, lE;
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3435-L3593` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L862-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L862-L885) · [Before (L3435-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3435-L3593)

```diff
-     };
- 
-     function ck(kk) {
-       return {
-         [`${kk} Banner`]: {
-           positions: [{
-             block: `${kk} Banner`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${kk} Banner Flag|meta|rot1|bot`,
-             x: 0,
-             y: 1,
-             z: 0
-           }]
- ... (143 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(EE, mE, XE, uE)
+       }
+       setRenderingAutoClearDepthStencil(EE, mE) {
+         let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           uE = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(EE, mE, XE, uE), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const EE = new iE(this.name, this._scene, this.options);
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3597-L3691` → after: `L898-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L898-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L898-L1070) · [Before (L3597-L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3597-L3691)

```diff
- 
-     function yk(kk) {
-       const Rk = (0, Qk.ac)(kk);
-       return {
-         [Rk]: {
-           positions: [{
-             block: Rk,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${Rk} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
- ... (79 more removed lines; see GitHub link above)
+     iE.REFRESHRATE_RENDER_ONCE = 0, iE.REFRESHRATE_RENDER_ONEVERYFRAME = 1, iE.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var sE = XE(42929);
+     class RE extends bE.e {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(EE) {
+         this._objectRenderer.renderListPredicate = EE
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(EE) {
+         this._objectRenderer.renderList = EE
+       }
+       get particleSystemList() {
+ ... (157 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3694-L3770` → after: `L1109-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1109-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1109-L1138) · [Before (L3694-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3694-L3770)

```diff
-     }
- 
-     function Uk(kk) {
-       const Rk = `_${kk} Back`,
-         jk = `_${kk} Dish`;
-       return {
-         [kk]: {
-           positions: [{
-             block: kk,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: Rk,
-             x: 0,
-             y: 0,
- ... (61 more removed lines; see GitHub link above)
+       createDepthStencilTexture() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           pE = arguments.length > 5 ? arguments[5] : void 0;
+         this._renderTarget?.createDepthStencilTexture(EE, mE, XE, uE, OE, pE)
+       }
+       _processSizeParameter(EE) {
+         if (EE.ratio) {
+           this._sizeRatio = EE.ratio;
+           const mE = this._getEngine();
+           this._size = {
+             width: this._bestReflectionRenderTargetDimension(mE.getRenderWidth(), this._sizeRatio),
+             height: this._bestReflectionRenderTargetDimension(mE.getRenderHeight(), this._sizeRatio)
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3773-L3794` → after: `L1142-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1142-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1142-L1147) · [Before (L3773-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3773-L3794)

```diff
-     }
- 
-     function Ak(kk) {
-       const Rk = `Small ${kk} Pod`;
-       return {
-         [Rk]: {
-           positions: [{
-             block: Rk,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_Small ${kk} Pod Mid`,
-             x: 0,
-             y: 1,
-             z: 0
- ... (6 more removed lines; see GitHub link above)
+       clearPostProcesses() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._postProcesses) {
+           if (EE)
+             for (const EE of this._postProcesses) EE.dispose();
+           this._postProcesses = []
```

#### 11. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3798-L3811` → after: `L1299-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1299-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1299-L1307) · [Before (L3798-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3798-L3811)

```diff
-     for (const Ek in Tk) {
-       for (const kk of Tk[Ek].positions)
-         if (kk.id = Yk.h[kk.block].id, Ek === kk.block && (0 !== kk.x || 0 !== kk.y || 0 !== kk.z)) throw new Error(`Multiblock "${Ek}" has main block "${kk.block}" at non-origin position (${kk.x}, ${kk.y}, ${kk.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       Tk[Yk.h[Ek].id] = Tk[Ek]
-     }
-     const Ck = {};
-     for (const Ek in Tk)
-       for (const {
-           block: kk,
-           x: Rk,
-           y: jk,
-           z: rk
-         }
-         of Tk[Ek].positions) {
+     RE.REFRESHRATE_RENDER_ONCE = iE.REFRESHRATE_RENDER_ONCE, RE.REFRESHRATE_RENDER_ONEVERYFRAME = iE.REFRESHRATE_RENDER_ONEVERYFRAME, RE.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = iE.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
+     Object.getOwnPropertyDescriptor(RE.prototype, "noPrePassRenderer") || Object.defineProperty(RE.prototype, "noPrePassRenderer", (0, sE.f)("RenderTargetTexture", "noPrePassRenderer"));
+     var BE = XE(42884);
+     class fE extends PE.d {
+       _gatherImports(EE, mE) {
+         EE ? (this._webGPUReady = !0, mE.push(Promise.all([XE.e(394).then((() => XE(65431)))]))) : mE.push(Promise.all([XE.e(395).then((() => XE(65435)))])), super._gatherImports(EE, mE)
+       }
+       constructor(EE) {
+         let mE = arguments.length > 2 ? arguments[2] : void 0;
```

#### 12. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3813-L3816` → after: `L1309-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1309-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1309-L1314) · [Before (L3813-L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3813-L3816)

```diff
-           mainMultiblock: Ek,
-           compX: Rk,
-           compY: jk,
-           compZ: rk
+           name: EE,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || BE.b.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: fE.FragmentUrl,
+           ...mE
```

#### 13. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3818` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1316) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3818)

```diff
-         Ck[kk] = Qk, Ck[Yk.h[kk].id] = Qk
+         XE.engine || (XE.engine = BE.b.LastCreatedEngine), super(XE)
```

#### 14. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3841` → after: `L1319-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1319-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1319-L1323) · [Before (L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3841)

```diff
-     class ck {
+     fE.FragmentUrl = "pass";
+     class KE extends PE.d {
+       _gatherImports(EE, mE) {
+         EE ? (this._webGPUReady = !0, mE.push(Promise.all([XE.e(396).then((() => XE(65439)))]))) : mE.push(Promise.all([XE.e(397).then((() => XE(65442)))])), super._gatherImports(EE, mE)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3843-L3864` → after: `L1325-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1325-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1325-L1357) · [Before (L3843-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3843-L3864)

```diff
-         this.model = kk, this.reshapeOffsets = [...wk, [0, -1, 0]]
-       }
-       handles(kk) {
-         const Rk = rk.h[kk];
-         return (null === Rk || void 0 === Rk ? void 0 : Rk.model) === this.model && void 0 !== Rk.attachedTop
-       }
-       affects(kk) {
-         return this.handles(kk) || Tk(kk) || (0, Qk.v)(rk.h[kk])
-       }
-       shape(kk, Rk, jk, wk, ck) {
-         let yk = this.handles(kk(Rk, jk + 1, wk)) ? Yk.g : 0;
-         return Yk.m.forEach(((ck, Uk) => {
-           let {
-             dx: Ak,
-             dz: Ck
-           } = ck;
- ... (6 more removed lines; see GitHub link above)
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: EE,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || BE.b.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: KE.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+       get face() {
+         return this._face
+       }
+       set face(EE) {
+         if (!(EE < 0 || EE > 5)) switch (this._face = EE, this._face) {
+           case 0:
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3867-L3869` → after: `L1360-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1360-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1360-L1361) · [Before (L3867-L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3867-L3869)

```diff
-   },
-   45379: (kk, Rk, jk) => {
-     function rk(kk, Rk) {
+     KE.FragmentUrl = "passCube";
+     (() => {
```

#### 17. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3871-L3881` → after: `L1363-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1363-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1363-L1367) · [Before (L3871-L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3871-L3881)

```diff
-       Rk || (Rk = {});
-       const rk = null !== (jk = Rk.customAttributes) && void 0 !== jk ? jk : {};
-       var Yk, Qk, wk;
-       "Gun" === (null === kk || void 0 === kk ? void 0 : kk.type) && (rk.shotsLeft = null !== (Yk = null !== (Qk = rk.shotsLeft) && void 0 !== Qk ? Qk : null === (wk = rk.gunStats) || void 0 === wk ? void 0 : wk.clipSize) && void 0 !== Yk ? Yk : kk.clipSize);
-       if (rk.enchantmentTier && (rk.enchantmentTier = rk.enchantmentTier.toString()), rk.enchantments)
-         for (const Ak in rk.enchantments) {
-           const kk = rk.enchantments[Ak];
-           if ("number" !== typeof kk) {
-             const Rk = parseInt(kk);
-             isNaN(Rk) || Rk < 0 ? rk.enchantments[Ak] = void 0 : rk.enchantments[Ak] = Rk > 1e9 ? 1e9 : Rk
-           }
+       let mE, XE = oE,
+         uE = [];
+       EE = class extends XE {
+         get face() {
+           return this._effectWrapper.face
```

#### 18. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3883-L3895` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1369-L1370) · [Before (L3883-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3883-L3895)

```diff
-       if (rk.enchantmentData)
-         for (const Ak in rk.enchantmentData) {
-           const kk = rk.enchantmentData[Ak];
-           if (!kk) continue;
-           if ("object" !== typeof kk) {
-             rk.enchantmentData[Ak] = void 0;
-             continue
-           }
-           const Rk = kk.icon,
-             jk = kk.description;
-           var Tk, ck, yk, Uk;
-           if ("string" !== typeof Rk) rk.enchantmentData[Ak].icon = null !== (Tk = null === Rk || void 0 === Rk || null === (ck = Rk.toString) || void 0 === ck ? void 0 : ck.call(Rk)) && void 0 !== Tk ? Tk : void 0;
-           if ("string" !== typeof jk) rk.enchantmentData[Ak].description = null !== (yk = null === jk || void 0 === jk || null === (Uk = jk.toString) || void 0 === Uk ? void 0 : Uk.call(jk)) && void 0 !== yk ? yk : void 0
+         set face(EE) {
+           this._effectWrapper.face = EE
```

#### 19. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3897-L3913` → after: `L1372-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1372-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1372-L1420) · [Before (L3897-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3897-L3913)

```diff
-       return Rk.customAttributes = rk, Rk
-     }
-     jk.d(Rk, {
-       d: () => rk
-     })
-   },
-   45395: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Sk,
-       d: () => ck,
-       h: () => qk
-     });
-     var rk = jk(9674),
-       Yk = jk(9708),
-       Qk = jk(45397);
-     const wk = (0, rk.j)("Noticeboard"),
- ... (1 more removed lines; see GitHub link above)
+         getClassName() {
+           return "PassCubePostProcess"
+         }
+         constructor(EE, mE) {
+           let XE = arguments.length > 4 ? arguments[4] : void 0;
+           const OE = {
+             size: "number" === typeof mE ? mE : void 0,
+             camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+             engine: XE,
+             reusable: arguments.length > 5 ? arguments[5] : void 0,
+             textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+             blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+             ...mE
+           };
+           super(EE, fE.FragmentUrl, {
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3916` → after: `L1423-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1423-L1430) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3916)

```diff
-       return wk <= kk && kk <= Tk
+       const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
+       let XE = 0;
+       for (let lE = 0; lE < NE.length; lE++)
+         if (mE.getUint8(XE++) !== NE[lE]) return yE.d.Error("Not a babylon environment map"), null;
+       let uE, OE = "";
+       for (; uE = mE.getUint8(XE++);) OE += String.fromCharCode(uE);
+       let pE = JSON.parse(OE);
+       return pE = wE(pE), pE.binaryDataPosition = XE, pE.specular && (pE.specular.lodGenerationScale = pE.specular.lodGenerationScale || .8), pE
```

#### 21. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3925-L3926` → after: `L1434-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1434-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1434-L1439) · [Before (L3925-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3925-L3926)

```diff
-       var Rk, jk;
-       return "string" === typeof(null === kk || void 0 === kk || null === (Rk = kk.persisted) || void 0 === Rk || null === (jk = Rk.shared) || void 0 === jk ? void 0 : jk.text)
+       if (EE.version > 2) throw new Error(`Unsupported babylon environment map version "${EE.version}". Latest supported version is "2".`);
+       return 2 === EE.version ? EE : EE = {
+         ...EE,
+         version: 2,
+         imageType: xE
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3930-L3932` → after: `L1443-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1443-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1443-L1454) · [Before (L3930-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3930-L3932)

```diff
-       let [jk, , rk] = Rk;
-       const [Qk, , wk] = Yk.y[kk][Ek];
-       return jk * Qk + rk * wk
+       const XE = (mE = wE(mE)).specular;
+       let uE = Math.log2(mE.width);
+       if (uE = Math.round(uE) + 1, XE.mipmaps.length !== 6 * uE) throw new Error(`Unsupported specular mipmaps number "${XE.mipmaps.length}"`);
+       const OE = new Array(uE);
+       for (let pE = 0; pE < uE; pE++) {
+         OE[pE] = new Array(6);
+         for (let uE = 0; uE < 6; uE++) {
+           const lE = XE.mipmaps[6 * pE + uE];
+           OE[pE][uE] = new Uint8Array(EE.buffer, EE.byteOffset + mE.binaryDataPosition + lE.position, lE.length)
+         }
+       }
+       return OE
```

#### 23. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3935-L3936` → after: `L1457-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1457-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1457-L1468) · [Before (L3935-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3935-L3936)

```diff
-     function Bk(kk, Rk, jk) {
-       return jk[1] - Rk[1] || bk(kk, Rk) - bk(kk, jk)
+     function vE(EE, mE) {
+       mE = wE(mE);
+       const XE = new Array(6),
+         uE = mE.irradiance?.irradianceTexture;
+       if (uE) {
+         if (6 !== uE.faces.length) throw new Error(`Incorrect irradiance texture faces number "${uE.faces.length}"`);
+         for (let OE = 0; OE < 6; OE++) {
+           const pE = uE.faces[OE];
+           XE[OE] = new Uint8Array(EE.buffer, EE.byteOffset + mE.binaryDataPosition + pE.position, pE.length)
+         }
+       }
+       return XE
```

#### 24. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3939-L3944` → after: `L1471-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1471-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1471-L1484) · [Before (L3939-L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3939-L3944)

```diff
-     function Ik(kk, Rk, jk, Qk, Tk) {
-       var ck;
-       let Uk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk(Rk[0], Rk[1], Rk[2]);
-       if (!(yk[Uk - wk] & 1 << jk)) return null;
-       const [Ak, Ck, Ek] = Yk.y[Tk][jk], Gk = [Rk[0] + Ak, Rk[1] + Ck, Rk[2] + Ek], Lk = kk(Gk[0], Gk[1], Gk[2]), Dk = null === (ck = rk.h[Lk]) || void 0 === ck ? void 0 : ck.meta;
-       return (null === Dk || void 0 === Dk ? void 0 : Dk.rootId) === Qk && Dk.rot === Tk && yk[Lk - wk] & 1 << (1 ^ jk) ? Gk : null
+     function nE(EE, mE, XE) {
+       const uE = (XE = wE(XE)).specular;
+       if (!uE) return Promise.resolve([]);
+       EE._lodGenerationScale = uE.lodGenerationScale;
+       const pE = [],
+         lE = GE(mE, XE);
+       pE.push(YE(EE, lE, XE.imageType));
+       const UE = XE.irradiance?.irradianceTexture;
+       if (UE) {
+         const uE = vE(mE, XE);
+         let lE = null;
+         XE.irradiance?.irradianceTexture?.dominantDirection && (lE = OE.s.FromArray(XE.irradiance.irradianceTexture.dominantDirection)), pE.push(kE(EE, uE, UE.size, XE.imageType, lE))
+       }
+       return Promise.all(pE)
```

#### 25. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3946-L3959` → after: `L1486-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1486-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1486-L1504) · [Before (L3946-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3946-L3959)

```diff
- 
-     function dk(kk, Rk, jk, Qk) {
-       const wk = kk(Rk, jk, Qk);
-       if (!ck(wk)) return null;
-       const {
-         rootId: Tk,
-         rot: yk
-       } = rk.h[wk].meta, Ak = (Rk, jk) => {
-         let rk = Rk,
-           Yk = 1;
-         for (let Qk = Ik(kk, rk, jk, Tk, yk); Qk && Yk < Uk; Qk = Ik(kk, rk, jk, Tk, yk)) rk = Qk, Yk++;
-         return {
-           end: rk,
-           cells: Yk
+     async function VE(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE) {
+       return await new Promise(((IE, cE) => {
+         if (XE) {
+           const XE = mE.createTexture(null, !0, !0, null, 1, null, (EE => {
+             cE(EE)
+           }), EE);
+           uE?.onEffectCreatedObservable.addOnce((UE => {
+             UE.executeWhenCompiled((() => {
+               uE.externalTextureSamplerBinding = !0, uE.onApply = uE => {
+                 uE._bindTexture("textureSampler", XE), uE.setFloat2("scale", 1, mE._features.needsInvertingBitmap && EE instanceof ImageBitmap ? -1 : 1)
+               }, mE.scenes.length && (mE.scenes[0].postProcessManager.directRender([uE], qE, !0, pE, lE), mE.restoreDefaultFramebuffer(), XE.dispose(), URL.revokeObjectURL(OE), IE())
+             }))
+           }))
+         } else {
+           if (mE._uploadImageToTexture(CE, EE, pE, lE), UE) {
+             const XE = DE[lE];
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3961-L3972` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1506) · [Before (L3961-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3961-L3972)

```diff
-       }, Dk = Ak(Ak([Rk, jk, Qk], Ck).end, Gk).end, bk = Ak(Dk, Ek).cells, [Bk, , dk] = Yk.y[yk][Ek];
-       let lk = 1;
-       kk: for (; lk < Uk; lk++)
-         for (let Rk = 0; Rk < bk; Rk++)
-           if (!Ik(kk, [Dk[0] + Bk * Rk, Dk[1] - lk + 1, Dk[2] + dk * Rk], Lk, Tk, yk)) break kk;
-       return {
-         anchor: Dk,
-         rootId: Tk,
-         rot: yk,
-         width: bk,
-         height: lk
-       }
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3974-L3989` → after: `L1508-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1508-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1508-L1511) · [Before (L3974-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3974-L3989)

```diff
- 
-     function lk(kk, Rk) {
-       for (const jk of function(kk) {
-           let {
-             anchor: Rk,
-             rot: jk,
-             width: rk,
-             height: Qk
-           } = kk;
-           const [wk, , Tk] = Yk.y[jk][Ek], ck = [];
-           for (let Yk = 0; Yk < Qk; Yk++)
-             for (let kk = 0; kk < rk; kk++) ck.push([Rk[0] + wk * kk, Rk[1] - Yk, Rk[2] + Tk * kk]);
-           return ck
-         }(kk))
-         if (Dk(Rk(jk[0], jk[1], jk[2]))) return jk;
-       return null
+     async function YE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xE;
+       const uE = EE.LJ();
+       EE.format = 5, EE.type = 0, EE.generateMipMaps = !0, EE._cachedAnisotropicFilteringLevel = null, uE.updateTextureSamplingMode(3, EE), await rE(EE, mE, !0, XE), EE.isReady = !0
```

#### 28. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3991-L4001` → after: `L1513-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1513-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1513-L1529) · [Before (L3991-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L3991-L4001)

```diff
- 
-     function Sk(kk, Rk, jk, Yk, Qk) {
-       const wk = kk(jk, Yk, Qk);
-       if (!ck(wk)) return null;
-       const {
-         rootId: Tk,
-         rot: yk
-       } = rk.h[wk].meta, Uk = [
-         [jk, Yk, Qk]
-       ], Ck = new Set([Uk[0].join()]);
-       let Ek = Uk[0],
+     async function kE(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xE,
+         OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const pE = EE.LJ(),
+         lE = new UE.c(pE, 5),
+         qE = new DE.e(pE, lE);
+       EE._irradianceTexture = qE, qE._dominantDirection = OE, lE.isCube = !0, lE.format = 5, lE.type = 0, lE.generateMipMaps = !0, lE._cachedAnisotropicFilteringLevel = null, lE.generateMipMaps = !0, lE.width = XE, lE.height = XE, pE.updateTextureSamplingMode(3, lE), await rE(lE, … [truncated]
+     }
+     async function rE(EE, mE, OE) {
+       let lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xE;
+       if (!(0, uE.h)(EE.width)) throw new Error("Texture size must be a power of two");
+       const qE = (0, pE.d)(EE.width) + 1,
+         CE = EE.LJ();
+       let IE = !1,
+         cE = !1,
+         LE = null,
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4003-L4007` → after: `L1531-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1531-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1531-L1592) · [Before (L4003-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4003-L4007)

```diff
-       for (let rk = 0; rk < Uk.length; rk++) {
-         const jk = Uk[rk];
-         if (Bk(yk, jk, Ek) < 0 && (Ek = jk), Dk(Rk(jk[0], jk[1], jk[2]))) {
-           const Rk = dk(kk, jk[0], jk[1], jk[2]);
-           (!Gk || Bk(yk, Rk.anchor, Gk.anchor) < 0) && (Gk = Rk)
+       const AE = CE.getCaps();
+       AE.textureLOD ? CE._features.supportRenderAndCopyToLodForFloatTextures ? AE.textureHalfFloatRender && AE.textureHalfFloatLinearFiltering ? (IE = !0, EE.type = 2) : AE.textureFloatRender && AE.textureFloatLinearFiltering && (IE = !0, EE.type = 1) : IE = !1 : (IE = !1, cE = O … [truncated]
+       let PE = 0;
+       if (IE) CE.isWebGPU ? (PE = 1, await XE.e(379).then((() => XE(65351)))) : await XE.e(373).then((() => XE(65358))), LE = new oE("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, CE, !1, void 0, EE.type, void 0, null, !1, void 0, PE), EE._isRGBD = !1, EE.invertY = !1, ME =  … [truncated]
+         generateDepthBuffer: !1,
+         generateMipMaps: !0,
+         generateStencilBuffer: !1,
+         samplingMode: 3,
+         type: EE.type,
+         format: 5
+       });
+       else if (EE._isRGBD = !0, EE.invertY = !0, cE) {
+         const mE = 3;
+         eE = {};
+         const XE = EE._lodGenerationScale,
+           uE = EE._lodGenerationOffset;
+ ... (46 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4009-L4011` → after: `L1594-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1594-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1594-L1606) · [Before (L4009-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4009-L4011)

```diff
-         for (let Rk = 0; Rk < 4 && Uk.length < Ak; Rk++) {
-           const rk = Ik(kk, jk, Rk, Tk, yk);
-           rk && !Ck.has(rk.join()) && (Ck.add(rk.join()), Uk.push(rk))
+       if (await Promise.all(JE), mE.length < qE) {
+         let XE;
+         const uE = Math.pow(2, qE - 1 - mE.length),
+           OE = uE * uE * 4;
+         switch (EE.type) {
+           case 0:
+             XE = new Uint8Array(OE);
+             break;
+           case 2:
+             XE = new Uint16Array(OE);
+             break;
+           case 1:
+             XE = new Float32Array(OE)
```

#### 31. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4014-L4018` → after: `L1611-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1611-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1611-L1613) · [Before (L4014-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4014-L4018)

```diff
-       return Gk ??= dk(kk, Ek[0], Ek[1], Ek[2]), {
-         cells: Uk,
-         topLeft: Ek,
-         rect: Gk,
-         textCell: lk(Gk, Rk)
+       if (ME) {
+         const mE = EE._irradianceTexture;
+         EE._irradianceTexture = null, CE._releaseTexture(EE), ME._swapAndDie(EE), EE._irradianceTexture = mE
```

#### 32. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4022-L4034` → after: `L1618-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1618-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1618-L1661) · [Before (L4022-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4022-L4034)

```diff
-     function qk(kk, Rk, jk, wk, Tk) {
-       if (null !== jk && ck(jk)) {
-         const {
-           rootName: kk,
-           rot: Rk
-         } = rk.h[jk].meta;
-         if (Yk.y[Rk].some((kk => {
-             let [Rk, jk, rk] = kk;
-             return Rk === wk[0] && jk === wk[1] && rk === wk[2]
-           }))) return {
-           root: kk,
-           rot: Rk
-         }
+     function ZE(EE, mE) {
+       const XE = (mE = wE(mE)).irradiance;
+       if (!XE) return;
+       const uE = new lE.h;
+       OE.s.FromArrayToRef(XE.x, 0, uE.x), OE.s.FromArrayToRef(XE.y, 0, uE.y), OE.s.FromArrayToRef(XE.z, 0, uE.z), OE.s.FromArrayToRef(XE.xx, 0, uE.xx), OE.s.FromArrayToRef(XE.yy, 0, uE.yy), OE.s.FromArrayToRef(XE.zz, 0, uE.zz), OE.s.FromArrayToRef(XE.yz, 0, uE.yz), OE.s.FromArray … [truncated]
+     }
+     var dE = XE(54424);
+     let aE = !1;
+     class tE {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(EE, mE, XE, uE, OE) {
+         if (Array.isArray(EE)) return;
+         const pE = FE(EE);
+         if (pE) {
+ ... (28 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4036-L4039` → after: `L1663-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1663-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1663-L1664) · [Before (L4036-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4036-L4039)

```diff
-       const [yk, Uk] = Yk.p[Tk], Ak = kk(Rk[0] - yk, Rk[1], Rk[2] - Uk);
-       return {
-         root: (0, Qk.d)(Ak) ? Yk.E : Yk.B,
-         rot: Tk
+       loadData() {
+         throw ".env not supported in 2d."
```

#### 34. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4043-L4087` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1668) · [Before (L4043-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4043-L4087)

```diff
-   45390: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => rk
-     });
-     const rk = {
-       sU: 1,
-       fluidDrag: -1,
-       fluidDragHorizontal: -1,
-       fluidDragVertical: -1,
-       gravityMultiplier: 2,
-       width: .5,
-       height: 1.8,
-       canRun: !0,
-       jumpMultiplier: 1,
-       upwardImpulseOnUse: 0,
-       canAutoStep: !0,
- ... (29 more removed lines; see GitHub link above)
+   54463: (EE, mE, XE) => {
```

#### 35. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4090-L4093` → after: `L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1671) · [Before (L4090-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4090-L4093)

```diff
-       d: () => ik,
-       e: () => vk,
-       f: () => Wk,
-       h: () => fk
+       d: () => CE
```

#### 36. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4095-L4098` → after: `L1673-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1673-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1673-L1677) · [Before (L4095-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4095-L4098)

```diff
-     var rk = jk(9500),
-       Yk = jk(9674),
-       Qk = jk(45390),
-       wk = jk(472);
+     var uE = XE(43213),
+       OE = XE(43288),
+       pE = XE(42877),
+       lE = XE(42896),
+       UE = XE(43333);
```

#### 37. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4100-L4148` → after: `L1679-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1679-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1679-L1693) · [Before (L4100-L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4100-L4148)

```diff
-         sU: .25,
-         fluidDrag: 2,
-         fluidDragHorizontal: 0,
-         fluidDragVertical: 2,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.2,
-         canRun: !1,
-         jumpMultiplier: 0,
-         canAutoStep: !1,
-         canAutoStepByBlock: Object.fromEntries(wk.Bc.map((kk => [kk, !0]))),
-         pose: "sitting",
-         effect: {
-           name: "Boating",
-           icon: "Boating"
-         },
- ... (33 more removed lines; see GitHub link above)
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class qE {
+       constructor(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DE;
+         this._fullscreenViewport = new OE.b(0, 0, 1, 1);
+         const XE = mE.positions ?? DE.positions,
+           pE = mE.indices ?? DE.indices;
+         this.engine = EE, this._vertexBuffers = {
+           [uE.i.PositionKind]: new uE.i(EE, XE, uE.i.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = EE.createIndexBuffer(pE), this._indexBufferLength = pE.length, this._onContextRestoredObserver = EE.fXE.add((() => {
+           this._indexBuffer = EE.createIndexBuffer(pE);
+           for (const EE in this._vertexBuffers) {
+             this._vertexBuffers[EE]._rebuild()
```

#### 38. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4150-L4225` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1695) · [Before (L4150-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4150-L4225)

```diff
-         }
-       },
-       yk = {
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
-       },
-       Uk = {
-         sU: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
- ... (60 more removed lines; see GitHub link above)
+         }))
```

#### 39. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4227-L4287` → after: `L1697-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1697-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1697-L1699) · [Before (L4227-L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4227-L4287)

```diff
-     }
-     const Gk = {
-       [rk.f.KART]: {},
-       [rk.f.OFF_ROADER]: Ck,
-       [rk.f.CAR]: {
-         sU: 2.75,
-         gravityMultiplier: 3.5,
-         jumpMultiplier: 2.625,
-         speedMultiplier: 11,
-         fluidSpeedMultiplier: .0367,
-         riderOffset: [0, 0, -.25],
-         effect: {
-           name: "Driving",
-           icon: "Light Blue Car"
-         },
-         horizontalBounciness: .45,
- ... (45 more removed lines; see GitHub link above)
+       setViewport() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
+         this.engine.setViewport(EE)
```

#### 40. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4289-L4300` → after: `L1701-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1701-L1702) · [Before (L4289-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4289-L4300)

```diff
-     };
- 
-     function Lk(kk) {
-       return {
-         model: "cameraDirection",
-         maxSpeed: kk,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
+       bindBuffers(EE) {
+         this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, EE)
```

#### 41. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4302-L4376` → after: `L1704-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1704-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1704-L1707) · [Before (L4302-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4302-L4376)

```diff
-     }
-     const Dk = {
-         gravityMultiplier: 0,
-         width: .5,
-         height: 1.4,
-         canRun: !0,
-         canAutoStep: !0,
-         pose: "gliding",
-         effect: {
-           name: "Gliding",
-           icon: "Gliding"
-         },
-         airborneMode: {
-           activeMovementType: rk.m.GLIDING,
-           durationMs: null,
-           exitsVehicleOnEnd: !1
- ... (59 more removed lines; see GitHub link above)
+       applyEffectWrapper(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.engine.setState(!0), this.engine.depthCullingState.depthTest = mE, this.engine.stencilState.stencilTest = XE, this.engine.enableEffect(EE.drawWrapper), this.bindBuffers(EE.effect), EE.onApplyObservable.notifyObservers({})
```

#### 42. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4378-L4390` → after: `L1709-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1709-L1710) · [Before (L4378-L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4378-L4390)

```diff
-     }
-     const lk = {
-       [rk.s.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [rk.s.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
-       [rk.s.ROTATION_3]: {
-         fixedHeading: Math.PI
-       },
-       [rk.s.ROTATION_4]: {
-         fixedHeading: -Math.PI / 2
+       saveStates() {
+         this._savedStateDepthTest = this.engine.depthCullingState.depthTest, this._savedStateStencilTest = this.engine.stencilState.stencilTest
```

#### 43. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4392-L4395` → after: `L1712-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1712-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1712-L1732) · [Before (L4392-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4392-L4395)

```diff
-     };
-     var Sk = function(kk) {
-       return kk[kk.Unset = 0] = "Unset", kk[kk.Off = 1] = "Off", kk[kk.On = 2] = "On", kk
-     }(Sk || {});
+       restoreStates() {
+         this.engine.depthCullingState.depthTest = this._savedStateDepthTest, this.engine.stencilState.stencilTest = this._savedStateStencilTest
+       }
+       draw() {
+         this.engine.drawElementsType(0, 0, this._indexBufferLength)
+       }
+       _isRenderTargetTexture(EE) {
+         return void 0 !== EE.renderTarget
+       }
+       render(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (!EE.effect.isReady()) return;
+         this.saveStates(), this.setViewport();
+         const XE = null === mE ? null : this._isRenderTargetTexture(mE) ? mE.renderTarget : mE;
+         XE && this.engine.bindFramebuffer(XE), this.applyEffectWrapper(EE), this.draw(), XE && this.engine.unBindFramebuffer(XE), this.restoreStates()
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4397-L4445` → after: `L1734-L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1734-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1734-L1735) · [Before (L4397-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4397-L4445)

```diff
-       constructor(kk, Rk) {
-         this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
-           ...Qk.d,
-           ...kk
-         };
-         const jk = {};
-         for (const Qk in Rk) {
-           const kk = Number(Qk);
-           jk[kk] = {
-             ...this.baseSettings,
-             ...Rk[kk]
-           }
-         }
-         this.tierSettings = {
-           ...jk
-         };
- ... (33 more removed lines; see GitHub link above)
+       static RegisterShaderCodeProcessing(EE, mE) {
+         mE ? CE._CustomShaderCodeProcessing[EE ?? ""] = mE : delete CE._CustomShaderCodeProcessing[EE ?? ""]
```

#### 45. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4447-L4448` → after: `L1737-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1737-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1737-L1738) · [Before (L4447-L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4447-L4448)

```diff
-       getAllSettingsForTier(kk) {
-         return null === kk ? this.baseSettings : this.tierSettings[kk]
+       static _GetShaderCodeProcessing(EE) {
+         return CE._CustomShaderCodeProcessing[EE] ?? CE._CustomShaderCodeProcessing[""]
```

#### 46. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4450-L4451` → after: `L1740-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1740-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1740-L1741) · [Before (L4450-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4450-L4451)

```diff
-       getBlockLookupsForTier(kk) {
-         return null === kk ? this.baseBlockLookups : this.tierBlockLookups[kk]
+       get name() {
+         return this.options.name
```

#### 47. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4453-L4454` → after: `L1743-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1743-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1743-L1744) · [Before (L4453-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4453-L4454)

```diff
-       getMinSetting(kk) {
-         return this.minSettings[kk]
+       set name(EE) {
+         this.options.name = EE
```

#### 48. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4456-L4457` → after: `L1746-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1746-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1746-L1747) · [Before (L4456-L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4456-L4457)

```diff
-       getMaxSetting(kk) {
-         return this.maxSettings[kk]
+       isReady() {
+         return this._drawWrapper.effect?.isReady() ?? !1
```

#### 49. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4459-L4470` → after: `L1749-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1749-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1749-L1819) · [Before (L4459-L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4459-L4470)

```diff
-       buildTierLookups(kk, Rk) {
-         const jk = kk(this.baseSettings),
-           rk = Rk(jk),
-           Yk = {};
-         for (const Qk in this.tierSettings) {
-           const wk = Number(Qk),
-             Tk = kk(this.tierSettings[wk]);
-           Yk[wk] = Tk === jk ? rk : Rk(Tk)
-         }
-         return {
-           base: rk,
-           tiers: Yk
+       get drawWrapper() {
+         return this._drawWrapper
+       }
+       get effect() {
+         return this._drawWrapper.effect
+       }
+       set effect(EE) {
+         this._drawWrapper.effect = EE
+       }
+       constructor(EE) {
+         this.alphaMode = 0, this.onEffectCreatedObservable = new pE.c(void 0, !0), this.onApplyObservable = new pE.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
+           ...EE,
+           name: EE.name || "effectWrapper",
+           engine: EE.engine,
+           uniforms: EE.uniforms || EE.uniformNames || [],
+           uniformNames: void 0,
+ ... (55 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4474-L4589` → after: `L1855-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1855-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1855-L1868) · [Before (L4474-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4474-L4589)

```diff
- 
-     function nk(kk) {
-       return (0, wk.Ic)(kk) ? null : (0, wk.V)(Yk.l, (Rk => {
-         var jk;
-         return null !== (jk = kk[(0, Yk.f)(Rk)]) && void 0 !== jk ? jk : 1
-       }), Float64Array)
-     }
- 
-     function Kk(kk) {
-       return (0, wk.Ic)(kk) ? null : (0, wk.V)(Yk.l, (Rk => {
-         const jk = kk[(0, Yk.f)(Rk)];
-         return void 0 === jk ? Sk.Unset : jk ? Sk.On : Sk.Off
-       }), Uint8Array)
-     }
-     const ak = {
-       [rk.p.DEFAULT]: new qk(Qk.d, {}),
- ... (100 more removed lines; see GitHub link above)
+     CE.ForceGLSL = !1, CE._CustomShaderCodeProcessing = {}
+   },
+   54424: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => qE
+     });
+     var uE = XE(43025),
+       OE = XE(43048),
+       pE = XE(43020),
+       lE = XE(43034),
+       UE = XE(43110);
+     class DE {
+       constructor(EE, mE, XE, uE) {
+         this.name = EE, this.worldAxisForNormal = mE, this.worldAxisForFileX = XE, this.worldAxisForFileY = uE
```

#### 51. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4592-L4790` → after: `L1871-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1871-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1871-L1936) · [Before (L4592-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4592-L4790)

```diff
-     const xk = (Jk = rk.p.CAR, Nk = rk.f.OFF_ROADER, ak[Jk].getAllSettingsForTier(Nk));
-     var Jk, Nk;
-     const vk = {
-         Boat: {
-           meshItemName: "INTERNAL_MESH_Boat",
-           physicsState: {
-             type: rk.p.BOAT,
-             tier: rk.d.WOOD
-           },
-           validBlockIds: [pk, zk],
-           meshSize: 1.2,
-           placeSound: "splash1"
-         },
-         "Obsidian Boat": {
-           meshItemName: "INTERNAL_MESH_Obsidian Boat",
-           physicsState: {
- ... (183 more removed lines; see GitHub link above)
+     class qE {
+       static _NearestPow2Floor(EE) {
+         return EE <= 1 ? 1 : 1 << Math.floor(Math.log2(EE))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(EE) {
+         if (!EE.isCube) return null;
+         EE.hXE()?.LJ().flushFramebuffer();
+         const mE = EE.getSize().width,
+           XE = EE._sphericalPolynomialTargetSize,
+           uE = XE > 0 ? this._NearestPow2Floor(XE) : 0,
+           OE = !EE.noMipmap && !0 === EE._texture?.generateMipMaps,
+           pE = uE > 0 && uE < mE && OE,
+           lE = pE ? Math.max(0, Math.round(Math.log2(mE / uE))) : 0,
+           UE = pE ? Math.max(1, Math.floor(mE / Math.pow(2, lE))) : mE,
+           DE = EE.readPixels(0, lE, void 0, !1),
+           qE = EE.readPixels(1, lE, void 0, !1);
+ ... (50 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4817-L4914` → after: `L1940-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1940-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1940-L1956) · [Before (L4817-L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4817-L4914)

```diff
-       },
-       sk = {
-         "Yellow Balloon": {
-           ...Vk,
-           physicsState: {
-             type: rk.p.BALLOON,
-             tier: rk.b.YELLOW
-           }
-         },
-         "White Balloon": {
-           ...Vk,
-           physicsState: {
-             type: rk.p.BALLOON,
-             tier: rk.b.WHITE
-           }
-         },
- ... (82 more removed lines; see GitHub link above)
+         if (EE instanceof Float32Array) return lE;
+         const qE = new(0, EE.constructor)(pE);
+         for (let CE = 0; CE < pE; CE++) qE[CE] = lE[CE] + .5 | 0;
+         return qE
+       }
+       static ConvertCubeMapToSphericalPolynomial(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const XE = mE > 0 ? this._NearestPow2Floor(mE) : 0;
+         if (XE > 0 && EE.size > XE) {
+           const mE = 5 === EE.format ? 4 : 3,
+             uE = ["right", "left", "up", "down", "front", "back"],
+             OE = {};
+           for (const pE of uE) OE[pE] = this._DownsampleFace(EE[pE], EE.size, XE, mE);
+           EE = {
+             ...EE,
+             ...OE,
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4916-L4921` → after: `L1958-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1958-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1958-L1991) · [Before (L4916-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4916-L4921)

```diff
-         },
-         "Blue Balloon": {
-           ...Vk,
-           physicsState: {
-             type: rk.p.BALLOON,
-             tier: rk.b.BLUE
+         }
+         const uE = new pE.d;
+         let DE = 0;
+         const qE = 2 / EE.size,
+           CE = qE,
+           IE = .5 * qE,
+           cE = IE - 1;
+         for (let pE = 0; pE < 6; pE++) {
+           const mE = this._FileFaces[pE],
+             XE = EE[mE.name];
+           let LE = cE;
+           const ME = 5 === EE.format ? 4 : 3;
+           for (let pE = 0; pE < EE.size; pE++) {
+             let eE = cE;
+             for (let CE = 0; CE < EE.size; CE++) {
+               const cE = mE.worldAxisForFileX.scale(eE).add(mE.worldAxisForFileY.scale(LE)).add(mE.worldAxisForNormal);
+ ... (18 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4923-L4928` → after: `L1993-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1993-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L1993-L2054) · [Before (L4923-L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4923-L4928)

```diff
-         },
-         "Black Balloon": {
-           ...Vk,
-           physicsState: {
-             type: rk.p.BALLOON,
-             tier: rk.b.BLACK
+         }
+         const LE = 6 * (4 * Math.PI) / 6 / DE;
+         return uE.scaleInPlace(LE), uE.convertIncidentRadianceToIrradiance(), uE.convertIrradianceToLambertianRadiance(), pE.h.FromHarmonics(uE)
+       }
+     }
+     qE._FileFaces = [new DE("right", new uE.s(1, 0, 0), new uE.s(0, 0, -1), new uE.s(0, -1, 0)), new DE("left", new uE.s(-1, 0, 0), new uE.s(0, 0, 1), new uE.s(0, -1, 0)), new DE("up", new uE.s(0, 1, 0), new uE.s(1, 0, 0), new uE.s(0, 0, 1)), new DE("down", new uE.s(0, -1, 0), ne … [truncated]
+   },
+   54467: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       Dispose: () => oE,
+       DumpData: () => PE,
+       DumpDataAsync: () => AE,
+       DumpFramebuffer: () => eE,
+       DumpTools: () => JE,
+       EncodeImageAsync: () => ME,
+       RegisterDumpTools: () => yE
+ ... (46 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4931-L4935` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L2057) · [Before (L4931-L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4931-L4935)

```diff
-       };
- 
-     function uk(kk) {
-       var Rk;
-       return null === kk || void 0 === kk ? null : null !== (Rk = sk[kk]) && void 0 !== Rk ? Rk : null
+       }()), await IE
```

#### 56. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4937-L4941` → after: `L2059-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2059-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L2059-L2072) · [Before (L4937-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4937-L4941)

```diff
-     const Pk = {
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+     let LE = (() => {
+       var EE;
+       let mE, XE = [];
+       return EE = class {
+         static async EncodeImageAsync(EE, mE, XE, uE, OE, lE) {
+           const UE = await cE(),
+             DE = UE.dumpEngine;
+           DE.engine.setSize(mE, XE, !0);
+           const qE = DE.engine.createRawTexture(EE, mE, XE, 5, !1, !OE, 1);
+           return DE.renderer.setViewport(), DE.renderer.applyEffectWrapper(DE.wrapper), DE.wrapper.effect._bindTexture("textureSampler", qE), DE.renderer.draw(), qE.dispose(), await new Promise(((EE, mE) => {
+             pE.g.ToBlob(UE.canvas, (XE => {
+               XE ? EE(XE) : mE(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), uE, lE)
+           }))
```

#### 57. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4943-L4971` → after: `L2074-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2074-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L2074-L2113) · [Before (L4943-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4943-L4971)

```diff
-       },
-       mk = {
-         "Wood Hang Glider": {
-           ...Pk,
-           physicsState: {
-             type: rk.p.GLIDER,
-             tier: rk.j.WOOD
-           }
-         },
-         "Iron Hang Glider": {
-           ...Pk,
-           physicsState: {
-             type: rk.p.GLIDER,
-             tier: rk.j.IRON
-           }
-         },
- ... (13 more removed lines; see GitHub link above)
+       }, (() => {
+         const OE = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         mE = [CE.g], (0, uE.j)(EE, null, mE, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: EE => "EncodeImageAsync" in EE,
+             get: EE => EE.EncodeImageAsync
+           },
+           metadata: OE
+         }, null, XE), OE && Object.defineProperty(EE, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+ ... (24 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4973-L4975` → after: `L2115-L2121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2115-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L2115-L2121) · [Before (L4973-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4973-L4975)

```diff
-       };
-     const hk = new Set(Object.values(sk).map((kk => kk.physicsState.type))),
-       gk = new Set(Object.values(mk).map((kk => kk.physicsState.type)));
+         XE = EE
+       }
+       const cE = await LE.EncodeImageAsync(XE, EE, mE, uE, UE, IE);
+       void 0 !== OE && pE.g.DownloadBlob(cE, OE), cE.type !== uE && DE.d.Warn(`DumpData: The requested mimeType '${uE}' is not supported. The result has mimeType '${cE.type}' instead.`);
+       const ME = await cE.arrayBuffer();
+       return CE ? ME : `data:${uE};base64,${(0,qE.h)(ME)}`
+     }
```

#### 59. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4977-L4980` → after: `L2123-L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2123-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L2123-L2127) · [Before (L4977-L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4977-L4980)

```diff
-     function ek(kk) {
-       return kk === rk.p.DEFAULT || function(kk) {
-         return hk.has(kk) || gk.has(kk)
-       }(kk)
+     function PE(EE, mE, XE, uE) {
+       let OE = arguments.length > 5 ? arguments[5] : void 0;
+       void 0 !== OE || uE || (OE = ""), AE(EE, mE, XE, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", OE, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
+         uE && uE(EE)
+       }))
```

#### 60. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4983-L4984` → after: `L2130-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2130-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L2130-L2133) · [Before (L4983-L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4983-L4984)

```diff
-     function Wk(kk) {
-       return !ek(kk) && kk !== rk.p.SLEEPING
+     function oE() {
+       IE && (IE?.then((EE => {
+         EE.canvas instanceof HTMLCanvasElement && EE.canvas.remove(), EE.dumpEngine && (EE.dumpEngine.engine.dispose(), EE.dumpEngine.renderer.dispose(), EE.dumpEngine.wrapper.dispose())
+       })), IE = null)
```

#### 61. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4986-L4996` → after: `L2135-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2135-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L2135-L2141) · [Before (L4986-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4986-L4996)

```diff
-   },
-   45401: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Qk,
-       c: () => wk,
-       f: () => Yk,
-       h: () => Tk
-     });
-     var rk = jk(477);
-     const Yk = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...jk(774).t.map((kk => `${kk} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       Qk = ["Obby RPG"];
+     const JE = {
+       DumpData: PE,
+       DumpDataAsync: AE,
+       DumpFramebuffer: eE,
+       Dispose: oE
+     };
+     let TE = !1;
```

#### 62. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4998-L5006` → after: `L2143-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2143-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/363.js#L2143-L2146) · [Before (L4998-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/363.js#L4998-L5006)

```diff
-     function wk(kk) {
-       const Rk = kk.indexOf("|");
-       return -1 === Rk ? {
-         item: kk,
-         clientPredictedThrower: null
-       } : {
-         item: kk.slice(0, Rk),
-         clientPredictedThrower: kk.slice(Rk + 1)
-       }
+     function yE() {
+       if (TE) return;
+       TE = !0;
+       pE.g.DumpData = PE, pE.g.DumpDataAsync = AE, pE.g.DumpFramebuffer = eE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/364.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/364.js#L4-L12)

```diff
-   45514: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Ak,
-       h: () => rk,
-       k: () => yk,
-       m: () => Yk,
-       n: () => wk,
-       p: () => Tk,
-       s: () => ck
+   54433: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       _IESTextureLoader: () => UE
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L14-L60` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/364.js#L8) · [Before (L14-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/364.js#L14-L60)

```diff
-     const rk = 1.001,
-       Yk = .501,
-       Qk = .025,
-       wk = .75,
-       Tk = .375,
-       ck = 1 - (1 - wk) / (1 - Tk);
-     const yk = .08,
-       Uk = 4;
- 
-     function Ak() {
-       const kk = Yk,
-         Rk = Qk,
-         jk = kk - Rk / 2,
-         rk = (2 * kk - 2 * Rk) / (2 * Uk - 1),
-         wk = [];
-       for (const Yk of [-jk, jk])
- ... (31 more removed lines; see GitHub link above)
+     var uE = XE(43048);
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L63` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/364.js#L11) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/364.js#L63)

```diff
-       return Math.floor(kk).toLocaleString("en-US")
+       return EE.split(" ").filter((EE => "" !== EE)).map((EE => parseFloat(EE)))
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L73-L104` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/364.js#L14-L17) · [Before (L73-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/364.js#L73-L104)

```diff
-     function Ck(kk) {
-       const Rk = kk.split("|")[0];
-       return (0, rk.i)(Rk) ? Rk === rk.b ? "cryo" : "water" : null
-     }
-     const Ek = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 1, 0],
-         [0, -1, 0],
-         [0, 0, 1],
-         [0, 0, -1]
-       ],
-       Gk = 63;
- 
-     function Lk(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
- ... (16 more removed lines; see GitHub link above)
+     function pE(EE, mE, XE) {
+       for (; XE.length !== mE;) {
+         const mE = OE(EE.lines[EE.index++]);
+         XE.push(...mE)
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L113-L646` → after: `L22-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L22-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/364.js#L22-L44) · [Before (L113-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/364.js#L113-L646)

```diff
-       return 0 !== (kk.faces & 1 << jk) && 0 !== (Rk.faces & 1 << (1 ^ jk)) && (Dk(kk.kind) || Dk(Rk.kind))
-     }
-     const Bk = (kk, Rk, jk, rk) => ({
-         input: kk,
-         inputAmount: rk,
-         output: Rk,
-         outputAmount: jk
-       }),
-       Ik = {
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
-           recipes: [],
- ... (518 more removed lines; see GitHub link above)
+       let OE = 0,
+         pE = 0,
+         lE = 0,
+         UE = 0,
+         DE = 0,
+         qE = 0;
+       for (let uE = 0; uE < EE.numberOfHorizontalAngles - 1; uE++)
+         if (XE < EE.horizontalAngles[uE + 1] || uE === EE.numberOfHorizontalAngles - 2) {
+           pE = uE, lE = EE.horizontalAngles[uE], UE = EE.horizontalAngles[uE + 1];
+           break
+         } for (let uE = 0; uE < EE.numberOfVerticalAngles - 1; uE++)
+         if (mE < EE.verticalAngles[uE + 1] || uE === EE.numberOfVerticalAngles - 2) {
+           OE = uE, DE = EE.verticalAngles[uE], qE = EE.verticalAngles[uE + 1];
+           break
+         } const CE = UE - lE,
+         IE = qE - DE;
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L650` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/364.js#L48) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/364.js#L650)

```diff
-         this.reshapeOffsets = Dk
+         this.supportCascades = !1
```

#### 7. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L652-L653` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/364.js#L50-L51) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/364.js#L652-L653)

```diff
-       handles(kk) {
-         return null !== dk(kk)
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L655-L657` → after: `L53-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L53-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/364.js#L53-L99) · [Before (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/364.js#L655-L657)

```diff
-       affects(kk) {
-         var Rk, jk;
-         return Gk.has(null !== (Rk = null === (jk = rk.h[kk]) || void 0 === jk ? void 0 : jk.meta.rootName) && void 0 !== Rk ? Rk : "")
+       loadData(EE, mE, XE) {
+         const uE = function(EE) {
+           const mE = {
+               lines: new TextDecoder("utf-8").decode(EE).split("\n"),
+               index: 0
+             },
+             XE = {
+               version: mE.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (mE.index = 1; mE.lines.length > 0 && !mE.lines[mE.index].includes("TILT=");) mE.index++;
+           mE.lines[mE.index].includes("INCLUDE"), mE.index++;
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/365.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/365.js#L4-L12)

```diff
-   45382: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => bk,
-       e: () => Ek,
-       i: () => Ak,
-       l: () => Tk,
-       m: () => Ik,
-       p: () => ck,
-       s: () => Ck
+   54445: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       _BasisTextureLoader: () => oE
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14-L82` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/365.js#L8-L11) · [Before (L14-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/365.js#L14-L82)

```diff
-     var rk = jk(9760),
-       Yk = jk(9674);
-     const Qk = rk.o.map((kk => {
-         const Rk = (0, rk.j)(kk.source, kk.reach).map((kk => Yk.h[kk].id)),
-           jk = "water" === kk.family;
-         return Object.freeze({
-           name: kk.kind,
-           family: kk.family,
-           reach: kk.reach,
-           stepTicks: jk ? 5 : 10,
-           slopeDistance: jk ? 4 : 2,
-           sourceId: Yk.h[kk.source].id,
-           fallingId: Yk.h[(0, rk.g)(kk.source)].id,
-           flowingIds: Object.freeze(Rk),
-           makesSources: "placedWater" === kk.kind,
-           stillId: Yk.h[kk.still].id
- ... (53 more removed lines; see GitHub link above)
+     var uE, OE = XE(43166),
+       pE = XE(42898),
+       lE = XE(54449),
+       UE = XE(42868);
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L85-L98` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/365.js#L14-L23) · [Before (L85-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/365.js#L85-L98)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dk() + 1,
-         Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rk.f,
-         jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rk.b;
-       const Yk = new Uint8Array(kk);
-       for (const rk of Qk) {
-         const Qk = ("water" === rk.family ? 1 : 2) << 4,
-           ck = Rk && "water" === rk.family ? Bk : 0,
-           yk = Qk | ck | Lk(rk.family, Rk);
-         for (const Rk of [rk.stillId, rk.sourceId]) Rk < kk && (Yk[Rk] = yk);
-         for (const Rk of [rk.fallingId, ...rk.flowingIds]) Rk < kk && (Yk[Rk] = jk ? Qk | ck | Dk | ("flowing" !== (Tk = wk.get(Rk)).state ? 0 : 2 + Math.round(12 * Tk.distance / Tk.kind.reach)) : yk)
-       }
-       var Tk;
-       return Yk
-     }
+       const EE = 0,
+         mE = 1,
+         XE = 2,
+         uE = 3,
+         OE = 6,
+         pE = 8,
+         lE = 9,
+         UE = 10,
+         DE = 14;
+       let qE = null;
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L100-L103` → after: `L25-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L25-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/365.js#L25-L284) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/365.js#L100-L103)

```diff
-     function dk() {
-       let kk = 0;
-       for (const Rk of Qk) kk = Math.max(kk, Rk.stillId, Rk.sourceId, Rk.fallingId, ...Rk.flowingIds);
-       return kk
+       function CE(EE, mE, XE, uE, OE) {
+         const pE = EE.getImageTranscodedSizeInBytes(mE, XE, uE);
+         let lE = new Uint8Array(pE);
+         if (!EE.transcodeImage(lE, mE, XE, uE, 1, 0)) return null;
+         if (OE) {
+           lE = function(EE, mE, XE, uE) {
+             const OE = new Uint16Array(4),
+               pE = new Uint16Array(XE * uE),
+               lE = XE / 4,
+               UE = uE / 4;
+             for (let DE = 0; DE < UE; DE++)
+               for (let uE = 0; uE < lE; uE++) {
+                 const UE = mE + 8 * (DE * lE + uE);
+                 OE[0] = EE[UE] | EE[UE + 1] << 8, OE[1] = EE[UE + 2] | EE[UE + 3] << 8, OE[2] = (2 * (31 & OE[0]) + 1 * (31 & OE[1])) / 3 | (2 * (2016 & OE[0]) + 1 * (2016 & OE[1])) / 3 & 2016 | (2 * (63488 & OE[0]) + 1 * (63488 & OE[1])) / 3 & 63488, OE[3] = (2 * (31 & OE[1]) +  … [truncated]
+                 for (let mE = 0; mE < 4; mE++) {
+                   const lE = EE[UE + 4 + mE];
+ ... (244 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L4)

```diff
-   45615: (kk, Rk, jk) => {
+   54449: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L6-L7)

```diff
-       c: () => lk,
-       g: () => Ik
+       e: () => JE
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L9-L19` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L8-L18) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L9-L19)

```diff
-     var rk = jk(43345),
-       Yk = jk(43352),
-       Qk = jk(43169),
-       wk = jk(43312),
-       Tk = jk(43339),
-       ck = jk(43336),
-       yk = jk(43216),
-       Uk = jk(43221),
-       Ak = jk(43431),
-       Ck = jk(43539),
-       Ek = jk(43392);
+     var uE = XE(43073),
+       OE = XE(43078),
+       pE = XE(42877),
+       lE = XE(43025),
+       UE = XE(43068),
+       DE = XE(43063),
+       qE = XE(42929),
+       CE = XE(42941),
+       IE = XE(43183),
+       cE = XE(43258),
+       LE = XE(43134);
```

#### 4. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L64-L65` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L63-L64) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L64-L65)

```diff
-     var bk = jk(43729),
-       Bk = jk(43369);
+     var PE = XE(43425),
+       oE = XE(43094);
```

#### 5. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L67-L152` → after: `L66-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L66-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L66-L144) · [Before (L67-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L67-L152)

```diff
-         var kk;
-         let Rk, jk, Gk, Ik, dk, lk, Sk, qk, nk, Kk, ak, pk, zk, Fk = Tk.b,
-           Hk = [],
-           Zk = [],
-           tk = [],
-           Xk = [],
-           xk = [],
-           Jk = [],
-           Nk = [],
-           vk = [],
-           fk = [],
-           ik = [],
-           Vk = [],
-           sk = [],
-           uk = [],
-           Pk = [],
- ... (70 more removed lines; see GitHub link above)
+       var EE;
+       let mE, XE, ME, JE, TE, yE, bE, HE, hE, jE, zE, QE, SE, iE = UE.e,
+         sE = [],
+         RE = [],
+         BE = [],
+         fE = [],
+         KE = [],
+         gE = [],
+         WE = [],
+         xE = [],
+         NE = [],
+         FE = [],
+         wE = [],
+         GE = [],
+         vE = [],
+         nE = [],
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L154-L159` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L146-L149) · [Before (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L154-L159)

```diff
-               try {
-                 this._texture = nk.createTexture(this.url, Tk, this._invertY, qk, ck, Kk, ak, this._buffer, void 0, this._format, this._forcedExtension, Lk, Dk, Bk, dk)
-               } catch (pk) {
-                 throw ak("error loading", pk), pk
-               }
-               Ek && (this._buffer = null)
+               const EE = this._texture.onLoadedObservable.add(jE);
+               this._texture.onErrorObservable.add((mE => {
+                 zE(mE.message, mE.exception), this._texture?.onLoadedObservable.remove(EE)
+               }))
```

#### 7. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L162-L177` → after: `L160-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L160-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L160-L195) · [Before (L162-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L162-L177)

```diff
-           updateURL(kk) {
-             let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               jk = arguments.length > 2 ? arguments[2] : void 0,
-               rk = arguments.length > 3 ? arguments[3] : void 0;
-             this.url && (this.releaseInternalTexture(), this.e_().markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = kk), this.url = kk, this._buffer = Rk, this._forcedExtension = rk, this.delayLoadState = 4;
-             const Yk = this._delayedOnLoad;
-             this._delayedOnLoad = () => {
-               Yk ? Yk() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), jk && jk()
-             }, this.delayLoad()
-           }
-           delayLoad() {
-             if (4 !== this.delayLoadState) return;
-             const kk = this.e_();
-             if (!kk) return;
-             let Rk = this.url;
-             !Rk && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Rk = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Rk, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
+         }
+         updateURL(EE) {
+           let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             XE = arguments.length > 2 ? arguments[2] : void 0,
+             uE = arguments.length > 3 ? arguments[3] : void 0;
+           this.url && (this.releaseInternalTexture(), this.hXE().markAllMaterialsAsDirty(1, (EE => EE.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = EE), this.url = EE, this._buffer = mE, this._forcedExtension = uE, this.delayLoadState = 4;
+           const OE = this._delayedOnLoad;
+           this._delayedOnLoad = () => {
+             OE ? OE() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), XE && XE()
+           }, this.delayLoad()
+         }
+         delayLoad() {
+           if (4 !== this.delayLoadState) return;
+           const EE = this.hXE();
+           if (!EE) return;
+           let mE = this.url;
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L179-L180` → after: `L197-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L197-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L197-L210) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L179-L180)

```diff
-           _prepareRowForTextureGeneration(kk, Rk, jk, rk) {
-             kk *= this._cachedUScale, Rk *= this._cachedVScale, kk -= this.uRotationCenter * this._cachedUScale, Rk -= this.vRotationCenter * this._cachedVScale, jk -= this.wRotationCenter, wk.q.TransformCoordinatesFromFloatsToRef(kk, Rk, jk, this._rowGenerationMatrix, rk), rk.x  … [truncated]
+           this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = lE.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = lE.c.Zero());
+           const XE = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
+           switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode … [truncated]
+             case EE.PLANAR_MODE:
+               lE.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = thi … [truncated]
+               break;
+             case EE.PROJECTION_MODE: {
+               lE.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+               const EE = mE.getProjectionMatrix();
+               this._cachedReflectionProjectionMatrixId = EE.updateFlag, EE.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
+               break
+             }
+             default:
+               lE.c.IdentityToRef(this._cachedReflectionTextureMatrix)
```

#### 9. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L182-L189` → after: `L212-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L212-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L212-L253) · [Before (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L182-L189)

```diff
-           getTextureMatrix() {
-             let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-             if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * kk === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && t … [truncated]
-             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * kk, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
-             const Rk = this.e_();
-             if (!Rk) return this._cachedTextureMatrix;
-             const jk = this._cachedIdentity3x2;
-             return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && jk !== this._cachedIdentity3x2 && Rk.markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this))), this._cachedTextureMatrix
+           return XE && mE.markAllMaterialsAsDirty(1, (EE => EE.hasTexture(this))), this._cachedReflectionTextureMatrix
+         }
+         clone() {
+           const mE = {
+             noMipmap: this._noMipmap,
+             invertY: this._invertY,
+             samplingMode: this.samplingMode,
+             onLoad: void 0,
+             onError: void 0,
+             buffer: this._texture ? this._texture._buffer : void 0,
+             deleteBuffer: this._deleteBuffer,
+             format: this.textureFormat,
+             mimeType: this.mimeType,
+             loaderOptions: this._loaderOptions,
+             creationFlags: this._creationFlags,
+             useSRGBBuffer: this._useSRGBBuffer
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L191-L207` → after: `L255-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L255-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L255-L263) · [Before (L191-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L191-L207)

```diff
-           getReflectionTextureMatrix() {
-             const Rk = this.e_();
-             if (!Rk) return this._cachedReflectionTextureMatrix;
-             if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
-               if (this.coordinatesMode !== kk.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
-               if (this._cachedReflectionProjectionMatrixId === Rk.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
-             }
-             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = wk.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = wk.e.Zero());
-             const jk = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
-             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
-               case kk.PLANAR_MODE:
-                 wk.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
-                 break;
-               case kk.PROJECTION_MODE: {
-                 wk.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
-                 const kk = Rk.getProjectionMatrix();
- ... (1 more removed lines; see GitHub link above)
+           if (mE.isCube && !mE.isRenderTarget) return EE._CubeTextureParser(mE, XE, uE);
+           const OE = void 0 !== mE.internalTextureUniqueId;
+           if (!mE.name && !mE.isRenderTarget && !OE) return null;
+           let pE;
+           if (OE) {
+             const EE = XE.LJ().getLoadedTexturesCache();
+             for (const XE of EE)
+               if (XE.uniqueId === mE.internalTextureUniqueId) {
+                 pE = XE;
```

#### 11. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L248-L266` → after: `L267-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L267-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L267-L270) · [Before (L248-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L248-L266)

```diff
-           dispose() {
-             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
-           }
-           static Parse(Rk, jk, rk) {
-             if (Rk.customType) {
-               const kk = Ak.d.Instantiate(Rk.customType).Parse(Rk, jk, rk);
-               return Rk.samplingMode && kk.updateSamplingMode && kk._samplingMode && kk._samplingMode !== Rk.samplingMode && kk.updateSamplingMode(Rk.samplingMode), kk
-             }
-             if (Rk.isCube && !Rk.isRenderTarget) return kk._CubeTextureParser(Rk, jk, rk);
-             const Yk = void 0 !== Rk.internalTextureUniqueId;
-             if (!Rk.name && !Rk.isRenderTarget && !Yk) return null;
-             let Qk;
-             if (Yk) {
-               const kk = jk.YB().getLoadedTexturesCache();
-               for (const jk of kk)
-                 if (jk.uniqueId === Rk.internalTextureUniqueId) {
- ... (3 more removed lines; see GitHub link above)
+           const lE = EE => {
+             if (EE && EE._texture && (EE._texture._cachedWrapU = null, EE._texture._cachedWrapV = null, EE._texture._cachedWrapR = null), mE.samplingMode) {
+               const XE = mE.samplingMode;
+               EE && EE.samplingMode !== XE && EE.updateSamplingMode(XE)
```

#### 12. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L268-L296` → after: `L272-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L272-L276) · [Before (L268-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L268-L296)

```diff
-             const wk = kk => {
-               if (kk && kk._texture && (kk._texture._cachedWrapU = null, kk._texture._cachedWrapV = null, kk._texture._cachedWrapR = null), Rk.samplingMode) {
-                 const jk = Rk.samplingMode;
-                 kk && kk.samplingMode !== jk && kk.updateSamplingMode(jk)
-               }
-               if (kk && Rk.animations)
-                 for (let jk = 0; jk < Rk.animations.length; jk++) {
-                   const rk = Rk.animations[jk],
-                     Yk = (0, ck.c)("BABYLON.Animation");
-                   Yk && kk.animations.push(Yk.Parse(rk))
-                 }
-               kk && kk._texture && (Yk && !Qk && kk._texture._setUniqueId(Rk.internalTextureUniqueId), kk._texture.label = Rk.internalTextureLabel)
-             };
-             return Bk.d.Parse((() => {
-               let Yk = !0;
-               if (Rk.noMipmap && (Yk = !1), Rk.mirrorPlane) {
- ... (13 more removed lines; see GitHub link above)
+             if (EE && mE.animations)
+               for (let XE = 0; XE < mE.animations.length; XE++) {
+                 const uE = mE.animations[XE],
+                   OE = (0, DE.c)("BABYLON.Animation");
+                 OE && EE.animations.push(OE.Parse(uE))
```

#### 13. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L298-L321` → after: `L278-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L278-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L278-L304) · [Before (L298-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L298-L321)

```diff
-               if (Rk.isVideo) {
-                 const Qk = kk._CreateVideoTexture(rk + (Rk.url || Rk.name), rk + (Rk.src || Rk.url), jk, Yk, Rk.invertY, Rk.samplingMode, Rk.settings || {});
-                 return wk(Qk), Qk
-               } {
-                 let Tk;
-                 if ("string" === typeof Rk.base64String && Rk.base64String && !Qk) {
-                   const rk = {
-                       buffer: Rk.base64String,
-                       noMipmap: !Yk,
-                       invertY: Rk.invertY,
-                       samplingMode: Rk.samplingMode,
-                       useSRGBBuffer: Rk._useSRGBBuffer ?? !1,
-                       creationFlags: Rk._creationFlags ?? 0,
-                       onLoad: () => {
-                         wk(Tk)
-                       }
- ... (8 more removed lines; see GitHub link above)
+             EE && EE._texture && (OE && !pE && EE._texture._setUniqueId(mE.internalTextureUniqueId), EE._texture.label = mE.internalTextureLabel)
+           };
+           return oE.c.Parse((() => {
+             let OE = !0;
+             if (mE.noMipmap && (OE = !1), mE.mirrorPlane) {
+               const uE = EE._CreateMirror(mE.name, mE.renderTargetSize, XE, OE);
+               return uE._waitingRenderList = mE.renderList, uE.mirrorPlane = cE.c.FromArray(mE.mirrorPlane), lE(uE), uE
+             }
+             if (mE.isRenderTarget && !mE.base64String) {
+               let uE = null;
+               if (mE.isCube) {
+                 if (XE.reflectionProbes)
+                   for (let EE = 0; EE < XE.reflectionProbes.length; EE++) {
+                     const uE = XE.reflectionProbes[EE];
+                     if (uE.name === mE.name) return uE.cubeTexture
+                   }
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L329-L518` → after: `L312-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L312-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L312-L331) · [Before (L329-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L329-L518)

```diff
-                     },
-                     internalTexture: Qk
-                   };
-                   Tk = new kk(ck, jk, yk)
-                 }
-                 return Tk
-               }
-             }), Rk, jk)
-           }
-           static CreateFromBase64String(Rk, jk, rk, Yk, Qk) {
-             let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk.TRILINEAR_SAMPLINGMODE;
-             return new kk("data:" + jk, rk, Yk, Qk, wk, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Rk, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
-           }
-           static LoadFromDataString(Rk, jk, rk) {
-             let Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Qk = arguments.length > 4 ? arguments[4] : void 0,
- ... (174 more removed lines; see GitHub link above)
+                     }
+                   },
+                   pE = mE.base64String,
+                   DE = pE.startsWith("data:") ? pE.substring(5) : pE;
+                 UE = EE.CreateFromBase64String("", DE, XE, uE), UE.name = mE.name
+               } else {
+                 let DE;
+                 DE = mE.name && (mE.name.indexOf("://") > 0 || mE.name.startsWith("data:")) ? mE.name : uE + mE.name, mE.url && (mE.url.startsWith("data:") || EE.UseSerializedUrlIfAny) && (DE = mE.url);
+                 const qE = {
+                   noMipmap: !OE,
+                   invertY: mE.invertY,
+                   samplingMode: mE.samplingMode,
+                   useSRGBBuffer: mE._useSRGBBuffer ?? !1,
+                   creationFlags: mE._creationFlags ?? 0,
+                   onLoad: () => {
+                     lE(UE)
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L520-L540` → after: `L333-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L333-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/366.js#L333-L534) · [Before (L520-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/366.js#L520-L540)

```diff
-             },
-             metadata: Qk
-           }, jR, rR), Qk && Object.defineProperty(kk, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Qk
-           })
-         })(), kk.SerializeBuffers = !0, kk.ForceSerializeBuffers = !1, kk.OnTextureLoadErrorObservable = new Qk.e, kk._SerializeInternalTextureUniqueId = !1, kk._CubeTextureParser = (kk, Rk, jk) => {
-           throw (0, yk.o)("CubeTexture")
-         }, kk._CreateMirror = (kk, Rk, jk, rk) => {
-           throw (0, yk.o)("MirrorTexture")
-         }, kk._CreateRenderTargetTexture = (kk, Rk, jk, rk, Yk) => {
-           throw (0, yk.o)("RenderTargetTexture")
-         }, kk.NEAREST_SAMPLINGMODE = 1, kk.NEAREST_NEAREST_MIPLINEAR = 8, kk.BILINEAR_SAMPLINGMODE = 2, kk.LINEAR_LINEAR_MIPNEAREST = 11, kk.TRILINEAR_SAMPLINGMODE = 3, kk.LINEAR_LINEAR_MIPLINEAR = 3, kk.NEAREST_NEAREST_MIPNEAREST = 4, kk.NEAREST_LINEAR_MIPNEAREST = 5, kk.NEAREST … [truncated]
-       })(),
- ... (5 more removed lines; see GitHub link above)
+               return UE
+             }
+           }), mE, XE)
+         }
+         static CreateFromBase64String(mE, XE, uE, OE, pE) {
+           let lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EE.TRILINEAR_SAMPLINGMODE;
+           return new EE("data:" + XE, uE, OE, pE, lE, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, mE, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
+         }
+         static LoadFromDataString(mE, XE, uE) {
+           let OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             pE = arguments.length > 4 ? arguments[4] : void 0,
+             lE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+             UE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : EE.TRILINEAR_SAMPLINGMODE,
+             DE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             qE = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             CE = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+ ... (186 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L4)

```diff
-   46319: (kk, Rk, jk) => {
+   54470: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => Sk,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => Lk,
-       chromiumMajorOf: () => Bk,
-       pageGpuClass: () => Ik,
-       resetStaleWebGpuOff: () => lk,
-       scheduleWebGpuOffReset: () => nk,
-       webGpuOffResetSkip: () => bk
+       _HDRTextureLoader: () => CE
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L14-L41` → after: `L8-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L8-L75) · [Before (L14-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L14-L41)

```diff
-     var rk = jk(460),
-       Yk = jk(2287),
-       Qk = jk(972),
-       wk = jk(117),
-       Tk = jk(835),
-       ck = jk(803),
-       yk = jk(810),
-       Uk = jk(39),
-       Ak = jk(798),
-       Ck = jk(1066),
-       Ek = jk(1060),
-       Gk = jk(41557);
-     const Lk = {
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
-         ios: "skip:ios",
- ... (12 more removed lines; see GitHub link above)
+     var uE = XE(43025);
+     class OE {
+       static ConvertPanoramaToCubemap(EE, mE, XE, uE) {
+         let OE, pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           lE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!EE) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (EE.length != mE * XE * 3) {
+           if (EE.length != mE * XE * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           OE = 4
+         } else OE = 3;
+         return {
+           front: this.CreateCubemapTexture(uE, this.FACE_FRONT, EE, mE, XE, pE, lE, OE),
+           back: this.CreateCubemapTexture(uE, this.FACE_BACK, EE, mE, XE, pE, lE, OE),
+           left: this.CreateCubemapTexture(uE, this.FACE_LEFT, EE, mE, XE, pE, lE, OE),
+           right: this.CreateCubemapTexture(uE, this.FACE_RIGHT, EE, mE, XE, pE, lE, OE),
+           up: this.CreateCubemapTexture(uE, this.FACE_UP, EE, mE, XE, pE, lE, OE),
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L43-L69` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L77-L80) · [Before (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L43-L69)

```diff
-     function bk(kk) {
-       if (kk.override()) return "override";
-       if (kk.heldBack()) return "webgl_holdback";
-       const Rk = kk.os();
-       if ("ios" === Rk) return "ios";
-       if ("windows" === Rk) {
-         const Rk = kk.chromiumMajor();
-         if (null !== Rk && Rk <= Dk) return "win_old_chromium"
-       }
-       if (!0 === kk.stored(Ak.R)) return "intel_gen9";
-       const jk = kk.stored(Ak.S);
-       if (!0 === jk || kk.oldIntelSeen()) return "old_intel";
-       const rk = kk.stored(Ak.Q);
-       if ("string" === typeof rk || !0 === rk) return "gpu_class_verdict";
-       if (!0 === kk.stored(Ak.X)) return "webgl_family";
-       const Yk = kk.gpuClass();
- ... (11 more removed lines; see GitHub link above)
+     function pE(EE, mE, XE, uE, OE, pE) {
+       OE > 0 ? (OE = function(EE, mE) {
+         return mE > 1023 ? EE * Math.pow(2, 1023) * Math.pow(2, mE - 1023) : mE < -1074 ? EE * Math.pow(2, -1074) * Math.pow(2, mE + 1074) : EE * Math.pow(2, mE)
+       }(1, OE - 136), EE[pE + 0] = mE * OE, EE[pE + 1] = XE * OE, EE[pE + 2] = uE * OE) : (EE[pE + 0] = 0, EE[pE + 1] = 0, EE[pE + 2] = 0)
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L73-L85` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L84-L86) · [Before (L73-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L73-L85)

```diff
-       const jk = null === Rk || void 0 === Rk ? void 0 : Rk.find((kk => {
-         let {
-           brand: Rk
-         } = kk;
-         return "Chromium" === Rk
-       }));
-       if (void 0 !== jk) {
-         const kk = Number.parseInt(jk.version, 10);
-         return Number.isFinite(kk) ? kk : null
-       }
-       if (/\b(Firefox|FxiOS|Edge)\//.test(kk)) return null;
-       const rk = /\bChrome\/(\d+)/.exec(kk);
-       return null === rk ? null : Number.parseInt(rk[1], 10)
+       let XE, uE = "";
+       for (let OE = mE; OE < EE.length - mE && (XE = String.fromCharCode(EE[OE]), "\n" != XE); OE++) uE += XE;
+       return uE
```

#### 6. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L88-L91` → after: `L89-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L89-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L89-L109) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L88-L91)

```diff
-     function Ik() {
-       var kk;
-       const Rk = (0, ck.p)();
-       return "windows" === (0, wk.getOperatingSystem)() ? null === Rk ? null : (0, Qk.t)(Rk) : (0, Qk.p)(null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.vendor) && void 0 !== kk ? kk : "")
+     function UE(EE) {
+       let mE = lE(EE, 0);
+       if ("#" != mE[0] || "?" != mE[1]) throw "Bad HDR Format.";
+       let XE = !1,
+         uE = !1,
+         OE = 0;
+       do {
+         OE += mE.length + 1, mE = lE(EE, OE), "FORMAT=32-bit_rle_rgbe" == mE ? uE = !0 : 0 == mE.length && (XE = !0)
+       } while (!XE);
+       if (!uE) throw "HDR Bad header format, unsupported FORMAT";
+       OE += mE.length + 1, mE = lE(EE, OE);
+       const pE = /^-Y (.*) \+X (.*)$/g.exec(mE);
+       if (!pE || pE.length < 3) throw "HDR Bad header format, no size";
+       const UE = parseInt(pE[2]),
+         DE = parseInt(pE[1]);
+       if (UE < 8 || UE > 32767) throw "HDR Bad header format, unsupported size";
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L95-L128` → after: `L112-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L112-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L112-L134) · [Before (L95-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L95-L128)

```diff
-     function lk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, Gk.X)(),
-           heldBack: () => Ck.e,
-           os: wk.getOperatingSystem,
-           chromiumMajor: () => {
-             var kk;
-             const Rk = null === (kk = navigator.userAgentData) || void 0 === kk ? void 0 : kk.brands;
-             return Bk(navigator.userAgent, Rk)
-           },
-           stored: kk => Uk.k.getItem(kk),
-           oldIntelSeen: yk.t,
-           gpuClass: Ik,
-           androidApp: () => "mobileAndroid" === Tk.siteUsed,
-           gpuNames: ck.p
-         },
- ... (18 more removed lines; see GitHub link above)
+     function DE(EE, mE) {
+       return function(EE, mE) {
+         let XE = mE.height;
+         const uE = mE.width;
+         let OE, lE, UE, DE, CE, IE, cE, LE, ME = mE.dataPosition;
+         const eE = new ArrayBuffer(4 * uE),
+           AE = new Uint8Array(eE),
+           PE = new ArrayBuffer(mE.width * mE.height * 4 * 3),
+           oE = new Float32Array(PE);
+         for (; XE > 0;) {
+           if (OE = EE[ME++], lE = EE[ME++], UE = EE[ME++], DE = EE[ME++], 2 != OE || 2 != lE || 128 & UE || mE.width < 8 || mE.width > 32767) return qE(EE, mE);
+           if ((UE << 8 | DE) != uE) throw "HDR Bad header format, wrong scan line width";
+           for (IE = 0, LE = 0; LE < 4; LE++)
+             for (cE = (LE + 1) * uE; IE < cE;)
+               if (OE = EE[ME++], lE = EE[ME++], OE > 128) {
+                 if (CE = OE - 128, 0 == CE || CE > cE - IE) throw "HDR Bad Format, bad scanline data (run)";
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L130-L132` → after: `L136-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L136-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L136-L148) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L130-L132)

```diff
-         if ("unknown" === Rk) return Rk;
-         if (null !== Rk) return Lk[Rk];
-         Uk.k.removeItem(rk.wc), (0, Ek.b)()
+         return oE
+       }(EE, mE)
+     }
+ 
+     function qE(EE, mE) {
+       let XE = mE.height;
+       const uE = mE.width;
+       let OE, lE, UE, DE, qE, CE = mE.dataPosition;
+       const IE = new ArrayBuffer(mE.width * mE.height * 4 * 3),
+         cE = new Float32Array(IE);
+       for (; XE > 0;) {
+         for (qE = 0; qE < mE.width; qE++) OE = EE[CE++], lE = EE[CE++], UE = EE[CE++], DE = EE[CE++], pE(cE, OE, lE, UE, DE, (mE.height - XE) * uE * 3 + 3 * qE);
+         XE--
```

#### 9. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L134-L138` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L150) · [Before (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L134-L138)

```diff
-       const Qk = {
-         at: Rk,
-         reset: Yk
-       };
-       return Uk.k.setItem(rk.Bc, Qk), Yk ? "reset" : null
+       return cE
```

#### 10. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L140-L154` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/367.js#L152-L171) · [Before (L140-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/367.js#L140-L154)

```diff
-     const Sk = 2e4;
-     let qk = !1;
- 
-     function nk() {
-       qk || (qk = !0, setTimeout((() => {
-         try {
-           const kk = lk();
-           null !== kk && (0, Yk.c)({
-             id: "device.webgpu_off_reset",
-             value: kk
-           })
-         } catch (kk) {
-           console.error("The WebGPU setting's off reset failed", kk)
-         }
-       }), Sk))
+     OE.FACE_LEFT = [new uE.s(-1, -1, -1), new uE.s(1, -1, -1), new uE.s(-1, 1, -1), new uE.s(1, 1, -1)], OE.FACE_RIGHT = [new uE.s(1, -1, 1), new uE.s(-1, -1, 1), new uE.s(1, 1, 1), new uE.s(-1, 1, 1)], OE.FACE_FRONT = [new uE.s(1, -1, -1), new uE.s(1, -1, 1), new uE.s(1, 1, -1), … [truncated]
+     class CE {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(EE, mE, XE) {
+         const uE = new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength),
+           OE = UE(uE),
+           pE = DE(uE, OE),
+           lE = OE.width * OE.height,
+           qE = new Float32Array(4 * lE);
+         for (let UE = 0; UE < lE; UE += 1) qE[4 * UE] = pE[3 * UE], qE[4 * UE + 1] = pE[3 * UE + 1], qE[4 * UE + 2] = pE[3 * UE + 2], qE[4 * UE + 3] = 1;
+         XE(OE.width, OE.height, mE.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L4)

```diff
-   55285: (kk, Rk, jk) => {
+   54475: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L6)

```diff
-       default: () => Yr
+       _KTXTextureLoader: () => eE
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L59` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L8-L38) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L8-L59)

```diff
-     var rk = jk(55291),
-       Yk = jk(55339),
-       Qk = jk(55345),
-       wk = jk(76),
-       Tk = jk(94),
-       ck = jk(55367),
-       yk = jk(55370),
-       Uk = jk(7769),
-       Ak = jk(55375),
-       Ck = jk(2571),
-       Ek = jk(55382),
-       Gk = jk(55397),
-       Lk = jk.n(Gk),
-       Dk = jk(55354),
-       bk = jk(55362),
-       Bk = jk(1982),
- ... (36 more removed lines; see GitHub link above)
+     var uE = XE(42898);
+     class OE {
+       constructor(EE, mE) {
+         if (this.data = EE, this.isInvalid = !1, !OE.IsValid(EE)) return this.isInvalid = !0, void uE.d.Error("texture missing KTX identifier");
+         const XE = Uint32Array.BYTES_PER_ELEMENT,
+           pE = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * XE),
+           lE = 67305985 === pE.getUint32(0, !0);
+         return this.glType = pE.getUint32(1 * XE, lE), this.glTypeSize = pE.getUint32(2 * XE, lE), this.glFormat = pE.getUint32(3 * XE, lE), this.glInternalFormat = pE.getUint32(4 * XE, lE), this.glBaseInternalFormat = pE.getUint32(5 * XE, lE), this.pixelWidth = pE.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(EE, mE) {
+         switch (this.loadType) {
+           case OE.COMPRESSED_2D:
+             this._upload2DCompressedLevels(EE, mE);
+           case OE.TEX_2D:
+           case OE.COMPRESSED_3D:
+           case OE.TEX_3D:
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L66-L97` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L41-L44) · [Before (L66-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L66-L97)

```diff
-       get estimatedHeight() {
-         return -1
-       }
-       ignoreEvent() {
-         return !0
-       }
-     }
- 
-     function hk(kk, Rk) {
-       const jk = [],
-         rk = [];
-       for (const [, wk] of kk) {
-         const kk = Rk - wk.lastMoved < Vk;
-         if (jk.push({
-             pos: wk.head,
-             decoration: zk.c.widget({
- ... (16 more removed lines; see GitHub link above)
+       static IsValid(EE) {
+         if (EE.byteLength >= 12) {
+           const mE = new Uint8Array(EE.buffer, EE.byteOffset, 12);
+           if (171 === mE[0] && 75 === mE[1] && 84 === mE[2] && 88 === mE[3] && 32 === mE[4] && 49 === mE[5] && 49 === mE[6] && 187 === mE[7] && 13 === mE[8] && 10 === mE[9] && 26 === mE[10] && 10 === mE[11]) return !0
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L118-L284` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L49-L55) · [Before (L118-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L118-L284)

```diff
-     const gk = pk.H.define({
-       create: () => ({
-         cursors: new Map,
-         VR: zk.c.none
-       }),
-       update(kk, Rk) {
-         let jk = kk.cursors,
-           rk = !1;
-         if (Rk.docChanged) {
-           const kk = new Map;
-           for (const [rk, Yk] of jk) kk.set(rk, {
-             ...Yk,
-             anchor: Rk.changes.mapPos(Yk.anchor, 1),
-             head: Rk.changes.mapPos(Yk.head, 1)
-           });
-           jk = kk, rk = !0
- ... (151 more removed lines; see GitHub link above)
+     OE.HEADER_LEN = 64, OE.COMPRESSED_2D = 0, OE.COMPRESSED_3D = 1, OE.TEX_2D = 2, OE.TEX_3D = 3;
+     class pE {
+       constructor(EE) {
+         this._pendingActions = new Array, this._workerInfos = EE.map((EE => ({
+           workerPromise: Promise.resolve(EE),
+           idle: !0
+         })))
```

#### 6. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L286-L341` → after: `L57-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L57-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L57-L76) · [Before (L286-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L286-L341)

```diff
-     }
-     var TR = jk(5378),
-       cR = jk(1528);
- 
-     function yR(kk, Rk) {
-       const {
-         t: jk
-       } = (0, cR.D)();
-       (0, qk.e)("CodeEditorInsertText", (rk => {
-         let {
-           text: Yk,
-           focus: Qk
-         } = rk;
-         const wk = kk.current,
-           Tk = null !== wk && void 0 !== wk && wk.dom.isConnected ? function(kk, Rk) {
-             if (!RR(kk)) return null;
- ... (40 more removed lines; see GitHub link above)
+       dispose() {
+         for (const EE of this._workerInfos) EE.workerPromise.then((EE => {
+           EE.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(EE) {
+         this._executeOnIdleWorker(EE) || this._pendingActions.push(EE)
+       }
+       _executeOnIdleWorker(EE) {
+         for (const mE of this._workerInfos)
+           if (mE.idle) return this._execute(mE, EE), !0;
+         return !1
+       }
+       _execute(EE, mE) {
+         EE.idle = !1, EE.workerPromise.then((XE => {
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L364-L376` → after: `L80-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L80-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L80-L105) · [Before (L364-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L364-L376)

```diff
- 
-     function LR(kk) {
-       return kk < 10 ? Math.round(10 * kk) / 10 : kk < 1e3 ? Math.round(kk) : 100 * Math.round(kk / 100)
-     }
- 
-     function DR(kk) {
-       const Rk = Math.floor(kk / 1e3);
-       return Rk < 60 ? {
-         unit: "s",
-         count: Rk
-       } : {
-         unit: "min",
-         count: Math.floor(Rk / 60)
+     class lE extends pE {
+       constructor(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lE.DefaultOptions;
+         super([]), this._maxWorkers = EE, this._createWorkerAsync = mE, this._options = XE
+       }
+       push(EE) {
+         if (!this._executeOnIdleWorker(EE))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const mE = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(mE), this._execute(mE, EE)
+           } else this._pendingActions.push(EE)
+       }
+       _execute(EE, mE) {
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L379-L423` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L108-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L108-L111) · [Before (L379-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L379-L423)

```diff
-     var bR = jk(9508),
-       BR = jk(1583);
- 
-     function IR(kk, Rk) {
-       return (0, cR.v)(BR.i.get().getCurrentLanguageCode(), kk, Rk)
-     }
- 
-     function dR() {
-       return BR.i.get().getCurrentLanguageCode() === BR.e.ENGLISH ? bR.r : new Map
-     }
- 
-     function lR(kk, Rk) {
-       let {
-         agoMs: jk
-       } = kk;
-       if (null === jk || jk < 1e3) return Rk("codeEditorWhatRan:justNow");
- ... (29 more removed lines; see GitHub link above)
+     lE.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     };
+     var UE, DE, qE, CE = XE(43166);
```

#### 9. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L426-L474` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L114-L115) · [Before (L426-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L426-L474)

```diff
-       let jk;
-       return "waiting" === kk.state ? Rk("codeEditorWhatRan:notYet") : (jk = "running" === kk.state ? Rk("codeEditorWhatRan:running", {
-         count: String(GR(kk.perSecond))
-       }) : 1 === kk.runs ? Rk("codeEditorWhatRan:ranOnce", {
-         ago: lR(kk, Rk)
-       }) : Rk("codeEditorWhatRan:ranTimes", {
-         count: String(kk.runs),
-         ago: lR(kk, Rk)
-       }), jk = Rk("codeEditorWhatRan:withTotal", {
-         label: jk,
-         total: qR(kk, Rk)
-       }), kk.errors > 0 ? Rk("codeEditorWhatRan:withErrors", {
-         label: jk,
-         errors: SR(kk, Rk)
-       }) : jk)
-     }
- ... (33 more removed lines; see GitHub link above)
+       const XE = mE?.jsDecoderModule || KTX2DECODER;
+       EE && (EE.wasmBaseUrl && (XE.Transcoder.WasmBaseUrl = EE.wasmBaseUrl), EE.wasmUASTCToASTC && (XE.LiteTranscoder_UASTC_ASTC.WasmModuleURL = EE.wasmUASTCToASTC), EE.wasmUASTCToBC7 && (XE.LiteTranscoder_UASTC_BC7.WasmModuleURL = EE.wasmUASTCToBC7), EE.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L478-L514` → after: `L119-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L119-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L119-L130) · [Before (L478-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L478-L514)

```diff
-       var Rk;
-       let {
-         source: jk,
-         now: rk
-       } = kk;
-       const {
-         activity: Yk,
-         runs: Qk
-       } = jk.getState();
-       return null === Yk || "notStarted" === (null === (Rk = (0, UR.h)(Qk)) || void 0 === Rk ? void 0 : Rk.verdict) ? null : function(kk, Rk) {
-         const jk = Math.max(1, kk.windowMs / 1e3);
-         return kk.callbacks.filter((kk => {
-           let {
-             callback: Rk
-           } = kk;
-           return Rk !== CR.i
- ... (21 more removed lines; see GitHub link above)
+       let mE;
+       "undefined" === typeof EE && "undefined" !== typeof KTX2DECODER && (EE = KTX2DECODER), onmessage = XE => {
+         if (XE.data) switch (XE.data.action) {
+           case "init": {
+             const uE = XE.data.urls;
+             uE && (uE.jsDecoderModule && "undefined" === typeof EE && (importScripts(uE.jsDecoderModule), EE = KTX2DECODER), IE(uE)), XE.data.wasmBinaries && IE(void 0, {
+               ...XE.data.wasmBinaries,
+               jsDecoderModule: EE
+             }), mE = new EE.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
```

#### 11. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L516-L539` → after: `L132-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L132-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L132-L153) · [Before (L516-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L516-L539)

```diff
-         }))
-       }(Yk, rk())
-     }
- 
-     function oR(kk) {
-       return zk.m.fromClass(class {
-         constructor(Rk) {
-           this.view = Rk, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = HR(Rk.state.field(FR)), this.unsubscribe = kk.source.subscribe((() => {
-             this.refresh()
-           })), this.clock = window.setInterval((() => {
-             this.refresh()
-           }), aR)
-         }
-         refresh() {
-           let Rk = ZR(kk);
-           const jk = this.view.state.field(FR);
- ... (8 more removed lines; see GitHub link above)
+           case "setDefaultDecoderOptions":
+             EE.KTX2Decoder.DefaultDecoderOptions = XE.data.options;
+             break;
+           case "decode":
+             mE.decode(XE.data.data, XE.data.caps, XE.data.options).then((EE => {
+               const mE = [];
+               for (let XE = 0; XE < EE.mipmaps.length; ++XE) {
+                 const uE = EE.mipmaps[XE];
+                 uE && uE.data && mE.push(uE.data.buffer)
+               }
+               postMessage({
+                 action: "decoded",
+                 success: !0,
+                 decodedData: EE
+               }, mE)
+             })).catch((EE => {
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L562-L566` → after: `L156-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L156-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L156-L204) · [Before (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L562-L566)

```diff
-       toDOM() {
-         const kk = document.createElement("div");
-         kk.className = "WhatRanWaitingBox";
-         const Rk = document.createElement("strong");
-         return Rk.textContent = this.title, kk.append(Rk, ` ${this.text}`), kk
+     }! function(EE) {
+       EE[EE.ETC1S = 0] = "ETC1S", EE[EE.UASTC4x4 = 1] = "UASTC4x4", EE[EE.RGBA32 = 2] = "RGBA32"
+     }(UE || (UE = {})),
+     function(EE) {
+       EE[EE.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", EE[EE.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", EE[EE.BC7_RGBA = 1] = "BC7_RGBA", EE[EE.BC3_RGBA = 2] = "BC3_RGBA", EE[EE.BC1_RGB = 3] = "BC1_RGB", EE[EE.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", EE[EE.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(DE || (DE = {})),
+     function(EE) {
+       EE[EE.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", EE[EE.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", EE[EE.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", EE[EE.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
+     }(qE || (qE = {}));
+     class LE {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
+       }
+       static _Initialize(EE) {
+         if (LE._WorkerPoolPromise || LE._DecoderModulePromise) return;
+         const mE = {
+ ... (33 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L568-L593` → after: `L206-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L206-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L206-L255) · [Before (L568-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L568-L593)

```diff
-     }
- 
-     function xR(kk) {
-       let {
-         state: Rk,
-         fresh: jk,
-         errors: rk
-       } = kk;
-       return `WhatRan-${Rk}${jk?" WhatRanFresh":""}${rk>0?" WhatRanErrors":""}`
-     }
- 
-     function JR(kk, Rk) {
-       let {
-         translate: jk,
-         plainWords: rk
-       } = Rk;
- ... (10 more removed lines; see GitHub link above)
+       constructor(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LE.DefaultNumWorkers;
+         this._engine = EE;
+         const XE = "object" === typeof mE && mE.workerPool || LE.WorkerPool;
+         if (XE) LE._WorkerPoolPromise = Promise.resolve(XE);
+         else {
+           "object" === typeof mE ? LE._KTX2DecoderModule = mE?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (LE._KTX2DecoderModule = KTX2DECODER);
+           const EE = "number" === typeof mE ? mE : mE.numWorkers ?? LE.DefaultNumWorkers;
+           LE._Initialize(EE)
+         }
+       }
+       async _uploadAsync(EE, mE, XE) {
+         const uE = await this._decodeAsync(EE, XE);
+         this._createTexture(uE, mE, XE)
+       }
+       async _decodeAsync(EE, mE) {
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L595-L627` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L257-L267) · [Before (L595-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L595-L627)

```diff
-         of
-         function(kk, Rk, jk) {
-           const rk = new Map;
-           for (let Yk = kk.topNode.firstChild; null !== Yk; Yk = Yk.nextSibling)
-             for (const kk of AR(Yk, Rk)) {
-               const Qk = Rk(kk.from, kk.to);
-               jk.has(Qk) && (rk.delete(Qk), rk.set(Qk, {
-                 callback: Qk,
-                 from: Yk.from,
-                 to: Yk.to
-               }))
-             }
-           return [...rk.values()]
-         }((0, vk.eb)(kk), wk, new Set(Qk.keys()))) {
-         const Rk = Qk.get(yk),
-           rk = xR(Rk),
- ... (17 more removed lines; see GitHub link above)
+         if (LE._DecoderModulePromise) {
+           const uE = await LE._DecoderModulePromise;
+           return LE.DefaultDecoderOptions.isDirty && (LE._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = LE.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((OE, pE) => {
+             uE.decode(EE, XE, mE).then((EE => {
+               OE(EE)
+             })).catch((EE => {
+               pE({
+                 message: EE
+               })
+             }))
+           }))
```

#### 15. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L630-L718` → after: `L271-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L271-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L271-L286) · [Before (L630-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L630-L718)

```diff
-       return zk.c.set(ck, !0)
-     }
- 
-     function NR(kk) {
-       return pk.H.define({
-         create: Rk => JR(Rk, kk),
-         update: (Rk, jk) => jk.state.field(FR) !== jk.startState.field(FR, !1) || jk.docChanged || (0, vk.eb)(jk.state) !== (0, vk.eb)(jk.startState) ? JR(jk.state, kk) : Rk,
-         provide: kk => zk.h.VR.from(kk)
-       })
-     }
-     var vR = jk(55336);
-     const fR = "#e45649",
-       iR = "#383a42",
-       VR = "#696c77",
-       sR = "#986801",
-       uR = "#e5e5e6",
- ... (73 more removed lines; see GitHub link above)
+       _createTexture(EE, mE, XE) {
+         if ((EE.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, mE), XE && (XE.transcodedFormat = EE.transcodedFormat, XE.isInGammaSpace = EE.isInGammaSpace, XE.hasAlpha = EE.hasAlpha, XE.transcoderName = EE.transcoderName);
+         let uE = !0;
+         switch (EE.transcodedFormat) {
+           case 32856:
+             mE.type = 0, mE.format = 5;
+             break;
+           case 33321:
+             mE.type = 0, mE.format = 6;
+             break;
+           case 33323:
+             mE.type = 0, mE.format = 7;
+             break;
+           default:
+             mE.format = EE.transcodedFormat, uE = !1
```

#### 16. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L720-L782` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L288-L292) · [Before (L720-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L720-L782)

```diff
-       }, {
-         dark: !1
-       }),
-       eR = vk.d.define([{
-         tag: vR.k.keyword,
-         color: "#a626a4"
-       }, {
-         tag: [vR.k.name, vR.k.deleted, vR.k.character, vR.k.propertyName, vR.k.macroName],
-         color: fR
-       }, {
-         tag: [vR.k.function(vR.k.variableName), vR.k.labelName],
-         color: "#4078f2"
-       }, {
-         tag: [vR.k.color, vR.k.constant(vR.k.name), vR.k.standard(vR.k.name)],
-         color: sR
-       }, {
- ... (47 more removed lines; see GitHub link above)
+         if (mE._gammaSpace = EE.isInGammaSpace, mE.generateMipMaps = EE.mipmaps.length > 1, mE.width = EE.mipmaps[0].width, mE.height = EE.mipmaps[0].height, EE.errors) throw new Error("KTX2 container - could not transcode the data. " + EE.errors);
+         for (let OE = 0; OE < EE.mipmaps.length; ++OE) {
+           const XE = EE.mipmaps[OE];
+           if (!XE || !XE.data) throw new Error("KTX2 container - could not transcode one of the image");
+           uE ? (mE.width = XE.width, mE.height = XE.height, this._engine._uploadDataToTextureDirectly(mE, XE.data, 0, OE, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(mE, EE.transcodedFormat, XE.width, XE.height, XE.data, 0, OE)
```

#### 17. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L784-L850` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L294-L299) · [Before (L784-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L784-L850)

```diff
-       }),
-       jj = [{
-         action: "explain",
-         label: "Explain this"
-       }, {
-         action: "fix",
-         label: "Fix this"
-       }, {
-         action: "change",
-         label: "Change this\u2026"
-       }];
- 
-     function rj(kk, Rk) {
-       return [Rj, Qk.r.fromClass(class {
-         constructor(kk) {
-           this.view = kk, this.onDown = kk => {
- ... (51 more removed lines; see GitHub link above)
+         mE._extension = ".ktx2", mE.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(EE) {
+         if (EE.byteLength >= 12) {
+           const mE = new Uint8Array(EE.buffer, EE.byteOffset, 12);
+           if (171 === mE[0] && 75 === mE[1] && 84 === mE[2] && 88 === mE[3] && 32 === mE[4] && 50 === mE[5] && 48 === mE[6] && 187 === mE[7] && 13 === mE[8] && 10 === mE[9] && 26 === mE[10] && 10 === mE[11]) return !0
```

#### 18. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L852-L877` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L301) · [Before (L852-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L852-L877)

```diff
-       }(jk, kk, Rk)))]
-     }
-     var Yj = jk(42494);
-     const Qj = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
-       wj = {
-         n: "\n",
-         t: "\t",
-         r: "\r"
-       };
- 
-     function Tj(kk, Rk) {
-       const jk = kk[Rk];
-       let rk = "",
-         Yk = !1,
-         Qk = Rk + 1;
-       for (; Qk < kk.length && kk[Qk] !== jk && ("`" === jk || "\n" !== kk[Qk]);)
- ... (10 more removed lines; see GitHub link above)
+         return !1
```

#### 19. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L882-L919` → after: `L306-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L306-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L306-L365) · [Before (L882-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L882-L919)

```diff
-       const Rk = [],
-         jk = new Map,
-         rk = [];
-       let Yk = 1,
-         Qk = 0;
-       for (; Qk < kk.length;) {
-         const Tk = kk[Qk];
-         if ("\n" === Tk) Yk++, Qk++;
-         else if ("/" === Tk && "/" === kk[Qk + 1]) Qk = kk.indexOf("\n", Qk), Qk = -1 === Qk ? kk.length : Qk;
-         else if ("/" === Tk && "*" === kk[Qk + 1]) {
-           const Rk = kk.indexOf("*/", Qk + 2),
-             jk = -1 === Rk ? kk.length : Rk + 2;
-           Yk += kk.slice(Qk, jk).split("\n").length - 1, Qk = jk
-         } else if ("'" === Tk || '"' === Tk || "`" === Tk) {
-           const {
-             end: Rk
- ... (22 more removed lines; see GitHub link above)
+       switch (EE) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+         case 37841:
+ ... (44 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L921-L924` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L367-L368) · [Before (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L921-L924)

```diff
-       return {
-         code: kk,
-         logCalls: Rk,
-         closingBrace: jk
+       get isDirty() {
+         return this._isDirty
```

#### 21. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L926-L939` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L370-L371) · [Before (L926-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L926-L939)

```diff
-     }
- 
-     function yj(kk, Rk) {
-       const jk = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${rk=Rk,rk.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
-       var rk;
-       const Yk = [...kk.matchAll(jk)];
-       if (1 !== Yk.length) return;
-       const {
-         index: Qk
-       } = Yk[0];
-       return {
-         line: kk.slice(0, Qk).split("\n").length,
-         index: Qk,
-         end: Qk + Yk[0][0].length
+       get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
+         return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
```

#### 22. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L941-L964` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L373-L374) · [Before (L941-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L941-L964)

```diff
-     }
- 
-     function Uj(kk, Rk) {
-       var jk;
-       return null === (jk = yj(kk, Rk)) || void 0 === jk ? void 0 : jk.line
-     }
- 
-     function Aj(kk, Rk) {
-       const jk = yj(kk.code, Rk);
-       if (!jk) return;
-       const rk = kk.code.indexOf("\n", kk.code.indexOf("\n", jk.end) + 1),
-         Yk = -1 === rk ? kk.code.length : rk;
-       for (const [Qk, wk] of kk.closingBrace)
-         if (Qk >= jk.end && Qk < Yk) return {
-           from: Qk,
-           to: wk
- ... (8 more removed lines; see GitHub link above)
+       set useRGBAIfASTCBC7NotAvailableWhenUASTC(EE) {
+         this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== EE && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = EE, this._isDirty = !0)
```

#### 23. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L966-L1000` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L376-L377) · [Before (L966-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L966-L1000)

```diff
-       if (jk !== CR.i && !Yk.has(jk)) return;
-       const Qk = kk.logCalls.filter((kk => {
-         if (null !== kk.literal && !Rk.startsWith(`"${kk.literal}`)) return !1;
-         for (const [Rk, rk] of Yk)
-           if (Rk !== jk && kk.pos > rk.from && kk.pos < rk.to) return !1;
-         return !0
-       }));
-       return 1 === Qk.length ? Qk[0].line : void 0
-     }
- 
-     function Ej(kk) {
-       var Rk;
-       const jk = kk.runs.at(-1);
-       return "pending" === (null === jk || void 0 === jk ? void 0 : jk.verdict) ? null : null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.id) && void 0 !== Rk ? Rk : 0
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
+         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
```

#### 24. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1002-L1044` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L379-L380) · [Before (L1002-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1002-L1044)

```diff
-     }
- 
-     function Dj(kk) {
-       return ("error" === kk.kind ? 2 : 0) + ("line" === kk.anchor ? 1 : 0)
-     }
- 
-     function bj(kk, Rk, jk, rk) {
-       var Yk;
-       const Qk = kk.runs.at(-1),
-         wk = null !== (Yk = null === Qk || void 0 === Qk ? void 0 : Qk.callbacks) && void 0 !== Yk ? Yk : [],
-         Tk = new Map,
-         ck = kk => {
-           const Rk = Tk.get(kk.line);
-           Tk.set(kk.line, Rk ? function(kk, Rk) {
-             const [jk, rk] = Dj(Rk) > Dj(kk) || Dj(Rk) === Dj(kk) && Rk.lastAt >= kk.lastAt ? [Rk, kk] : [kk, Rk];
-             return {
- ... (27 more removed lines; see GitHub link above)
+       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(EE) {
+         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== EE && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = EE, this._isDirty = !0)
```

#### 25. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1046-L1065` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L382-L383) · [Before (L1046-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1046-L1065)

```diff
-       return [...Tk.values()].sort(((kk, Rk) => kk.line - Rk.line))
-     }
- 
-     function Bj(kk, Rk) {
-       return (0, cR.v)(BR.i.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${kk}`, Rk)
-     }
- 
-     function Ij(kk, Rk, jk) {
-       const rk = document.createElement(kk);
-       return rk.className = Rk, jk.appendChild(rk), rk
-     }
-     class dj {
-       constructor(kk) {
-         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
-         const Rk = Ij("div", "cm-codeNotePopoverHeader", this.dom);
-         this.title = Ij("strong", "cm-codeNotePopoverTitle", Rk);
- ... (4 more removed lines; see GitHub link above)
+       get forceRGBA() {
+         return this._forceRGBA
```

#### 26. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1067-L1076` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L385-L386) · [Before (L1067-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1067-L1076)

```diff
-       show(kk) {
-         var Rk;
-         const jk = "error" === kk.kind;
-         this.dom.classList.toggle("cm-codeNotePopoverError", jk), this.title.textContent = jk ? kk.text : Bj("logTitle"), this.value.hidden = jk, this.value.textContent = jk ? "" : kk.text, this.count.hidden = kk.count < 2, this.count.textContent = Bj(jk ? "happened" : "printed", … [truncated]
-           count: String(kk.count)
-         }), this.where.textContent = Bj(function(kk) {
-           return "log" === kk.kind ? "whereLog" : "callback" === kk.anchor ? "whereCallback" : kk.emptyValue ? "whereEmpty" : "whereLine"
-         }(kk), {
-           callback: null !== (Rk = kk.callback) && void 0 !== Rk ? Rk : ""
-         }), this.stale.hidden = !kk.stale, this.raw.hidden = !jk || kk.raw === kk.text, this.rawText.textContent = kk.raw
+       set forceRGBA(EE) {
+         this._forceRGBA !== EE && (this._forceRGBA = EE, this._isDirty = !0)
```

#### 27. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1078-L1121` → after: `L388-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L388-L389) · [Before (L1078-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1078-L1121)

```diff
-     }
-     const lj = 3,
-       Sj = 250,
-       qj = new WeakMap,
-       nj = pk.F.define(),
-       Kj = pk.F.define();
- 
-     function aj(kk, Rk, jk) {
-       return Rk.notes.flatMap((rk => {
-         const Yk = function(kk, Rk, jk) {
-           if (jk < 1 || jk > kk.lines) return null;
-           const {
-             from: rk,
-             to: Yk
-           } = kk.line(jk);
-           return {
- ... (28 more removed lines; see GitHub link above)
+       get forceR8() {
+         return this._forceR8
```

#### 28. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1123-L1125` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L391-L392) · [Before (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1123-L1125)

```diff
-       eq(kk) {
-         const [Rk, jk] = [this.note, kk.note];
-         return Rk.line === jk.line && Rk.kind === jk.kind && Rk.anchor === jk.anchor && Rk.text === jk.text && Rk.count === jk.count && Rk.stale === jk.stale
+       set forceR8(EE) {
+         this._forceR8 !== EE && (this._forceR8 = EE, this._isDirty = !0)
```

#### 29. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1127-L1143` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L394-L395) · [Before (L1127-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1127-L1143)

```diff
-       toDOM() {
-         const {
-           note: kk
-         } = this, Rk = document.createElement("span");
-         Rk.className = `cm-codeNoteChip cm-codeNote-${kk.kind}`, Rk.classList.toggle("cm-codeNoteSomewhere", "callback" === kk.anchor), Rk.classList.toggle("cm-codeNoteStale", kk.stale), Rk.setAttribute("role", "button"), Rk.title = kk.text;
-         const jk = document.createElement("span");
-         if (jk.className = "cm-codeNoteChipText", jk.textContent = function(kk) {
-             return "log" === kk.kind ? kk.text : (0, Yj.c)(kk.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
-           }(kk), Rk.appendChild(jk), kk.count > 1) {
-           const jk = document.createElement("span");
-           jk.className = "cm-codeNoteChipCount", jk.textContent = `\xd7${kk.count}`, Rk.appendChild(jk)
-         }
-         return Rk.addEventListener("mousedown", (kk => {
-           kk.preventDefault()
-         })), Rk.addEventListener("click", (() => {
-           this.toggle(kk.line)
- ... (1 more removed lines; see GitHub link above)
+       get forceRG8() {
+         return this._forceRG8
```

#### 30. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1145-L1148` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L397-L398) · [Before (L1145-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1145-L1148)

```diff
-     }
-     class Fj extends zk.l {
-       constructor(kk) {
-         super(), this.note = kk
+       set forceRG8(EE) {
+         this._forceRG8 !== EE && (this._forceRG8 = EE, this._isDirty = !0)
```

#### 31. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1150-L1152` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L400-L401) · [Before (L1150-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1150-L1152)

```diff
-       eq(kk) {
-         var Rk, jk, rk, Yk, Qk, wk;
-         return (null === (Rk = this.note) || void 0 === Rk ? void 0 : Rk.kind) === (null === (jk = kk.note) || void 0 === jk ? void 0 : jk.kind) && (null === (rk = this.note) || void 0 === rk ? void 0 : rk.anchor) === (null === (Yk = kk.note) || void 0 === Yk ? void 0 : Yk.anchor … [truncated]
+       get bypassTranscoders() {
+         return this._bypassTranscoders
```

#### 32. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1154-L1159` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L403-L404) · [Before (L1154-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1154-L1159)

```diff
-       toDOM() {
-         const kk = document.createElement("span"),
-           {
-             note: Rk
-           } = this;
-         return kk.className = Rk ? `cm-codeNoteDot cm-codeNote-${Rk.kind}` : "cm-codeNoteDot", kk.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === Rk || void 0 === Rk ? void 0 : Rk.anchor)), kk.classList.toggle("cm-codeNoteStale", !0 === (null === Rk || void 0 == … [truncated]
+       set bypassTranscoders(EE) {
+         this._bypassTranscoders !== EE && (this._bypassTranscoders = EE, this._isDirty = !0)
```

#### 33. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1161-L1258` → after: `L406-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L406-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L406-L416) · [Before (L1161-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1161-L1258)

```diff
-     }
- 
-     function Hj(kk, Rk, jk) {
-       var rk;
-       if (!Rk.errors && !Rk.logs) return [];
-       const Yk = null !== (rk = qj.get(jk)) && void 0 !== rk ? rk : new Map;
-       qj.set(jk, Yk);
-       const Qk = pk.H.define({
-           create(rk) {
-             const Qk = jk.getState(),
-               wk = Ej(Qk),
-               Tk = Yk.get(kk),
-               ck = {
-                 ran: rk.doc,
-                 changes: pk.ChangeSet.empty(rk.doc.length),
-                 lostEdits: !1
- ... (82 more removed lines; see GitHub link above)
+       _getKTX2DecoderOptions() {
+         if (!this._isDirty) return this._ktx2DecoderOptions;
+         this._isDirty = !1;
+         const EE = {};
+         return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (EE.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (EE.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (EE.forceR8 = this._force … [truncated]
+           UASTC: {
+             transcodeFormat: [DE.BC1_RGB, DE.BC3_RGBA],
+             yes: {
+               transcodeFormat: DE.RGBA32,
+               engineFormat: 32856,
+               roundToMultiple4: !1
```

#### 34. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1261-L1428` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L419) · [Before (L1261-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1261-L1428)

```diff
-         }, wk.set(kk, Rk)), Rk
-       }
-       const ck = zk.m.fromClass(class {
-         constructor(kk) {
-           this.view = kk, this.VR = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = kk => {
-             const Rk = this.view.state.field(Qk).openLine;
-             this.view.dispatch({
-               effects: Kj.of(Rk === kk ? null : kk)
-             })
-           }, this.VR = this.chips(), this.unsubscribe = jk.subscribe((() => {
-             this.schedule()
-           }))
-         }
-         update(Rk) {
-           const jk = Rk.state.field(Qk);
-           (Rk.docChanged || Rk.viewportChanged || Rk.startState.field(Qk) !== jk) && (this.VR = this.chips()), Rk.docChanged && this.schedule(), Yk.set(kk, jk)
- ... (152 more removed lines; see GitHub link above)
+         }), this._ktx2DecoderOptions = EE, EE
```

#### 35. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1433-L1618` → after: `L424-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L424-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/368.js#L424-L450) · [Before (L1433-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/368.js#L1433-L1618)

```diff
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((kk => {
-           for (const rk of kk) {
-             var Rk, jk;
-             if (rk.isIntersecting) null === (Rk = this.observer) || void 0 === Rk || Rk.unobserve(rk.target), null === (jk = this.callbacks.get(rk.target)) || void 0 === jk || jk()
-           }
-         })), this.whenVisible = (kk, Rk) => {
-           this.observer ? (this.callbacks.set(kk, Rk), this.observer.observe(kk)) : Rk()
-         }
-       }
-       disconnect() {
-         var kk;
-         null === (kk = this.observer) || void 0 === kk || kk.disconnect()
-       }
-     }
-     var Nj = jk(1413);
-     const vj = new Set(["(", "{", "[", "<"]),
- ... (170 more removed lines; see GitHub link above)
+         this.supportCascades = !1
+       }
+       loadCubeData(EE, mE, XE, uE) {
+         if (Array.isArray(EE)) return;
+         mE._invertVScale = !mE.invertY;
+         const pE = mE.LJ(),
+           lE = new OE(EE, 6),
+           UE = ME(lE.glInternalFormat);
+         null !== UE ? (mE.format = UE, mE._useSRGBBuffer = pE._getUseSRGBBuffer(!0, !mE.generateMipMaps), mE._gammaSpace = !0) : mE.format = lE.glInternalFormat;
+         const DE = lE.numberOfMipmapLevels > 1 && mE.generateMipMaps;
+         pE._unpackFlipY(!0), lE.uploadLevels(mE, mE.generateMipMaps), mE.width = lE.pixelWidth, mE.height = lE.pixelHeight, pE._setCubeMapTextureParams(mE, DE, lE.numberOfMipmapLevels - 1), mE.isReady = !0, mE.onLoadedObservable.notifyObservers(mE), mE.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(EE, mE, XE, pE) {
+         if (OE.IsValid(EE)) {
+           mE._invertVScale = !mE.invertY;
+           const uE = new OE(EE, 1),
+ ... (11 more added lines; see GitHub link above)
```
