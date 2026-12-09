# Changed — Bundle Modifications Report (Part 118 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `118 / 133` (**398** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 117](part-117.md) · [Part 119 →](part-119.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1011 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 171. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1989` → after: `L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2002) · [Before (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1989)

```diff
-                 refDistance: zJ.f
+                 refDistance: Kp.k
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2008-L2009` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2021-L2022) · [Before (L2008-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2008-L2009)

```diff
-           const RP = aJ[PP] === UJ ? null : (0, NJ.k)(hJ[PP]),
-             AP = (0, NJ.g)(tJ(JP), Math.sqrt(wP), lP);
+           const ht = Cp[tt] === ap ? null : (0, Fp.d)(Mp[tt]),
+             Lt = (0, Fp.c)(Ep(pt), Math.sqrt(et), Gt);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2027` → after: `L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2040) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2027)

```diff
-         }, vP.id), gP.pos(GP, SP, sP, vP.id), !fP && this.posed && (0, XJ.g)() && (0, XJ.e)(DJ[aJ[PP]], hJ[PP], sP - this.pose[2], GP - this.pose[0]), vP
+         }, Ot.id), mt.pos(Ut, bt, At, Ot.id), !Rt && this.posed && (0, Pp.i)() && (0, Pp.f)(Bp[Cp[tt]], Mp[tt], At - this.pose[2], Ut - this.pose[0]), Ot
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2047` → after: `L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2060) · [Before (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2047)

```diff
-         const wP = lP.play(mJ.c),
+         const et = Gt.play(sp.e),
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2137-L2138` → after: `L2150-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2150-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2150-L2151) · [Before (L2137-L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2137-L2138)

```diff
-     var PR = RP(45144),
-       JR = RP(43198);
+     var hh = ht(45442),
+       Lh = ht(43482);
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2141` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2154) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2141)

```diff
-         this.key = PP, this.model = JP, this.host = AP, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.ZC = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
+         this.key = tt, this.model = pt, this.host = Lt, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.OE = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2147` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2160) · [Before (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2147)

```diff
-         !this.Yy && PP >= 0 && PP < this.capacity && PP < yP.lc.Max && this.Ey(PP, PP + 1)
+         !this.Wr && tt >= 0 && tt < this.capacity && tt < rt.Cc.Max && this.pf(tt, tt + 1)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2150-L2151` → after: `L2163-L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2163-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2163-L2164) · [Before (L2150-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2150-L2151)

```diff
-         if (this.Yy) return;
-         (PP = Math.min(Math.max(Math.floor(PP), 0), this.capacity, yP.lc.Max)) > this.count && this.Ey(this.count, PP), this.count = PP;
+         if (this.Wr) return;
+         (tt = Math.min(Math.max(Math.floor(tt), 0), this.capacity, rt.Cc.Max)) > this.count && this.pf(this.count, tt), this.count = tt;
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2156` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2169) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2156)

```diff
-         } = this, fP = this.ZC !== PP, sP = RP[0] !== JP[0] || RP[1] !== JP[1] || RP[2] !== JP[2];
+         } = this, Rt = this.OE !== tt, At = ht[0] !== pt[0] || ht[1] !== pt[1] || ht[2] !== pt[2];
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2167-L2169` → after: `L2180-L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2180-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2180-L2182) · [Before (L2167-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2167-L2169)

```diff
-             JP = PP * jJ.c,
-             RP = IP * yP.lc.Bytes,
-             fP = 0 !== lP[JP + jJ.f] ? yP.lc.Hidden : 0;
+             pt = tt * Op.e,
+             ht = kt * rt.Cc.Bytes,
+             Rt = 0 !== Gt[pt + Op.g] ? rt.Cc.Hidden : 0;
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2172` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2185) · [Before (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2172)

```diff
-         if ((0, yP.Oe)(SP, 0, this.key, PP, JP, GP, this.tailOf(GP))) {
+         if ((0, rt.We)(bt, 0, this.key, tt, pt, Ut, this.tailOf(Ut))) {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2174` → after: `L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2187) · [Before (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2174)

```diff
-           AP.length = 0, this.ZC = PP, RP[0] = JP[0], RP[1] = JP[1], RP[2] = JP[2]
+           Lt.length = 0, this.OE = tt, ht[0] = pt[0], ht[1] = pt[1], ht[2] = pt[2]
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2178` → after: `L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2191) · [Before (L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2178)

```diff
-         (PP = Math.ceil(PP)) <= this.capacity || this.Yy || (this.records = (0, JR.b)(this.records, new Float32Array(PP * jJ.c)), this.isDirty = (0, JR.b)(this.isDirty, new Uint8Array(PP)), this.tail = new Uint8Array(PP * yP.lc.Bytes), this.tailView = new DataView(this.tail.buffe … [truncated]
+         (tt = Math.ceil(tt)) <= this.capacity || this.Wr || (this.records = (0, Lh.b)(this.records, new Float32Array(tt * Op.e)), this.isDirty = (0, Lh.b)(this.isDirty, new Uint8Array(tt)), this.tail = new Uint8Array(tt * rt.Cc.Bytes), this.tailView = new DataView(this.tail.buffe … [truncated]
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2181` → after: `L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2194) · [Before (L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2181)

```diff
-         this.Yy || (this.Yy = !0, this.host.Yy(this, this.made ? this.key : null))
+         this.Wr || (this.Wr = !0, this.host.Wr(this, this.made ? this.key : null))
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2190` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2203) · [Before (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2190)

```diff
-           this.made = (0, yP.Te)(PP, 0, this.key, JP, RP, AP)
+           this.made = (0, rt._e)(tt, 0, this.key, pt, ht, Lt)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2195` → after: `L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2208) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2195)

```diff
-         const JP = PP * yP.lc.Bytes;
+         const pt = tt * rt.Cc.Bytes;
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2206-L2207` → after: `L2219-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2219-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2219-L2220) · [Before (L2206-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2206-L2207)

```diff
-     var AR = RP(762),
-       fR = RP(46403);
+     var Ah = ht(716),
+       bh = ht(46676);
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2225-L2226` → after: `L2238-L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2238-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2238-L2239) · [Before (L2225-L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2225-L2226)

```diff
-         return RP = PP, AR.m.includes(RP) ? this.add({
-           lifeform: IP.f.indexOf(PP)
+         return ht = tt, Ah.l.includes(ht) ? this.add({
+           lifeform: kt.h.indexOf(tt)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2252` → after: `L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2265) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2252)

```diff
-         this.key = PP, this.source = JP, this.scale = RP, this.host = AP, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = SR, this.perch = null, this.owed = 1, this.Yy = !1, this.sync()
+         this.key = tt, this.source = pt, this.scale = ht, this.host = Lt, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Gh, this.perch = null, this.owed = 1, this.Wr = !1, this.sync()
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2255` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2268) · [Before (L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2255)

```diff
-         this.Yy || (this.feet[0] = PP[0], this.feet[1] = PP[1], this.feet[2] = PP[2], this.yaw = JP, this.owed |= 2, this.sync())
+         this.Wr || (this.feet[0] = tt[0], this.feet[1] = tt[1], this.feet[2] = tt[2], this.yaw = pt, this.owed |= 2, this.sync())
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2258` → after: `L2271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2271) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2258)

```diff
-         this.Yy || PP === this.visible || (this.visible = PP, this.owed |= 4, this.sync())
+         this.Wr || tt === this.visible || (this.visible = tt, this.owed |= 4, this.sync())
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2261` → after: `L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2274) · [Before (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2261)

```diff
-         this.Yy || PP === this.clip || (this.clip = PP, this.clipBytes = null === PP ? SR : sR.encode(PP), this.owed |= 16, this.sync())
+         this.Wr || tt === this.clip || (this.clip = tt, this.clipBytes = null === tt ? Gh : Uh.encode(tt), this.owed |= 16, this.sync())
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2264` → after: `L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2277) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2264)

```diff
-         this.Yy || (this.perch = PP, this.owed |= 32, this.sync())
+         this.Wr || (this.perch = tt, this.owed |= 32, this.sync())
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2267` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2280) · [Before (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2267)

```diff
-         this.Yy || (this.Yy = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.Wr || (this.Wr = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2271` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2284) · [Before (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2271)

```diff
-         return this.write(PP) ? (this.host.settled(this, this.Yy), !0) : (this.host.owes(this), !1)
+         return this.write(tt) ? (this.host.settled(this, this.Wr), !0) : (this.host.owes(this), !1)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2276` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2289) · [Before (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2276)

```diff
-           if (!("lifeform" in this.source ? (0, yP._e)(PP, 0, this.key, this.source.lifeform, this.scale) : (0, yP.we)(PP, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, rt.ff)(tt, 0, this.key, this.source.lifeform, this.scale) : (0, rt.He)(tt, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2282` → after: `L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2295) · [Before (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2282)

```diff
-         } = this, AP = (2 & JP ? yP.Tc.Pose : 0) | (4 & JP ? yP.Tc.Visible : 0) | (16 & JP ? yP.Tc.Clip : 0) | (32 & JP ? yP.Tc.Perch : 0);
+         } = this, Lt = (2 & pt ? rt.cd.Pose : 0) | (4 & pt ? rt.cd.Visible : 0) | (16 & pt ? rt.cd.Clip : 0) | (32 & pt ? rt.cd.Perch : 0);
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2285` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2298) · [Before (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2285)

```diff
-           if (!(0, yP.Ye)(PP, 0, this.key, AP, this.visible ? 1 : 0, RP ? 1 : 0, this.feet, this.yaw, RP ? this.host.serverId(RP.vP) : 0, null !== (fP = null === RP || void 0 === RP ? void 0 : RP.offset) && void 0 !== fP ? fP : GR, null !== (sP = null === RP || void 0 === RP ? vo … [truncated]
+           if (!(0, rt.bf)(tt, 0, this.key, Lt, this.visible ? 1 : 0, ht ? 1 : 0, this.feet, this.yaw, ht ? this.host.serverId(ht.wh) : 0, null !== (Rt = null === ht || void 0 === ht ? void 0 : ht.offset) && void 0 !== Rt ? Rt : eh, null !== (At = null === ht || void 0 === ht ? vo … [truncated]
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2289` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2302) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2289)

```diff
-           if (!(0, yP.Ve)(PP, 0, this.key)) return !1;
+           if (!(0, rt.af)(tt, 0, this.key)) return !1;
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2295` → after: `L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2308) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2295)

```diff
-     var IR = RP(45374);
+     var Th = ht(45655);
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2298` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2311) · [Before (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2298)

```diff
-       return (0, IR.e)(), (0, yP.Mf)(PP, JP, RP, AP)
+       return (0, Th.c)(), (0, rt.Rf)(tt, pt, ht, Lt)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2300-L2301` → after: `L2313-L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2313-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2313-L2314) · [Before (L2300-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2300-L2301)

```diff
-     var jR = RP(45128),
-       vR = RP(45387);
+     var rh = ht(45432),
+       fh = ht(45667);
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2314` → after: `L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2327) · [Before (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2314)

```diff
-     const TR = vJ.e;
+     const Mh = rp.h;
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2318` → after: `L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2331) · [Before (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2318)

```diff
-         RP = JP && vJ.e[JP.mainMultiblock];
+         ht = pt && rp.h[pt.mainMultiblock];
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2328` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2341) · [Before (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2328)

```diff
-       if (null === PP || void 0 === PP) return yP.Yc;
+       if (null === tt || void 0 === tt) return rt.jd;
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2330` → after: `L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2343) · [Before (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2330)

```diff
-       return Number.isInteger(JP) && JP >= -2147483648 && JP <= 2147483647 && String(JP) === String(PP) ? JP : yP.Yc
+       return Number.isInteger(pt) && pt >= -2147483648 && pt <= 2147483647 && String(pt) === String(tt) ? pt : rt.jd
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2334` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2347) · [Before (L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2334)

```diff
-       return (0, yP.Tf)(PP, 0, JP, null !== RP && void 0 !== RP ? RP : Number.NaN)
+       return (0, rt.Vf)(tt, 0, pt, null !== ht && void 0 !== ht ? ht : Number.NaN)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2340` → after: `L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2353) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2340)

```diff
-         }, this.gameMessages = new LJ.d((PP => {
+         }, this.gameMessages = new op.e((tt => {
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2342-L2343` → after: `L2355-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2355-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2355-L2356) · [Before (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2342-L2343)

```diff
-           null !== JP && gR(JP, 0, jR.e.GameCodeMessage, (0, eP.i)((0, jR.A)(PP)))
-         }), (() => this.deps.connectionSuspended()), LJ.g), this.poolHost = {
+           null !== pt && Oh(pt, 0, rh.c.GameCodeMessage, (0, Zt.g)((0, rh.t)(tt)))
+         }), (() => this.deps.connectionSuspended()), op.f), this.poolHost = {
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2345` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2358) · [Before (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2345)

```diff
-           Yy: (PP, JP) => {
+           Wr: (tt, pt) => {
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2354` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2367) · [Before (L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2354)

```diff
-         if (!this.isLocal(PP)) throw new Error(`Attempted to ${JP} for a player that is not the local player`)
+         if (!this.isLocal(tt)) throw new Error(`Attempted to ${pt} for a player that is not the local player`)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2357-L2358` → after: `L2370-L2371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2370-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2370-L2371) · [Before (L2357-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2357-L2358)

```diff
-         const JP = this.api.YH(PP);
-         if (!JP) throw new Error(`Entity ${PP} has no replicated position`);
+         const pt = this.api.EY(tt);
+         if (!pt) throw new Error(`Entity ${tt} has no replicated position`);
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2376` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2389) · [Before (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2376)

```diff
-         this.assertLocal(PP, "open shop"), SP.m.lg("showShopFromServer", {
+         this.assertLocal(tt, "open shop"), bt.m.bm("showShopFromServer", {
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2378` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2391) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2378)

```diff
-           rJ: RP
+           yh: ht
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2387` → after: `L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2400) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2387)

```diff
-         SP.m.lg("chat", {
+         bt.m.bm("chat", {
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2396` → after: `L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2409) · [Before (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2396)

```diff
-         return JP === yP.Yc ? void 0 : (0, PR.l)(this.api, JP)
+         return pt === rt.jd ? void 0 : (0, hh.h)(this.api, pt)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2400` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2413) · [Before (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2400)

```diff
-         return RP !== yP.Yc && (0, PR.h)(this.api, RP, JP)
+         return ht !== rt.jd && (0, hh.f)(this.api, ht, pt)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2416-L2417` → after: `L2429-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2429-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2429-L2430) · [Before (L2416-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2416-L2417)

```diff
-         if (!Object.hasOwn(yP.id, RP)) throw new Error(`Unknown other-entity setting ${RP}`);
-         const fP = yP.id[RP],
+         if (!Object.hasOwn(rt.rd, ht)) throw new Error(`Unknown other-entity setting ${ht}`);
+         const Rt = rt.rd[ht],
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2419-L2421` → after: `L2432-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2432-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2432-L2434) · [Before (L2419-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2419-L2421)

```diff
-         if (sP === yP.Yc || !this.deps.beforeWrite()) return;
-         const SP = (0, eP.i)(AP);
-         if (SP.length > 16384) throw new Error(`The other-entity setting ${RP}'s value is over 16384 bytes`);
+         if (At === rt.jd || !this.deps.beforeWrite()) return;
+         const bt = (0, Zt.g)(Lt);
+         if (bt.length > 16384) throw new Error(`The other-entity setting ${ht}'s value is over 16384 bytes`);
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2434` → after: `L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2447) · [Before (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2434)

```diff
-         if (1 === yP.ob.headingIsDrawn(JP, 0)) return yP.ob.heading(JP, 0);
+         if (1 === rt.Fb.headingIsDrawn(pt, 0)) return rt.Fb.heading(pt, 0);
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2436` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2449) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2436)

```diff
-         return this.isLocal(PP) && 0 === (yP.t.playerFlags(RP, 0) & yP.Gd.FreeCam) ? yP.t.heading(RP, 0) : null
+         return this.isLocal(tt) && 0 === (rt.y.playerFlags(ht, 0) & rt.Td.FreeCam) ? rt.y.heading(ht, 0) : null
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2440-L2441` → after: `L2453-L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2453-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2453-L2454) · [Before (L2440-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2440-L2441)

```diff
-           RP = JP ? yP.ob.eyeHeight(JP, 0) : 0;
-         return RP > 0 ? RP : null
+           ht = pt ? rt.Fb.eyeHeight(pt, 0) : 0;
+         return ht > 0 ? ht : null
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2445` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2458) · [Before (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2445)

```diff
-         return null !== RP && 0 !== (yP.ob.armourWorn(RP, 0) & 1 << IP.c.indexOf(JP))
+         return null !== ht && 0 !== (rt.Fb.armourWorn(ht, 0) & 1 << kt.d.indexOf(pt))
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2449` → after: `L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2462) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2449)

```diff
-         return JP === yP.Yc || this.api.queries.directorEntity(JP) < yP.ob.BYTES ? null : this.api.scratchData(yP.ob.BYTES, "the drawn DirectorEntity")
+         return pt === rt.jd || this.api.queries.directorEntity(pt) < rt.Fb.BYTES ? null : this.api.scratchData(rt.Fb.BYTES, "the drawn DirectorEntity")
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2453` → after: `L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2466) · [Before (L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2453)

```diff
-         return JP !== yP.Yc && 1 === this.api.queries.entityDrawn(JP)
+         return pt !== rt.jd && 1 === this.api.queries.entityDrawn(pt)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2456` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2469) · [Before (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2456)

```diff
-         return vR.i.ids()
+         return fh.c.ids()
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2460` → after: `L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2473) · [Before (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2460)

```diff
-         return null !== (JP = (0, vR.m)(PP)) && void 0 !== JP ? JP : null
+         return null !== (pt = (0, fh.g)(tt)) && void 0 !== pt ? pt : null
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2463-L2466` → after: `L2476-L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2476-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2476-L2479) · [Before (L2463-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2463-L2466)

```diff
-         const PP = yP.t.playerFlags(this.api.apiView, 0);
-         return 0 === (PP & yP.Gd.Replay) && this.api.readDrawnPosition(this.api.localId, pR) ? {
-           onGround: 0 !== (PP & yP.Gd.OnGround),
-           jumpHeld: 0 !== (PP & yP.Gd.JumpHeld)
+         const tt = rt.y.playerFlags(this.api.apiView, 0);
+         return 0 === (tt & rt.Td.Replay) && this.api.readDrawnPosition(this.api.localId, qh) ? {
+           onGround: 0 !== (tt & rt.Td.OnGround),
+           jumpHeld: 0 !== (tt & rt.Td.JumpHeld)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2472` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2485) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2472)

```diff
-       hsP(PP) {
+       oAt(tt) {
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2487` → after: `L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2500) · [Before (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2487)

```diff
-         const RP = (0, pJ.c)(AP.e.get("crosshairGameView"), AP.e.get("crosshairShownOverride"));
+         const ht = (0, ip.c)(Lt.b.get("crosshairGameView"), Lt.b.get("crosshairShownOverride"));
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2492-L2494` → after: `L2505-L2507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2505-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2505-L2507) · [Before (L2492-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2492-L2494)

```diff
-           GP = 0 === (yP.t.playerFlags(this.api.apiView, 0) & yP.Gd.ZoomFirstPerson),
-           lP = null !== (JP = this.tables.getClientOption("gunshotOrigin")) && void 0 !== JP ? JP : null;
-         return (0, pJ.h)({
+           Ut = 0 === (rt.y.playerFlags(this.api.apiView, 0) & rt.Td.ZoomFirstPerson),
+           Gt = null !== (pt = this.tables.getClientOption("gunshotOrigin")) && void 0 !== pt ? pt : null;
+         return (0, ip.j)({
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2497` → after: `L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2510) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2497)

```diff
-         }, GP, (0, xJ.e)(), lP)
+         }, Ut, (0, qp.b)(), Gt)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2500` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2513) · [Before (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2500)

```diff
-         AP.e.set({
+         Lt.b.set({
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2517` → after: `L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2530) · [Before (L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2517)

```diff
-         if (this.isLocal(PP)) return 0 !== (yP.t.playerFlags(this.api.apiView, 0) & yP.Gd.Crouching);
+         if (this.isLocal(tt)) return 0 !== (rt.y.playerFlags(this.api.apiView, 0) & rt.Td.Crouching);
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2519` → after: `L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2532) · [Before (L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2519)

```diff
-         return JP !== yP.Yc && 1 === this.api.queries.entityCrouching(JP)
+         return pt !== rt.jd && 1 === this.api.queries.entityCrouching(pt)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2525` → after: `L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2538) · [Before (L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2525)

```diff
-         return 0 !== (yP.t.playerFlags(this.api.apiView, 0) & yP.Gd.AttemptingBreak)
+         return 0 !== (rt.y.playerFlags(this.api.apiView, 0) & rt.Td.AttemptingBreak)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2528` → after: `L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2541) · [Before (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2528)

```diff
-         return this.live.AfP()
+         return this.live.JLt()
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2532` → after: `L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2545) · [Before (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2532)

```diff
-         for (let JP = 0; JP < 3; JP++) LR.origin[JP] = yP.t.ZfP(PP, 0, JP), LR.direction[JP] = yP.t.actionDir(PP, 0, JP);
+         for (let pt = 0; pt < 3; pt++) Ih.origin[pt] = rt.y.rRt(tt, 0, pt), Ih.direction[pt] = rt.y.actionDir(tt, 0, pt);
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2548-L2549` → after: `L2561-L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2561-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2561-L2562) · [Before (L2548-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2548-L2549)

```diff
-       CfP(PP, JP, RP, AP, fP) {
-         return 1 === this.api.queries.terrainBlocked(AP, PP, JP, RP, aR(null !== fP && void 0 !== fP ? fP : null))
+       vRt(tt, pt, ht, Lt, Rt) {
+         return 1 === this.api.queries.terrainBlocked(Lt, tt, pt, ht, jh(null !== Rt && void 0 !== Rt ? Rt : null))
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2567` → after: `L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2580) · [Before (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2567)

```diff
-         return this.chunks.lG(PP, JP, RP)
+         return this.chunks.Vk(tt, pt, ht)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2573` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2586) · [Before (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2573)

```diff
-         return 1 === AP ? SP : SP.rate(AP)
+         return 1 === Lt ? bt : bt.rate(Lt)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2580` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2593) · [Before (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2580)

```diff
-         (0, ZJ.e)(PP)
+         (0, Qp.i)(tt)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2586-L2588` → after: `L2599-L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2599-L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2599-L2601) · [Before (L2586-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2586-L2588)

```diff
-         const GP = null === RP || void 0 === RP ? void 0 : RP.aJ,
-           lP = null !== (fP = null === RP || void 0 === RP ? void 0 : RP.maxHearDist) && void 0 !== fP ? fP : zJ.c,
-           wP = null !== (sP = null === RP || void 0 === RP ? void 0 : RP.refDistance) && void 0 !== sP ? sP : zJ.f;
+         const Ut = null === ht || void 0 === ht ? void 0 : ht.gA,
+           Gt = null !== (Rt = null === ht || void 0 === ht ? void 0 : ht.maxHearDist) && void 0 !== Rt ? Rt : Kp.i,
+           et = null !== (At = null === ht || void 0 === ht ? void 0 : ht.refDistance) && void 0 !== At ? At : Kp.k;
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2604-L2605` → after: `L2617-L2618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2617-L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2617-L2618) · [Before (L2604-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2604-L2605)

```diff
-           if (0 === yP.t.viewProj(PP, 0, 3) && 0 === yP.t.viewProj(PP, 0, 7) && 0 === yP.t.viewProj(PP, 0, 11)) return null;
-           for (let JP = 0; JP < 3; JP++) zR[JP] = yP.t.eye(PP, 0, JP)
+           if (0 === rt.y.viewProj(tt, 0, 3) && 0 === rt.y.viewProj(tt, 0, 7) && 0 === rt.y.viewProj(tt, 0, 11)) return null;
+           for (let pt = 0; pt < 3; pt++) ih[pt] = rt.y.eye(tt, 0, pt)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2607` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2620) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2607)

```diff
-         return Number.isFinite(zR[0] + zR[1] + zR[2]) ? zR : null
+         return Number.isFinite(ih[0] + ih[1] + ih[2]) ? ih : null
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2610` → after: `L2623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2623) · [Before (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2610)

```diff
-         if (!Number.isInteger(AP) || AP < 0 || AP > 65535) throw new Error(`Invalid block id ${AP}`);
+         if (!Number.isInteger(Lt) || Lt < 0 || Lt > 65535) throw new Error(`Invalid block id ${Lt}`);
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2616` → after: `L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2629) · [Before (L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2616)

```diff
-         if (1 === this.api.queries.Vp(fP, sP, SP, AP)) {
+         if (1 === this.api.queries.Li(Rt, At, bt, Lt)) {
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2645` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2658) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2645)

```diff
-                 look: yP.Ub.FlatOnTop,
+                 look: rt.lc.FlatOnTop,
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2648` → after: `L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2661) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2648)

```diff
-                 look: yP.Ub.FlatOpaque,
+                 look: rt.lc.FlatOpaque,
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2651` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2664) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2651)

```diff
-                 look: yP.Ub.Flat,
+                 look: rt.lc.Flat,
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2656` → after: `L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2669) · [Before (L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2656)

```diff
-                 look: yP.Ub.Chevrons, colour: [...(0, HJ.c)(PP.colour), PP.alpha]
+                 look: rt.lc.Chevrons, colour: [...(0, Ip.b)(tt.colour), tt.alpha]
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2660` → after: `L2673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2673) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2660)

```diff
-                 look: yP.Ub.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: rt.lc.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2672` → after: `L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2685) · [Before (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2672)

```diff
-             const JP = null !== (GP = PP.uvs) && void 0 !== GP ? GP : [];
+             const pt = null !== (Ut = tt.uvs) && void 0 !== Ut ? Ut : [];
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2675` → after: `L2688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2688) · [Before (L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2675)

```diff
-               SP.setFloat32(4 * (3 * RP + PP), null !== (lP = JP[PP]) && void 0 !== lP ? lP : 0, !0)
+               bt.setFloat32(4 * (3 * ht + tt), null !== (Gt = pt[tt]) && void 0 !== Gt ? Gt : 0, !0)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2680-L2681` → after: `L2693-L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2693-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2693-L2694) · [Before (L2680-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2680-L2681)

```diff
-         }(PP, (0, jJ.h)(JP));
-         return (0, yP.Ge)(fP, 0, AP, sP, SP, RP, GP, PP.indices.length, lP) && this.liveMeshes.add(AP), AP
+         }(tt, (0, Op.i)(pt));
+         return (0, rt.Qe)(Rt, 0, Lt, At, bt, ht, Ut, tt.indices.length, Gt) && this.liveMeshes.add(Lt), Lt
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2688-L2690` → after: `L2701-L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2701-L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2701-L2703) · [Before (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2688-L2690)

```diff
-         JP.anchor && (fP |= yP.Vb.Anchor, HR[0] = JP.anchor[0], HR[1] = JP.anchor[1], HR[2] = JP.anchor[2]), void 0 !== JP.visible && (fP |= yP.Vb.Visible), JP.uvOffset && (fP |= yP.Vb.UvOffset, ZR[0] = JP.uvOffset[0], ZR[1] = JP.uvOffset[1]);
-         const sP = null !== (RP = JP.visibility) && void 0 !== RP ? RP : 1;
-         void 0 !== JP.visibility && (fP |= yP.Vb.Visibility), JP.scale && (fP |= yP.Vb.Scale, nR[0] = JP.scale[0], nR[1] = JP.scale[1], nR[2] = JP.scale[2]), 0 !== fP && (0, yP.Je)(AP, 0, PP, fP, JP.visible ? 1 : 0, HR, ZR, sP, nR)
+         pt.anchor && (Rt |= rt.mc.Anchor, Qh[0] = pt.anchor[0], Qh[1] = pt.anchor[1], Qh[2] = pt.anchor[2]), void 0 !== pt.visible && (Rt |= rt.mc.Visible), pt.uvOffset && (Rt |= rt.mc.UvOffset, Yh[0] = pt.uvOffset[0], Yh[1] = pt.uvOffset[1]);
+         const At = null !== (ht = pt.visibility) && void 0 !== ht ? ht : 1;
+         void 0 !== pt.visibility && (Rt |= rt.mc.Visibility), pt.scale && (Rt |= rt.mc.Scale, Bh[0] = pt.scale[0], Bh[1] = pt.scale[1], Bh[2] = pt.scale[2]), 0 !== Rt && (0, rt.Ue)(Lt, 0, tt, Rt, pt.visible ? 1 : 0, Qh, Yh, At, Bh)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2694` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2707) · [Before (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2694)

```diff
-         JP && !(0, yP.He)(JP, 0, PP) || this.liveMeshes.delete(PP)
+         pt && !(0, rt.Re)(pt, 0, tt) || this.liveMeshes.delete(tt)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2749` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2762) · [Before (L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2749)

```diff
-         const JP = `${PP.colour} ${PP.alpha}`;
+         const pt = `${tt.colour} ${tt.alpha}`;
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2791` → after: `L2804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2804) · [Before (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2791)

```diff
-         for (; RP < PP.length && (0, yP.Qe)(JP, 0, PP[RP]);) RP++;
+         for (; ht < tt.length && (0, rt.Ze)(pt, 0, tt[ht]);) ht++;
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2798` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2811) · [Before (L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2798)

```diff
-         void 0 !== fP && (0, yP.Qf)(JP, 0, null !== fP && void 0 !== fP ? fP : 0, null === fP ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== Rt && (0, rt.Tf)(pt, 0, null !== Rt && void 0 !== Rt ? Rt : 0, null === Rt ? 1 : 0) && (this.pendingFar = void 0);
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2800` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2813) · [Before (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2800)

```diff
-         void 0 !== sP && (0, yP.qe)(JP, 0, sP.direction, sP.ms) && (this.pendingTurn = void 0)
+         void 0 !== At && (0, rt.we)(pt, 0, At.direction, At.ms) && (this.pendingTurn = void 0)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2805` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2818) · [Before (L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2805)

```diff
-         RP && AP !== yP.Yc && (0, yP.cg)(RP, 0, AP, JP)
+         ht && Lt !== rt.jd && (0, rt.dg)(ht, 0, Lt, pt)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2810` → after: `L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2823) · [Before (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2810)

```diff
-         RP && AP !== yP.Yc && YR(RP, AP, JP)
+         ht && Lt !== rt.jd && lh(ht, Lt, pt)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2826` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2839) · [Before (L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2826)

```diff
-         return JP !== yP.Yc && 1 === this.api.queries.entityInteractable(JP)
+         return pt !== rt.jd && 1 === this.api.queries.entityInteractable(pt)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2839` → after: `L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2852) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2839)

```diff
-           return null !== PP && void 0 !== PP ? PP : null
+           return null !== tt && void 0 !== tt ? tt : null
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2846` → after: `L2859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2859) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2846)

```diff
-         return xR[0] = yP.t.eye(PP, 0, 0), xR[1] = yP.t.eye(PP, 0, 1), xR[2] = yP.t.eye(PP, 0, 2), xR
+         return oh[0] = rt.y.eye(tt, 0, 0), oh[1] = rt.y.eye(tt, 0, 1), oh[2] = rt.y.eye(tt, 0, 2), oh
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2849` → after: `L2862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2862) · [Before (L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2849)

```diff
-         return yP.t.cameraFar(this.api.apiView, 0)
+         return rt.y.cameraFar(this.api.apiView, 0)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2862` → after: `L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2875) · [Before (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2862)

```diff
-         this.pendingTurn = JP && !(0, yP.qe)(JP, 0, PP.direction, PP.ms) ? PP : void 0
+         this.pendingTurn = pt && !(0, rt.we)(pt, 0, tt.direction, tt.ms) ? tt : void 0
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2867` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2880) · [Before (L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2867)

```diff
-         JP && RP !== yP.Yc && (0, yP.re)(JP, 0, RP)
+         pt && ht !== rt.jd && (0, rt.Ae)(pt, 0, ht)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2872-L2874` → after: `L2885-L2887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2885-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2885-L2887) · [Before (L2872-L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2872-L2874)

```diff
-         return null !== RP && gR(RP, 0, jR.e.Chat, (0, eP.i)((0, jR.o)({
-           GI: PP,
-           lI: JP
+         return null !== ht && Oh(ht, 0, rh.c.Chat, (0, Zt.g)((0, rh.k)({
+           Jk: tt,
+           tm: pt
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2886` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2899) · [Before (L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2886)

```diff
-           GP = fP.lG(PP, JP, RP),
+           Ut = Rt.Vk(tt, pt, ht),
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2889-L2890` → after: `L2902-L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2902-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2902-L2903) · [Before (L2889-L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2889-L2890)

```diff
-           const [AP, sP, wP] = [PP - lP.x, JP - lP.y, RP - lP.z], IP = TR[fP.lG(AP, sP, wP)], gP = null === IP || void 0 === IP ? void 0 : IP.positions.some((PP => PP.id === GP && PP.x === lP.x && PP.y === lP.y && PP.z === lP.z));
-           for (const PP of (gP && IP ? IP : lP.main).positions) fP.lG(AP + PP.x, sP + PP.y, wP + PP.z) === PP.id && SP(AP + PP.x, sP + PP.y, wP + PP.z, 0, PP.id)
+           const [Lt, At, et] = [tt - Gt.x, pt - Gt.y, ht - Gt.z], kt = Mh[Rt.Vk(Lt, At, et)], mt = null === kt || void 0 === kt ? void 0 : kt.positions.some((tt => tt.id === Ut && tt.x === Gt.x && tt.y === Gt.y && tt.z === Gt.z));
+           for (const tt of (mt && kt ? kt : Gt.main).positions) Rt.Vk(Lt + tt.x, At + tt.y, et + tt.z) === tt.id && bt(Lt + tt.x, At + tt.y, et + tt.z, 0, tt.id)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2896` → after: `L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2909) · [Before (L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2896)

```diff
-             SP(AP, sP, GP, gP.id, fP.lG(AP, sP, GP))
+             bt(Lt, At, Ut, mt.id, Rt.Vk(Lt, At, Ut))
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2900` → after: `L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2913) · [Before (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2900)

```diff
-           let lP = fP.lG(PP, JP + 1, RP);
+           let Gt = Rt.Vk(tt, pt + 1, ht);
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2912` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2925) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2912)

```diff
-         return 0 !== fP && 0 !== sP && AP.blockRootId(PP) === AP.blockRootId(JP) ? SP && RP !== sP ? sP : void 0 : 0 === sP || !SP && 0 !== RP ? SP ? 0 : void 0 : sP
+         return 0 !== Rt && 0 !== At && Lt.blockRootId(tt) === Lt.blockRootId(pt) ? bt && ht !== At ? At : void 0 : 0 === At || !bt && 0 !== ht ? bt ? 0 : void 0 : At
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2915` → after: `L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2928) · [Before (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2915)

```diff
-     const WR = yP.gc + yP.kc * yP.rc.BYTES,
+     const sh = rt.vc + rt.yc * rt.Jc.BYTES,
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2920-L2921` → after: `L2933-L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2933-L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2933-L2934) · [Before (L2920-L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2920-L2921)

```diff
-         dI: 0,
-         gG: null,
+         cG: 0,
+         xk: null,
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2925` → after: `L2938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2938) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2925)

```diff
-         get: () => () => yP.gd
+         get: () => () => rt.qd
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2937` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2950) · [Before (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2937)

```diff
-         this.deps = PP, this.Ks = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(yP.kc), this.ids = new Uint16Array(yP.kc), this.amounts = new Uint16Array(yP.kc), this.attrRead = new Float64Array(yP.kc).fill(-1 … [truncated]
+         this.deps = tt, this.hR = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(rt.yc), this.ids = new Uint16Array(rt.yc), this.amounts = new Uint16Array(rt.yc), this.attrRead = new Float64Array(rt.yc).fill(-1 … [truncated]
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2953` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2966) · [Before (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2953)

```diff
-         return Number.isInteger(PP) && PP >= 0 && PP < this.len && 0 !== this.ids[PP] && null !== (JP = this.facades[PP]) && void 0 !== JP ? JP : null
+         return Number.isInteger(tt) && tt >= 0 && tt < this.len && 0 !== this.ids[tt] && null !== (pt = this.facades[tt]) && void 0 !== pt ? pt : null
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2960` → after: `L2973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2973) · [Before (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2960)

```diff
-         for (let JP = 0; JP < Math.min(yP.nd, this.len); JP++) PP.push(this.slot(JP));
+         for (let pt = 0; pt < Math.min(rt.Dd, this.len); pt++) tt.push(this.slot(pt));
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2965` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2978) · [Before (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2965)

```diff
-         for (let JP = 0; JP < Math.min(yP.nd - yP.i, this.len); JP++) 0 === this.ids[JP] && PP++;
+         for (let pt = 0; pt < Math.min(rt.Dd - rt.l, this.len); pt++) 0 === this.ids[pt] && tt++;
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2970` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2983) · [Before (L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2970)

```diff
-         for (let AP = 0; AP < Math.min(yP.nd, this.len); AP++) {
+         for (let Lt = 0; Lt < Math.min(rt.Dd, this.len); Lt++) {
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2973` → after: `L2986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2986) · [Before (L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2973)

```diff
-           if ((null === fP || void 0 === fP ? void 0 : fP.name) === PP) JP += null !== (RP = fP.amount) && void 0 !== RP ? RP : 1
+           if ((null === Rt || void 0 === Rt ? void 0 : Rt.name) === tt) pt += null !== (ht = Rt.amount) && void 0 !== ht ? ht : 1
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2979` → after: `L2992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2992) · [Before (L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2979)

```diff
-         return null !== (JP = this.instances[PP]) && void 0 !== JP ? JP : 0
+         return null !== (pt = this.instances[tt]) && void 0 !== pt ? pt : 0
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3000` → after: `L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3013) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3000)

```diff
-         this.Ks[0] = PP, this.Ks[1] = JP, this.Ks[2] = RP, this.version++
+         this.hR[0] = tt, this.hR[1] = pt, this.hR[2] = ht, this.version++
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3004-L3006` → after: `L3017-L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3017-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3017-L3019) · [Before (L3004-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3004-L3006)

```diff
-           JP = yP.t.inventoryViewPtr(PP, 0),
-           RP = yP.t.inventoryVersion(PP, 0),
-           AP = yP.t.selectedSlot(PP, 0);
+           pt = rt.y.inventoryViewPtr(tt, 0),
+           ht = rt.y.inventoryVersion(tt, 0),
+           Lt = rt.y.selectedSlot(tt, 0);
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3008` → after: `L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3021) · [Before (L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3008)

```diff
-         const fP = yP.t.slotIcon(PP, 0);
+         const Rt = rt.y.slotIcon(tt, 0);
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3012` → after: `L3025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3025) · [Before (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3012)

```diff
-           SP = sP ? Math.min(sP.getUint32(0, !0), yP.kc) : 0;
+           bt = At ? Math.min(At.getUint32(0, !0), rt.yc) : 0;
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3015-L3017` → after: `L3028-L3030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3028-L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3028-L3030) · [Before (L3015-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3015-L3017)

```diff
-         for (let lP = 0; lP < yP.kc; lP++) {
-           const PP = yP.gc + lP * yP.rc.BYTES,
-             JP = null !== sP && lP < SP ? yP.rc.item(sP, PP) : 0;
+         for (let Gt = 0; Gt < rt.yc; Gt++) {
+           const tt = rt.vc + Gt * rt.Jc.BYTES,
+             pt = null !== At && Gt < bt ? rt.Jc.item(At, tt) : 0;
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3022-L3023` → after: `L3035-L3036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3035-L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3035-L3036) · [Before (L3022-L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3022-L3023)

```diff
-           const RP = yP.rc.amount(sP, PP),
-             AP = yP.rc.attrVersion(sP, PP);
+           const ht = rt.Jc.amount(At, tt),
+             Lt = rt.Jc.attrVersion(At, tt);
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3059` → after: `L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3072) · [Before (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3059)

```diff
-           lP += 8 + (0, jP.ve)(JP);
+           Gt += 8 + (0, Tt.oe)(pt);
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3085-L3086` → after: `L3098-L3099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3098-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3098-L3099) · [Before (L3085-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3085-L3086)

```diff
-           GP = SP === yP.gd ? yP.Gb : null !== (fP = null === (sP = this.extras()) || void 0 === sP ? void 0 : sP[1]) && void 0 !== fP ? fP : yP.Gb;
-         return this.settle(SP), GP === yP.Gb ? null : GP
+           Ut = bt === rt.qd ? rt.Wb : null !== (Rt = null === (At = this.extras()) || void 0 === At ? void 0 : At[1]) && void 0 !== Rt ? Rt : rt.Wb;
+         return this.settle(bt), Ut === rt.Wb ? null : Ut
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3113` → after: `L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3126) · [Before (L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3113)

```diff
-         const GP = sP === yP.gd ? null : this.extras();
+         const Ut = At === rt.qd ? null : this.extras();
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3117-L3118` → after: `L3130-L3131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3130-L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3130-L3131) · [Before (L3117-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3117-L3118)

```diff
-             dI: PP,
-             gG: JP === yP.Gb ? null : JP,
+             cG: tt,
+             xk: pt === rt.Wb ? null : pt,
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3141` → after: `L3154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3154) · [Before (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3141)

```diff
-           if (SP.length > 1024) return sP(new Error(`The crafting station ${PP}'s name is over 1024 bytes`)), null;
+           if (bt.length > 1024) return At(new Error(`The crafting station ${tt}'s name is over 1024 bytes`)), null;
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3147-L3148` → after: `L3160-L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3160-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3160-L3161) · [Before (L3147-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3147-L3148)

```diff
-           lP = fP.queries.craftingView(null !== (AP = null === SP || void 0 === SP ? void 0 : SP.length) && void 0 !== AP ? AP : 0, GP ? JP : 0, GP ? RP : 0);
-         return lP < yP.fb.BYTES ? (fP.reportCorruption(`crafting_view's answer of ${lP} bytes`), null) : fP.memoryData(fP.scratch(), lP, 1, "crafting_view's answer")
+           Gt = Rt.queries.craftingView(null !== (Lt = null === bt || void 0 === bt ? void 0 : bt.length) && void 0 !== Lt ? Lt : 0, Ut ? pt : 0, Ut ? ht : 0);
+         return Gt < rt.yb.BYTES ? (Rt.reportCorruption(`crafting_view's answer of ${Gt} bytes`), null) : Rt.memoryData(Rt.scratch(), Gt, 1, "crafting_view's answer")
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3161-L3162` → after: `L3174-L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3174-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3174-L3175) · [Before (L3161-L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3161-L3162)

```diff
-         if (PP === yP.dd)(0, IR.e)();
-         else if (PP !== yP.gd) {
+         if (tt === rt.od)(0, Th.c)();
+         else if (tt !== rt.qd) {
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3165-L3166` → after: `L3178-L3179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3178-L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3178-L3179) · [Before (L3165-L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3165-L3166)

```diff
-             return (0, IR.e)(), (0, yP.mg)(PP, JP, RP)
-           }(JP, 0, PP) || this.deps.onError(new Error(`Sync op ${PP}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, Th.c)(), (0, rt.og)(tt, pt, ht)
+           }(pt, 0, tt) || this.deps.onError(new Error(`Sync op ${tt}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3168` → after: `L3181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3181) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3168)

```diff
-         return this.stopped || this.refresh(), PP !== yP.gd
+         return this.stopped || this.refresh(), tt !== rt.qd
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3175` → after: `L3188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3188) · [Before (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3175)

```diff
-       KR = 1.2 * nJ.d.Zx,
+       xh = 1.2 * Yp.e.Bi,
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3183` → after: `L3196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3196) · [Before (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3183)

```diff
-       return JP || (MR.size >= 64 && MR.clear(), JP = BR.encode(`{"emitRate":${PP}}`), MR.set(PP, JP)), JP
+       return pt || (zh.size >= 64 && zh.clear(), pt = Hh.encode(`{"emitRate":${tt}}`), zh.set(tt, pt)), pt
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3187` → after: `L3200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3200) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3187)

```diff
-       return Number.isFinite(PP) && PP > 0 ? PP : 0
+       return Number.isFinite(tt) && tt > 0 ? tt : 0
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3203` → after: `L3216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3216) · [Before (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3203)

```diff
-       return PP.length > yP.Ed.MaxOpts ? (RP(new Error(`${JP}'s particle opts are over ${yP.Ed.MaxOpts} bytes of JSON`)), null) : PP
+       return tt.length > rt.Rd.MaxOpts ? (ht(new Error(`${pt}'s particle opts are over ${rt.Rd.MaxOpts} bytes of JSON`)), null) : tt
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3228-L3229` → after: `L3241-L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3241-L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3241-L3242) · [Before (L3228-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3228-L3229)

```diff
-           fP = null !== (RP = JP.half) && void 0 !== RP ? RP : eR;
-         if (!AP || this.live >= yP.Ed.MaxLiveKeys || this.nextKey > yP.Ed.MaxKey || !bR(JP.pos, fP)) return uR;
+           Rt = null !== (ht = pt.half) && void 0 !== ht ? ht : Nh;
+         if (!Lt || this.live >= rt.Rd.MaxLiveKeys || this.nextKey > rt.Rd.MaxKey || !Sh(pt.pos, Rt)) return pL;
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3243-L3245` → after: `L3256-L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3256-L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3256-L3258) · [Before (L3243-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3243-L3245)

```diff
-               gravity: null !== (JP = PP.gravity) && void 0 !== JP ? JP : eR,
-               dir1: null !== (RP = PP.dir1) && void 0 !== RP ? RP : qR,
-               dir2: null !== (AP = PP.dir2) && void 0 !== AP ? AP : qR,
+               gravity: null !== (pt = tt.gravity) && void 0 !== pt ? pt : Nh,
+               dir1: null !== (ht = tt.dir1) && void 0 !== ht ? ht : yh,
+               dir2: null !== (Lt = tt.dir2) && void 0 !== Lt ? Lt : yh,
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3251-L3252` → after: `L3264-L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3264-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3264-L3265) · [Before (L3251-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3251-L3252)

```diff
-           GP = PP.isLocal ? yP.Ed.Local : 0;
-         return SP && (0, yP.jf)(AP, 0, sP, 0, yP.Ed.PresetNone, GP, QR, CR, SP) ? (this.nextKey++, this.live++, this.started = !0, new JA(this, this.session, sP, PP, fP)) : uR
+           Ut = tt.isLocal ? rt.Rd.Local : 0;
+         return bt && (0, rt.pf)(Lt, 0, At, 0, rt.Rd.PresetNone, Ut, Vh, ch, bt) ? (this.nextKey++, this.live++, this.started = !0, new LL(this, this.session, At, tt, Rt)) : pL
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3264` → after: `L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3277) · [Before (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3264)

```diff
-         fP && (0, yP.gf)(JP, 0, 0, yP.Ed.PresetNone, yP.Ed.HasBox, 0, QR, CR, fP)
+         Rt && (0, rt.kf)(pt, 0, 0, rt.Rd.PresetNone, rt.Rd.HasBox, 0, Vh, ch, Rt)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3268-L3269` → after: `L3281-L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3281-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3281-L3282) · [Before (L3268-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3268-L3269)

```diff
-           fP = Math.min(Math.floor(RP), yP.Ed.MaxBurst);
-         if (!AP || !Object.hasOwn(yP.Zb, PP) || !(fP > 0)) return;
+           Rt = Math.min(Math.floor(ht), rt.Rd.MaxBurst);
+         if (!Lt || !Object.hasOwn(rt.nc, tt) || !(Rt > 0)) return;
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3272` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3285) · [Before (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3272)

```diff
-         Number.isFinite(QR[0] + QR[1] + QR[2]) && (0, yP.gf)(AP, 0, 0, yP.Zb[PP], yP.Ed.HasBox, fP, QR, CR, dR)
+         Number.isFinite(Vh[0] + Vh[1] + Vh[2]) && (0, rt.kf)(Lt, 0, 0, rt.nc[tt], rt.Rd.HasBox, Rt, Vh, ch, wh)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3277` → after: `L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3290) · [Before (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3277)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !PP || (0, yP.lf)(PP, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !tt || (0, rt.qf)(tt, 0)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3287` → after: `L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3300) · [Before (L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3287)

```diff
-         RP && (0, yP.nf)(RP, 0, JP) && this.live--
+         ht && (0, rt.tf)(ht, 0, pt) && this.live--
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3304` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3317) · [Before (L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3304)

```diff
-           bR(PP, this.half) && (0, yP.qf)(RP, 0, this.key, yP.Ed.HasBox, QR, CR, dR)
+           Sh(tt, this.half) && (0, rt.uf)(ht, 0, this.key, rt.Rd.HasBox, Vh, ch, wh)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3310` → after: `L3323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3323) · [Before (L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3310)

```diff
-         JP && RP !== this.rate && (0, yP.qf)(JP, 0, this.key, 0, eR, eR, UR(RP)) && (this.rate = RP, this.emitted ||= RP > 0)
+         pt && ht !== this.rate && (0, rt.uf)(pt, 0, this.key, 0, Nh, Nh, ah(ht)) && (this.rate = ht, this.emitted ||= ht > 0)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3314-L3315` → after: `L3327-L3328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3327-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3327-L3328) · [Before (L3314-L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3314-L3315)

```diff
-           RP = Math.min(Math.floor(PP), yP.Ed.MaxBurst);
-         JP && RP > 0 && (0, yP.gf)(JP, 0, this.key, yP.Ed.PresetNone, 0, RP, eR, eR, dR) && (this.emitted = !0)
+           ht = Math.min(Math.floor(tt), rt.Rd.MaxBurst);
+         pt && ht > 0 && (0, rt.kf)(pt, 0, this.key, rt.Rd.PresetNone, 0, ht, Nh, Nh, wh) && (this.emitted = !0)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3319` → after: `L3332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3332) · [Before (L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3319)

```diff
-           fP = Math.min(Math.floor(RP), yP.Ed.MaxPoints, Math.floor(JP.length / 4));
+           Rt = Math.min(Math.floor(ht), rt.Rd.MaxPoints, Math.floor(pt.length / 4));
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3321-L3322` → after: `L3334-L3335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3334-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3334-L3335) · [Before (L3321-L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3321-L3322)

```diff
-         const sP = new Uint8Array(JP.buffer, JP.byteOffset, fP * yP.Ed.PointBytes);
-         (0, yP.if)(AP, 0, this.key, fP, PP, sP) && (this.emitted = !0)
+         const At = new Uint8Array(pt.buffer, pt.byteOffset, Rt * rt.Rd.PointBytes);
+         (0, rt.nf)(Lt, 0, this.key, Rt, tt, At) && (this.emitted = !0)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3331` → after: `L3344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3344) · [Before (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3331)

```diff
-         (0, yP.qf)(RP, 0, this.key, 0, eR, eR, AP)
+         (0, rt.uf)(ht, 0, this.key, 0, Nh, Nh, Lt)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3335` → after: `L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3348) · [Before (L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3335)

```diff
-         this.stopped = !0, PP && (this.emitted ? (this.rate > 0 && (0, yP.qf)(PP, 0, this.key, 0, eR, eR, UR(0)), setTimeout((() => {
+         this.stopped = !0, tt && (this.emitted ? (this.rate > 0 && (0, rt.uf)(tt, 0, this.key, 0, Nh, Nh, ah(0)), setTimeout((() => {
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3360` → after: `L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3373) · [Before (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3360)

```diff
-         if (PP !== yP.Yc && !nP(AP[sP])) {
+         if (tt !== rt.jd && !Qt(Lt[At])) {
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3375` → after: `L3388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3388) · [Before (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3375)

```diff
-       return PP.length >= JP ? PP : new Int32Array(Math.max(JP, 2 * PP.length))
+       return tt.length >= pt ? tt : new Int32Array(Math.max(pt, 2 * tt.length))
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3387-L3389` → after: `L3400-L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3400-L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3400-L3402) · [Before (L3387-L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3387-L3389)

```diff
-         for (let PP = 0; PP + yP.Lb.BYTES <= GP;) {
-           const JP = yP.Lb.len(lP, PP);
-           AP(yP.Lb.serverId(lP, PP), GA(lP, PP, JP)), PP += yP.Lb.BYTES + (0, jP.ve)(JP)
+         for (let tt = 0; tt + rt.bc.BYTES <= Ut;) {
+           const pt = rt.bc.len(Gt, tt);
+           Lt(rt.bc.serverId(Gt, tt), eL(Gt, tt, pt)), tt += rt.bc.BYTES + (0, Tt.oe)(pt)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3397` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3410) · [Before (L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3397)

```diff
-       const SP = yP.Lb.kind(PP, JP),
+       const bt = rt.bc.kind(tt, pt),
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3400-L3404` → after: `L3413-L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3413-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3413-L3417) · [Before (L3400-L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3400-L3404)

```diff
-       const lP = yP.Lb.variation(PP, JP),
-         wP = yP.Lb.pose(PP, JP),
-         IP = yP.Lb.meta(PP, JP),
-         gP = yP.Lb.mesh(PP, JP),
-         jP = 0 !== (yP.Lb.flags(PP, JP) & yP.Ib.HasOpts),
+       const Gt = rt.bc.variation(tt, pt),
+         et = rt.bc.pose(tt, pt),
+         kt = rt.bc.meta(tt, pt),
+         mt = rt.bc.mesh(tt, pt),
+         Tt = 0 !== (rt.bc.flags(tt, pt) & rt.Zb.HasOpts),
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3408-L3412` → after: `L3421-L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3421-L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3421-L3425) · [Before (L3408-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3408-L3412)

```diff
-         variation: lP === yP.bd ? void 0 : null !== (AP = null !== (fP = null === vP || void 0 === vP ? void 0 : vP[lP]) && void 0 !== fP ? fP : null === vP || void 0 === vP ? void 0 : vP[0]) && void 0 !== AP ? AP : "default",
-         pose: wP === yP.fc ? void 0 : null !== (sP = yP.zb[wP]) && void 0 !== sP ? sP : yP.zb[0],
-         metaInfo: IP === yP.fc ? void 0 : yP.Pc[IP],
-         meshKind: gP === yP.fc ? void 0 : yP.Oc[gP],
-         meshOpts: jP ? AA.decode(new Uint8Array(PP.buffer, PP.byteOffset + JP + yP.Lb.BYTES, RP)) : void 0
+         variation: Gt === rt.ld ? void 0 : null !== (Lt = null !== (Rt = null === Ot || void 0 === Ot ? void 0 : Ot[Gt]) && void 0 !== Rt ? Rt : null === Ot || void 0 === Ot ? void 0 : Ot[0]) && void 0 !== Lt ? Lt : "default",
+         pose: et === rt.uc ? void 0 : null !== (At = rt.Rb[et]) && void 0 !== At ? At : rt.Rb[0],
+         metaInfo: kt === rt.uc ? void 0 : rt.bd[kt],
+         meshKind: mt === rt.uc ? void 0 : rt._c[mt],
+         meshOpts: Tt ? AL.decode(new Uint8Array(tt.buffer, tt.byteOffset + pt + rt.bc.BYTES, ht)) : void 0
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3425` → after: `L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3438) · [Before (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3425)

```diff
-         this.wanted = JP ? this.wanted | PP : this.wanted & ~PP;
+         this.wanted = pt ? this.wanted | tt : this.wanted & ~tt;
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3429` → after: `L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3442) · [Before (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3429)

```diff
-         null !== AP ? (0, yP.pg)(AP, 0, RP ? 1 : 0) ? (this.held = RP, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== Lt ? (0, rt.ug)(Lt, 0, ht ? 1 : 0) ? (this.held = ht, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3438` → after: `L3451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3451) · [Before (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3438)

```diff
-         return this.complete || this.fill(), null !== (JP = this.entries.get("string" === typeof PP ? PP : String(PP))) && void 0 !== JP ? JP : null
+         return this.complete || this.fill(), null !== (pt = this.entries.get("string" === typeof tt ? tt : String(tt))) && void 0 !== pt ? pt : null
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3497` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3510) · [Before (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3497)

```diff
-     var jA = RP(6854);
+     var rL = ht(7145);
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3500-L3501` → after: `L3513-L3514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3513-L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3513-L3514) · [Before (L3500-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3500-L3501)

```diff
-       if ("message" !== PP.type || PP.GI !== jA.pc.NewClientOptions || PP.payloadKind !== jP.gc.Msgpack) return null;
-       const JP = (0, eP.e)(PP.payload);
+       if ("message" !== tt.type || tt.Jk !== rL.wc.NewClientOptions || tt.payloadKind !== Tt.nc.Msgpack) return null;
+       const pt = (0, Zt.c)(tt.payload);
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3505-L3506` → after: `L3518-L3519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3518-L3519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3518-L3519) · [Before (L3505-L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3505-L3506)

```diff
-     var yA = RP(795),
-       zA = RP(40535);
+     var KL = ht(752),
+       iL = ht(40822);
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3511-L3513` → after: `L3524-L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3524-L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3524-L3526) · [Before (L3511-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3511-L3513)

```diff
-         case yP.de.ToggleMenu: {
-           const PP = yP.H[JP];
-           SP.m.lg("toggleMenu", void 0 === PP ? "inventory" : `inventory|${PP}`);
+         case rt.ne.ToggleMenu: {
+           const tt = rt.S[pt];
+           bt.m.bm("toggleMenu", void 0 === tt ? "inventory" : `inventory|${tt}`);
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3516-L3517` → after: `L3529-L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3529-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3529-L3530) · [Before (L3516-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3516-L3517)

```diff
-         case yP.de.EditBoard:
-           SP.m.lg("EditBoard", {
+         case rt.ne.EditBoard:
+           bt.m.bm("EditBoard", {
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3521-L3523` → after: `L3534-L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3534-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3534-L3536) · [Before (L3521-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3521-L3523)

```diff
-         case yP.de.EditCodeBlock:
-         case yP.de.ViewCodeBlock:
-           SP.m.lg("EditCodeBlock", {
+         case rt.ne.EditCodeBlock:
+         case rt.ne.ViewCodeBlock:
+           bt.m.bm("EditCodeBlock", {
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3525` → after: `L3538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3538) · [Before (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3525)

```diff
-             canChangePos: PP === yP.de.EditCodeBlock,
+             canChangePos: tt === rt.ne.EditCodeBlock,
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3529-L3530` → after: `L3542-L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3542-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3542-L3543) · [Before (L3529-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3529-L3530)

```diff
-         case yP.de.EditCustomLobbyBlock:
-           SP.m.lg("EditCustomLobbyBlock", {
+         case rt.ne.EditCustomLobbyBlock:
+           bt.m.bm("EditCustomLobbyBlock", {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3534-L3535` → after: `L3547-L3548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3547-L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3547-L3548) · [Before (L3534-L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3534-L3535)

```diff
-         case yP.de.OpenIronChest:
-           SP.m.lg("OpenIronChest", {
+         case rt.ne.OpenIronChest:
+           bt.m.bm("OpenIronChest", {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3539-L3540` → after: `L3552-L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3552-L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3552-L3553) · [Before (L3539-L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3539-L3540)

```diff
-         case yP.de.EditNameTag:
-           SP.m.lg("EditNameTag", null !== (lP = null === (wP = fP.held()) || void 0 === wP || null === (IP = wP.attributes.customAttributes) || void 0 === IP ? void 0 : IP.text) && void 0 !== lP ? lP : "");
+         case rt.ne.EditNameTag:
+           bt.m.bm("EditNameTag", null !== (Gt = null === (et = Rt.held()) || void 0 === et || null === (kt = et.attributes.customAttributes) || void 0 === kt ? void 0 : kt.text) && void 0 !== Gt ? Gt : "");
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3542-L3543` → after: `L3555-L3556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3555-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3555-L3556) · [Before (L3542-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3542-L3543)

```diff
-         case yP.de.EditBook: {
-           var gP, jP, zP;
+         case rt.ne.EditBook: {
+           var mt, Tt, ft;
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3545-L3547` → after: `L3558-L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3558-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3558-L3560) · [Before (L3545-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3545-L3547)

```diff
-           SP.m.lg("EditBook", {
-             pages: (0, yA.T)(null === PP || void 0 === PP || null === (jP = PP.customAttributes) || void 0 === jP ? void 0 : jP.pages),
-             title: null !== (zP = null === PP || void 0 === PP ? void 0 : PP.customDisplayName) && void 0 !== zP ? zP : "Title",
+           bt.m.bm("EditBook", {
+             pages: (0, KL.R)(null === tt || void 0 === tt || null === (Tt = tt.customAttributes) || void 0 === Tt ? void 0 : Tt.pages),
+             title: null !== (ft = null === tt || void 0 === tt ? void 0 : tt.customDisplayName) && void 0 !== ft ? ft : "Title",
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3552` → after: `L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3565) · [Before (L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3552)

```diff
-         case yP.de.CantChangeBlock:
+         case rt.ne.CantChangeBlock:
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3556-L3557` → after: `L3569-L3570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3569-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3569-L3570) · [Before (L3556-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3556-L3557)

```diff
-               fP = PP ? RP : AP;
-             (JP.getClientOption("canChange") || fP || "You cannot modify this block" !== RP) && SP.m.lg("showBottomMessage", {
+               Rt = tt ? ht : Lt;
+             (pt.getClientOption("canChange") || Rt || "You cannot modify this block" !== ht) && bt.m.bm("showBottomMessage", {
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3563-L3564` → after: `L3576-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3576-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3576-L3577) · [Before (L3563-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3563-L3564)

```diff
-         case yP.de.MiddleBarStart:
-           SP.m.lg("middleScreenBarInitiate", {
+         case rt.ne.MiddleBarStart:
+           bt.m.bm("middleScreenBarInitiate", {
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3566` → after: `L3579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3579) · [Before (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3566)

```diff
-             UP: 1 === RP[0],
+             kL: 1 === ht[0],
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3570-L3571` → after: `L3583-L3584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3583-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3583-L3584) · [Before (L3570-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3570-L3571)

```diff
-         case yP.de.MiddleBarStop:
-           SP.m.lg("middleScreenBarRemove");
+         case rt.ne.MiddleBarStop:
+           bt.m.bm("middleScreenBarRemove");
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3573-L3575` → after: `L3586-L3588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3586-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3586-L3588) · [Before (L3573-L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3573-L3575)

```diff
-         case yP.de.Hitmarker:
-           SP.m.lg("localGunHitmarker", {
-             NJ: 1 === JP
+         case rt.ne.Hitmarker:
+           bt.m.bm("localGunHitmarker", {
+             Bt: 1 === pt
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3578-L3579` → after: `L3591-L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3591-L3592) · [Before (L3578-L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3578-L3579)

```diff
-         case yP.de.ShotsLeft:
-           SP.m.lg("localPlayerNewShotsLeft", AP);
+         case rt.ne.ShotsLeft:
+           bt.m.bm("localPlayerNewShotsLeft", Lt);
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3581-L3582` → after: `L3594-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3594-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3594-L3595) · [Before (L3581-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3581-L3582)

```diff
-         case yP.de.AimingOverlay:
-           SP.m.lg("aimingOverlay", 3 === (3 & JP) ? "sniper" : "none");
+         case rt.ne.AimingOverlay:
+           bt.m.bm("aimingOverlay", 3 === (3 & pt) ? "sniper" : "none");
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3584-L3585` → after: `L3597-L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3597-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3597-L3598) · [Before (L3584-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3584-L3585)

```diff
-         case yP.de.BottomMessage:
-           SP.m.lg("showBottomMessage", JSON.parse(GP()));
+         case rt.ne.BottomMessage:
+           bt.m.bm("showBottomMessage", JSON.parse(Ut()));
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3587-L3588` → after: `L3600-L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3600-L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3600-L3601) · [Before (L3587-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3587-L3588)

```diff
-         case yP.de.Crosshair:
-           fP.inaccuracy = (0, dP.f)(AP), (0, zA.c)().crosshairAccuracy(fP.inaccuracy);
+         case rt.ne.Crosshair:
+           Rt.inaccuracy = (0, yt.f)(Lt), (0, iL.e)().crosshairAccuracy(Rt.inaccuracy);
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3590` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3603) · [Before (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3590)

```diff
-         case yP.de.ChargeStage:
+         case rt.ne.ChargeStage:
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3592-L3593` → after: `L3605-L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3605-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3605-L3606) · [Before (L3592-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3592-L3593)

```diff
-         case yP.de.EmoteWheelClose:
-           SP.m.lg("requestEmoteWheelClose");
+         case rt.ne.EmoteWheelClose:
+           bt.m.bm("requestEmoteWheelClose");
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3595-L3596` → after: `L3608-L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3608-L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3608-L3609) · [Before (L3595-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3595-L3596)

```diff
-         case yP.de.BlockMined:
-           SP.m.lg("localBlockMined");
+         case rt.ne.BlockMined:
+           bt.m.bm("localBlockMined");
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3599` → after: `L3612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3612) · [Before (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3599)

```diff
-           throw new vP.e(`UiEvent of no kind: what ${PP}`)
+           throw new Ot.c(`UiEvent of no kind: what ${tt}`)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3602-L3607` → after: `L3615-L3620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3615-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3615-L3620) · [Before (L3602-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3602-L3607)

```diff
-     var xA = RP(41932),
-       LA = RP(37107),
-       HA = RP(2449),
-       ZA = RP(40631),
-       nA = RP(37124),
-       DA = RP(6833);
+     var oL = ht(42209),
+       IL = ht(37438),
+       QL = ht(2429),
+       YL = ht(40909),
+       BL = ht(37457),
+       DL = ht(7131);
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3639` → after: `L3652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3652) · [Before (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3639)

```diff
-           return null !== AP && SP.push((0, HA.o)((PP => {
+           return null !== Lt && bt.push((0, QL.m)((tt => {
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3662` → after: `L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3675) · [Before (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3662)

```diff
-         attributes: (0, xA.e)("Gun" === (0, nA.itemTypeOf)(JP) ? {
+         attributes: (0, oL.c)("Gun" === (0, BL.itemTypeOf)(pt) ? {
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3684` → after: `L3697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3697) · [Before (L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3684)

```diff
-             displayName: null !== (AP = IP.attributes.customDisplayName) && void 0 !== AP ? AP : JP.getDisplayName(gP),
+             displayName: null !== (Lt = kt.attributes.customDisplayName) && void 0 !== Lt ? Lt : pt.getDisplayName(mt),
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3686` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3699) · [Before (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3686)

```diff
-             clipSize: null !== (fP = null !== (sP = null === (SP = IP.attributes.customAttributes) || void 0 === SP || null === (GP = SP.gunStats) || void 0 === GP ? void 0 : GP.clipSize) && void 0 !== sP ? sP : null === (lP = JP.getGunStats(gP)) || void 0 === lP ? void 0 : lP.cl … [truncated]
+             clipSize: null !== (Rt = null !== (At = null === (bt = kt.attributes.customAttributes) || void 0 === bt || null === (Ut = bt.gunStats) || void 0 === Ut ? void 0 : Ut.clipSize) && void 0 !== At ? At : null === (Gt = pt.getGunStats(mt)) || void 0 === Gt ? void 0 : Gt.cl … [truncated]
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3715` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3728) · [Before (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3715)

```diff
-               const lP = PP.craftingView(RP.station, GP, null !== (sP = null === (SP = RP.recipe) || void 0 === SP ? void 0 : SP.eI) && void 0 !== sP ? sP : 0);
+               const Gt = tt.craftingView(ht.station, Ut, null !== (At = null === (bt = ht.recipe) || void 0 === bt ? void 0 : bt.VG) && void 0 !== At ? At : 0);
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3721` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3734) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3721)

```diff
-                 let AP = yP.fb.BYTES;
+                 let Lt = rt.yb.BYTES;
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3723-L3724` → after: `L3736-L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3736-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3736-L3737) · [Before (L3723-L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3723-L3724)

```diff
-                 for (let IP = yP.fb.recipes(PP, 0); IP > 0; IP--) {
-                   const RP = yP._.flags(PP, AP),
+                 for (let kt = rt.yb.recipes(tt, 0); kt > 0; kt--) {
+                   const ht = rt.tb.flags(tt, Lt),
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3726-L3727` → after: `L3739-L3740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3739-L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3739-L3740) · [Before (L3726-L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3726-L3727)

```diff
-                       name: JP.nameOfId(yP._.item(PP, AP)),
-                       eI: yP._.recipe(PP, AP),
+                       name: pt.nameOfId(rt.tb.item(tt, Lt)),
+                       VG: rt.tb.recipe(tt, Lt),
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3729-L3731` → after: `L3742-L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3742-L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3742-L3744) · [Before (L3729-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3729-L3731)

```diff
-                       produces: yP._.produces(PP, AP),
-                       haveIngredients: 0 !== (RP & yP.W.HaveIngredients),
-                       listed: 0 !== (RP & yP.W.Listed)
+                       produces: rt.tb.produces(tt, Lt),
+                       haveIngredients: 0 !== (ht & rt.qb.HaveIngredients),
+                       listed: 0 !== (ht & rt.qb.Listed)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3733-L3735` → after: `L3746-L3748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3746-L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3746-L3748) · [Before (L3733-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3733-L3735)

```diff
-                   let SP = yP._.requires(PP, AP);
-                   for (AP += yP._.BYTES; SP > 0; SP--) {
-                     const RP = yP.bb.items(PP, AP);
+                   let bt = rt.tb.requires(tt, Lt);
+                   for (Lt += rt.tb.BYTES; bt > 0; bt--) {
+                     const ht = rt.vb.items(tt, Lt);
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3737-L3739` → after: `L3750-L3752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3750-L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3750-L3752) · [Before (L3737-L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3737-L3739)

```diff
-                       items: NA(PP, AP + yP.bb.BYTES, RP, JP),
-                       amt: yP.bb.amount(PP, AP)
-                     }), AP += yP.bb.BYTES + 2 * RP
+                       items: FL(tt, Lt + rt.vb.BYTES, ht, pt),
+                       amt: rt.vb.amount(tt, Lt)
+                     }), Lt += rt.vb.BYTES + 2 * ht
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3743-L3744` → after: `L3756-L3757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3756-L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3756-L3757) · [Before (L3743-L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3743-L3744)

```diff
-                 const sP = yP.fb.flags(PP, 0);
-                 if (null === RP.recipe || 0 === (sP & yP.cb.Detail)) return {
+                 const At = rt.yb.flags(tt, 0);
+                 if (null === ht.recipe || 0 === (At & rt.wb.Detail)) return {
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3751-L3756` → after: `L3764-L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3764-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3764-L3769) · [Before (L3751-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3751-L3756)

```diff
-                 for (let IP = yP.fb.ingredients(PP, 0); IP > 0; IP--) {
-                   const RP = yP.U.item(PP, AP),
-                     fP = yP.U.from(PP, AP),
-                     sP = yP.U.amount(PP, AP);
-                   AP += yP.U.BYTES;
-                   const lP = fP === yP.F ? null : NA(PP, AP, fP, JP);
+                 for (let kt = rt.yb.ingredients(tt, 0); kt > 0; kt--) {
+                   const ht = rt.nb.item(tt, Lt),
+                     Rt = rt.nb.from(tt, Lt),
+                     At = rt.nb.amount(tt, Lt);
+                   Lt += rt.nb.BYTES;
+                   const Gt = Rt === rt.P ? null : FL(tt, Lt, Rt, pt);
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3763` → after: `L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3776) · [Before (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3763)

```diff
-                   eI: wP
+                   VG: et
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3770-L3772` → after: `L3783-L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3783-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3783-L3785) · [Before (L3770-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3770-L3772)

```diff
-                     eI: wP,
-                     craftAllTimes: yP.fb.craftAllTimes(PP, 0),
-                     roomForOne: 0 !== (sP & yP.cb.RoomForOne),
+                     VG: et,
+                     craftAllTimes: rt.yb.craftAllTimes(tt, 0),
+                     roomForOne: 0 !== (At & rt.wb.RoomForOne),
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3795` → after: `L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3808) · [Before (L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3795)

```diff
-             for (let JP = 0; JP < yP.nd; JP++) AP.push(WA(PP.slot(JP)));
+             for (let pt = 0; pt < rt.Dd; pt++) Lt.push(sL(tt.slot(pt)));
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3805-L3806` → after: `L3818-L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3818-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3818-L3819) · [Before (L3805-L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3805-L3806)

```diff
-             if (RP > yP.nd) {
-               for (let JP = yP.nd; JP < RP; JP++) GP.push(WA(PP.slot(JP)));
+             if (ht > rt.Dd) {
+               for (let pt = rt.Dd; pt < ht; pt++) Ut.push(sL(tt.slot(pt)));
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3809-L3810` → after: `L3822-L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3822-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3822-L3823) · [Before (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3809-L3810)

```diff
-                 pos: [...PP.Ks],
-                 numSlots: RP - yP.nd,
+                 pos: [...tt.hR],
+                 numSlots: ht - rt.Dd,
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3822` → after: `L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3835) · [Before (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3822)

```diff
-           }), (0, HA.j)("creative")),
+           }), (0, QL.g)("creative")),
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3832` → after: `L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3845) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3832)

```diff
-           }), (0, HA.i)("DisplayName", "GunStats")),
+           }), (0, QL.e)("DisplayName", "GunStats")),
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3846` → after: `L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3859) · [Before (L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3846)

```diff
-             return (0, DA.u)((() => {
+             return (0, DL.y)((() => {
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3853-L3860` → after: `L3866-L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3866-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3866-L3873) · [Before (L3853-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3853-L3860)

```diff
-           hotbarSlotRequested: (0, HA.c)("setSelectedInventorySlotI"),
-           hotbarScrolled: (0, HA.c)("ScrollInventorySlot"),
-           numberKeyPressed: (0, HA.c)("numkeyPressed"),
-           inventoryDropRequested: (0, HA.c)("DropInvenItem"),
-           chestToggled: (0, HA.c)("chestToggleFromServer"),
-           chestRefreshed: (0, HA.c)("chestRefreshedFromServer", oA),
-           inventorySynced: (0, HA.c)("syncedInvenFromServer", oA),
-           enchantingTableOpened: (0, HA.c)("enchantingTable", (PP => {
+           hotbarSlotRequested: (0, QL.b)("setSelectedInventorySlotI"),
+           hotbarScrolled: (0, QL.b)("ScrollInventorySlot"),
+           numberKeyPressed: (0, QL.b)("numkeyPressed"),
+           inventoryDropRequested: (0, QL.b)("DropInvenItem"),
+           chestToggled: (0, QL.b)("chestToggleFromServer"),
+           chestRefreshed: (0, QL.b)("chestRefreshedFromServer", gL),
+           inventorySynced: (0, QL.b)("syncedInvenFromServer", gL),
+           enchantingTableOpened: (0, QL.b)("enchantingTable", (tt => {
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3863` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3876) · [Before (L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3863)

```diff
-               lG: AP
+               Vk: Lt
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3908` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3921) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3908)

```diff
-             PP.closeChest(), PP.flush(AP), SP.m.lg("chestClosedByPlayer")
+             tt.closeChest(), tt.flush(Lt), bt.m.bm("chestClosedByPlayer")
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3916` → after: `L3929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3929) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3916)

```diff
-               eI: AP,
+               VG: Lt,
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3946` → after: `L3959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3959) · [Before (L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3946)

```diff
-               if (!fP || !JP.getClientOption("canCraft") || !(0, LA.n)(AP) || (0, LA.m)(fP.attributes)) return XA;
+               if (!Rt || !pt.getClientOption("canCraft") || !(0, IL.q)(Lt) || (0, IL.p)(Rt.attributes)) return PL;
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3950` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3963) · [Before (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3950)

```diff
-               for (let GP = 0; GP < ZA.i; GP++) {
+               for (let Ut = 0; Ut < YL.e; Ut++) {
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3958` → after: `L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3971) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3958)

```diff
-                 } = (0, LA.f)(AP, GP);
+                 } = (0, IL.i)(Lt, Ut);
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3993` → after: `L4006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4006) · [Before (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3993)

```diff
-           BJP: 0,
+           pht: 0,
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3996` → after: `L4009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4009) · [Before (L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3996)

```diff
-           np: [0, 0, 0]
+           MK: [0, 0, 0]
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4003` → after: `L4016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4016) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4003)

```diff
-       AfP() {
+       JLt() {
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4012-L4013` → after: `L4025-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4025-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4025-L4026) · [Before (L4012-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4012-L4013)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (yP.t.playerFlags(PP, 0) & yP.Gd.Breaking) && yP.t.breakingProgress(PP, 0) >= 0, this.isBreaking)
-           for (let JP = 0; JP < 3; JP++) this.breaking[JP] = yP.t.breakingPos(PP, 0, JP)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (rt.y.playerFlags(tt, 0) & rt.Td.Breaking) && rt.y.breakingProgress(tt, 0) >= 0, this.isBreaking)
+           for (let pt = 0; pt < 3; pt++) this.breaking[pt] = rt.y.breakingPos(tt, 0, pt)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4017-L4018` → after: `L4030-L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4030-L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4030-L4031) · [Before (L4017-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4017-L4018)

```diff
-           JP = yP.t.targetBlockId(PP, 0);
-         if (this.hasTarget = JP !== yP._c, this.hasTarget) {
+           pt = rt.y.targetBlockId(tt, 0);
+         if (this.hasTarget = pt !== rt.kd, this.hasTarget) {
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4020-L4021` → after: `L4033-L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4033-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4033-L4034) · [Before (L4020-L4021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4020-L4021)

```diff
-           RP.BJP = JP;
-           for (let JP = 0; JP < 3; JP++) RP.position[JP] = yP.t.targetBlock(PP, 0, JP), RP.normal[JP] = yP.t.targetNormal(PP, 0, JP), RP.np[JP] = yP.t.targetAdjacent(PP, 0, JP)
+           ht.pht = pt;
+           for (let pt = 0; pt < 3; pt++) ht.position[pt] = rt.y.targetBlock(tt, 0, pt), ht.normal[pt] = rt.y.targetNormal(tt, 0, pt), ht.MK[pt] = rt.y.targetAdjacent(tt, 0, pt)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4029-L4032` → after: `L4042-L4045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4042-L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4042-L4045) · [Before (L4029-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4029-L4032)

```diff
-     var FA = RP(45163),
-       kA = RP(45149),
-       qA = RP(39974),
-       eA = RP(40080);
+     var vL = ht(45460),
+       ZL = ht(45445),
+       yL = ht(40282),
+       NL = ht(40366);
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4037` → after: `L4050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4050) · [Before (L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4037)

```diff
-         this.game = new eA.f, this.client = new eA.f, this.held = 0, this.movesFly = null
+         this.game = new NL.e, this.client = new NL.e, this.held = 0, this.movesFly = null
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4051` → after: `L4064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4064) · [Before (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4051)

```diff
-         this.game = new eA.f, this.movesFly = null
+         this.game = new NL.e, this.movesFly = null
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4057` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4070) · [Before (L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4057)

```diff
-         return (this.game._getTotalBooleanVal() ? dA : 0) | (this.client._getTotalBooleanVal() ? KA : 0)
+         return (this.game._getTotalBooleanVal() ? wL : 0) | (this.client._getTotalBooleanVal() ? xL : 0)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4065-L4066` → after: `L4078-L4079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4078-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4078-L4079) · [Before (L4065-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4065-L4066)

```diff
-         let AP = yP.Pb.Keep;
-         return null !== RP && (AP = RP ? yP.Pb.On : yP.Pb.Off), !(!PP || !(0, yP.Be)(PP, 0, AP, JP, RP ? 1 : 0)) && (this.held = JP, this.movesFly = null, !0)
+         let Lt = rt.fc.Keep;
+         return null !== ht && (Lt = ht ? rt.fc.On : rt.fc.Off), !(!tt || !(0, rt.Ke)(tt, 0, Lt, pt, ht ? 1 : 0)) && (this.held = pt, this.movesFly = null, !0)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4069` → after: `L4082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4082) · [Before (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4069)

```diff
-     var QA = RP(45283);
+     var VL = ht(45595);
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4082` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4095) · [Before (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4082)

```diff
-           JP = yP.t.viewProj;
+           pt = rt.y.viewProj;
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4090` → after: `L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4103) · [Before (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4090)

```diff
-         for (let RP = 0; RP < 3; RP++) JP[RP] = yP.t.eye(PP, 0, RP);
+         for (let ht = 0; ht < 3; ht++) pt[ht] = rt.y.eye(tt, 0, ht);
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4095` → after: `L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4108) · [Before (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4095)

```diff
-           JP = yP.t.viewProj,
+           pt = rt.y.viewProj,
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4106` → after: `L4119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4119) · [Before (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4106)

```diff
-         return yP.t.heading(this.api.apiView, 0)
+         return rt.y.heading(this.api.apiView, 0)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4109` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4122) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4109)

```diff
-         return yP.t.pitch(this.api.apiView, 0)
+         return rt.y.pitch(this.api.apiView, 0)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4112` → after: `L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4125) · [Before (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4112)

```diff
-         return yP.t.tanHalfFovX(this.api.apiView, 0)
+         return rt.y.tanHalfFovX(this.api.apiView, 0)
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4115` → after: `L4128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4128) · [Before (L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4115)

```diff
-         return yP.t.tanHalfFovY(this.api.apiView, 0)
+         return rt.y.tanHalfFovY(this.api.apiView, 0)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4138-L4140` → after: `L4151-L4153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4151-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4151-L4153) · [Before (L4138-L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4138-L4140)

```diff
-           lP = yP.t.viewProj,
-           wP = SP > 0 ? RP / SP : 0,
-           IP = SP > 0 ? -AP / SP : 0,
+           Gt = rt.y.viewProj,
+           et = bt > 0 ? ht / bt : 0,
+           kt = bt > 0 ? -Lt / bt : 0,
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4167` → after: `L4180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4180) · [Before (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4167)

```diff
-         JP && (0, QA.e)();
+         pt && (0, VL.b)();
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4169-L4172` → after: `L4182-L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4182-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4182-L4185) · [Before (L4169-L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4169-L4172)

```diff
-           AP = PP[0] - yP.t.origin(RP, 0, 0),
-           fP = PP[1] - yP.t.origin(RP, 0, 1),
-           sP = PP[2] - yP.t.origin(RP, 0, 2),
-           SP = yP.t.viewProj;
+           Lt = tt[0] - rt.y.origin(ht, 0, 0),
+           Rt = tt[1] - rt.y.origin(ht, 0, 1),
+           At = tt[2] - rt.y.origin(ht, 0, 2),
+           bt = rt.y.viewProj;
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4176` → after: `L4189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4189) · [Before (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4176)

```diff
-         return (0, GP.f)(PP, JP, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, Ut.e)(tt, pt, this.screenBandPct.x, this.screenBandPct.y)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4179` → after: `L4192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4192) · [Before (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4179)

```diff
-     var MA = RP(6864);
+     var zL = ht(7153);
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4181` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4194) · [Before (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4181)

```diff
-       tA = new Uint8Array(yP.L * yP.I);
+       EL = new Uint8Array(rt.Y * rt.V);
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4194-L4195` → after: `L4207-L4208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4207-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4207-L4208) · [Before (L4194-L4195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4194-L4195)

```diff
-         const JP = new Uint8Array(yP.L),
-           RP = new Uint8Array(yP.L);
+         const pt = new Uint8Array(rt.Y),
+           ht = new Uint8Array(rt.Y);
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4203` → after: `L4216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4216) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4203)

```diff
-           if (AP === yP.L) break;
+           if (Lt === rt.Y) break;
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4207` → after: `L4220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4220) · [Before (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4207)

```diff
-           } = UA.encodeInto(sP, tA.subarray(fP, fP + yP.I));
+           } = aL.encodeInto(At, EL.subarray(Rt, Rt + rt.V));
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4209-L4210` → after: `L4222-L4223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4222-L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4222-L4223) · [Before (L4209-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4209-L4210)

```diff
-           const lP = MA.i[SP];
-           JP[AP] = "number" === typeof lP ? lP : 0, RP[AP] = GP, AP++, fP += GP
+           const Gt = zL.f[bt];
+           pt[Lt] = "number" === typeof Gt ? Gt : 0, ht[Lt] = Ut, Lt++, Rt += Ut
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4212` → after: `L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4225) · [Before (L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4212)

```diff
-         this.held = (0, yP.ne)(PP, 0, AP, JP, RP, tA.subarray(0, fP))
+         this.held = (0, rt.ve)(tt, 0, Lt, pt, ht, EL.subarray(0, Rt))
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4218-L4219` → after: `L4231-L4232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4231-L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4231-L4232) · [Before (L4218-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4218-L4219)

```diff
-       return AP.length <= yP.I && function(PP, JP, RP, AP) {
-         return (0, IR.e)(), (0, yP.rf)(PP, JP, RP, AP)
+       return Lt.length <= rt.V && function(tt, pt, ht, Lt) {
+         return (0, Th.c)(), (0, rt.yf)(tt, pt, ht, Lt)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4222` → after: `L4235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4235) · [Before (L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4222)

```diff
-     var EA = RP(43306);
+     var tR = ht(43600);
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4228-L4230` → after: `L4241-L4243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4241-L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4241-L4243) · [Before (L4228-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4228-L4230)

```diff
-         off: yP.Id.Off,
-         key: yP.Id.Key,
-         touch: yP.Id.Touch
+         off: rt.Vd.Off,
+         key: rt.Vd.Key,
+         touch: rt.Vd.Touch
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4235-L4236` → after: `L4248-L4249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4248-L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4248-L4249) · [Before (L4235-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4235-L4236)

```diff
-         this.options = PP, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
-           if ((0, vP.j)(PP)) throw PP;
+         this.options = tt, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+           if ((0, Ot.g)(tt)) throw tt;
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4238` → after: `L4251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4251) · [Before (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4238)

```diff
-         }, this.api = PP.api, this.tables = PP.tables, this.onError = null !== (JP = PP.onError) && void 0 !== JP ? JP : PP => {
+         }, this.api = tt.api, this.tables = tt.tables, this.onError = null !== (pt = tt.onError) && void 0 !== pt ? pt : tt => {
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4291` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4304) · [Before (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4291)

```diff
-             this.xg(JP), null === (RP = PP.reportCameraFault) || void 0 === RP || RP.call(PP, JP)
+             this.Km(pt), null === (ht = tt.reportCameraFault) || void 0 === ht || ht.call(tt, pt)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4299` → after: `L4312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4312) · [Before (L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4299)

```diff
-         return this.itemSources ??= rA(this.items, this.tables, (() => this.localPlayerAlive()), this.xg), this.itemSources
+         return this.itemSources ??= uL(this.items, this.tables, (() => this.localPlayerAlive()), this.Km), this.itemSources
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4315` → after: `L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4328) · [Before (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4315)

```diff
-         return null !== JP && (RP = JP, AP = 0, fP = PP[0], sP = PP[1], SP = PP[2], (0, IR.e)(), (0, yP.ve)(RP, AP, fP, sP, SP));
+         return null !== pt && (ht = pt, Lt = 0, Rt = tt[0], At = tt[1], bt = tt[2], (0, Th.c)(), (0, rt.Ee)(ht, Lt, Rt, At, bt));
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4327` → after: `L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4340) · [Before (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4327)

```diff
-         return null !== JP && (0, yP.eg)(JP, 0, PP ? 1 : 0)
+         return null !== pt && (0, rt.fg)(pt, 0, tt ? 1 : 0)
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4331` → after: `L4344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4344) · [Before (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4331)

```diff
-         return null !== PP && (JP = PP, RP = 0, (0, IR.e)(), (0, yP.Ef)(JP, RP));
+         return null !== tt && (pt = tt, ht = 0, (0, Th.c)(), (0, rt.Of)(pt, ht));
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4343` → after: `L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4356) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4343)

```diff
-         return null !== SP && (0, yP.cf)(SP, 0, PP, JP, RP, AP, fP, sP)
+         return null !== bt && (0, rt.jf)(bt, 0, tt, pt, ht, Lt, Rt, At)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4347` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4360) · [Before (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4347)

```diff
-         return null !== JP && (0, yP.ng)(JP, 0, null !== PP && void 0 !== PP ? PP : 1 / 0)
+         return null !== pt && (0, rt.sg)(pt, 0, null !== tt && void 0 !== tt ? tt : 1 / 0)
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4352` → after: `L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4365) · [Before (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4352)

```diff
-         return null !== AP && gR(AP, RP ? jP.od : 0, PP, (0, eP.i)(JP))
+         return null !== Lt && Oh(Lt, ht ? Tt.pd : 0, tt, (0, Zt.g)(pt))
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4373` → after: `L4386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4386) · [Before (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4373)

```diff
-         this.overflowGen = yP.t.eventOverflowGen(RP, 0), this.resyncOwed = 0 !== yP.t.eventOverflowMask(RP, 0), PP.setGameHost(this), PP.setEventWalker((PP => {
+         this.overflowGen = rt.y.eventOverflowGen(ht, 0), this.resyncOwed = 0 !== rt.y.eventOverflowMask(ht, 0), tt.setGameHost(this), tt.setEventWalker((tt => {
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4381` → after: `L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4394) · [Before (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4381)

```diff
-         return "off" === this.promptWatch || this.stopped() ? null : sf(yP.t.promptEntity(this.api.apiView, 0))
+         return "off" === this.promptWatch || this.stopped() ? null : UR(rt.y.promptEntity(this.api.apiView, 0))
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4384` → after: `L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4397) · [Before (L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4384)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? yP.nc.None : yP.t.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? rt.Fc.None : rt.y.interactLabel(this.api.apiView, 0)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4387` → after: `L4400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4400) · [Before (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4387)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? 0 : yP.t.interactIcon(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? 0 : rt.y.interactIcon(this.api.apiView, 0)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4397` → after: `L4410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4410) · [Before (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4397)

```diff
-         "connection" === PP.type ? PP.phase === jP.z.Activated && PP.conn !== this.activeConn && PP.conn > this.closedThrough ? (this.endSession(), this.activeConn = PP.conn, this.endGameGrants(), this.dropGameCamera()) : PP.phase !== jP.z.Left && PP.phase !== jP.z.Closed || PP.c … [truncated]
+         "connection" === tt.type ? tt.phase === Tt.D.Activated && tt.conn !== this.activeConn && tt.conn > this.closedThrough ? (this.endSession(), this.activeConn = tt.conn, this.endGameGrants(), this.dropGameCamera()) : tt.phase !== Tt.D.Left && tt.phase !== Tt.D.Closed || tt.c … [truncated]
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4418-L4419` → after: `L4431-L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4431-L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4431-L4432) · [Before (L4418-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4418-L4419)

```diff
-             if ("message" !== PP.type || PP.GI !== jA.pc.GameCodeMessage || PP.payloadKind !== jP.gc.Msgpack) return null;
-             const JP = (0, eP.e)(PP.payload);
+             if ("message" !== tt.type || tt.Jk !== rL.wc.GameCodeMessage || tt.payloadKind !== Tt.nc.Msgpack) return null;
+             const pt = (0, Zt.c)(tt.payload);
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4432` → after: `L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4445) · [Before (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4432)

```diff
-             (0, OP.d)(PP, RP)
+             (0, st.e)(tt, ht)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4466` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4479) · [Before (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4466)

```diff
-         this.highlightOwed = null === JP ? !(0, yP.Me)(PP, 0, Rf, Rf, 0) : !(0, yP.Me)(PP, 0, JP.pos, JP.normal, 1)
+         this.highlightOwed = null === pt ? !(0, rt.Ve)(tt, 0, RR, RR, 0) : !(0, rt.Ve)(tt, 0, pt.pos, pt.normal, 1)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4479` → after: `L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4492) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4479)

```diff
-           fP = PP.gameNameWithVariation, sP = null !== (lP = (0, iP.ac)(fP)) && void 0 !== lP ? lP : void 0, SP = (0, WP.B)(PP.lobbyName), GP = (0, WP.O)(PP.lobbyName)
+           Rt = tt.gameNameWithVariation, At = null !== (Gt = (0, jt._b)(Rt)) && void 0 !== Gt ? Gt : void 0, bt = (0, lt.w)(tt.lobbyName), Ut = (0, lt.H)(tt.lobbyName)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4490` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4503) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4490)

```diff
-           IP = null !== (jP = null === (vP = this.options.gameFactory((0, iP.ec)(fP))) || void 0 === vP ? void 0 : vP(GP, SP, sP, wP)) && void 0 !== jP ? jP : {}
+           kt = null !== (Tt = null === (Ot = this.options.gameFactory((0, jt.gc)(Rt))) || void 0 === Ot ? void 0 : Ot(Ut, bt, At, et)) && void 0 !== Tt ? Tt : {}
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4492` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4505) · [Before (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4492)

```diff
-           this.xg(LP)
+           this.Km(qt)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4498` → after: `L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4511) · [Before (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4498)

```diff
-           this.xg(LP)
+           this.Km(qt)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4501` → after: `L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4514) · [Before (L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4501)

```diff
-         this.owners = pP, this.tickers = pP.filter((PP => void 0 !== PP.cg)), this.renderers = pP.filter((PP => void 0 !== PP.onAfterRender)), this.receivers = pP.filter((PP => void 0 !== PP.onReceivedMessageFromServer)), this.writeAltVeto(pP), this.writeHooks(pP), this.writePubl … [truncated]
+         this.owners = Kt, this.tickers = Kt.filter((tt => void 0 !== tt.Pm)), this.renderers = Kt.filter((tt => void 0 !== tt.onAfterRender)), this.receivers = Kt.filter((tt => void 0 !== tt.onReceivedMessageFromServer)), this.writeAltVeto(Kt), this.writeHooks(Kt), this.writePubl … [truncated]
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4527` → after: `L4540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4540) · [Before (L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4527)

```diff
-           this.round(this.tickers, Sf), (0, DA.b)(performance.now() - PP)
+           this.round(this.tickers, GR), (0, DL.c)(performance.now() - tt)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4537-L4539` → after: `L4550-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4550-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4550-L4552) · [Before (L4537-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4537-L4539)

```diff
-           AP = yP.t.frameMs(RP, 0);
-         qA.i.frame(AP, yP.t.heading(RP, 0), yP.t.pitch(RP, 0), qA.g[PP]);
-         const fP = (0, DA.h)(PP, AP);
+           Lt = rt.y.frameMs(ht, 0);
+         yL.n.frame(Lt, rt.y.heading(ht, 0), rt.y.pitch(ht, 0), yL.k[tt]);
+         const Rt = (0, DL.l)(tt, Lt);
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4543` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4556) · [Before (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4543)

```diff
-             (0, zA.c)().turnDamageIndicators(PP.cameraHeading), (0, zA.c)().turnSoundCues(PP.cameraHeading)
+             (0, iL.e)().turnDamageIndicators(tt.cameraHeading), (0, iL.e)().turnSoundCues(tt.cameraHeading)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4554` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4567) · [Before (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4554)

```diff
-           this.xg(SP)
+           this.Km(bt)
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4556` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4569) · [Before (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4556)

```diff
-         this.showZoom(), this.items.flush(this.xg), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.Km), this.writePromptWatch(), this.writeCustomButtons();
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4558` → after: `L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4571) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4558)

```diff
-         this.ticks = 0, (0, DA.g)(sP, PP, fP, this.xg)
+         this.ticks = 0, (0, DL.i)(At, tt, Rt, this.Km)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4565` → after: `L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4578) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4565)

```diff
-           JP = yP.t.eventOverflowGen(PP, 0),
+           pt = rt.y.eventOverflowGen(tt, 0),
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4569` → after: `L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4582) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4569)

```diff
-         const AP = yP.t.eventOverflowMask(PP, 0),
+         const Lt = rt.y.eventOverflowMask(tt, 0),
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4571` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4584) · [Before (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4571)

```diff
-         0 === AP || null === fP || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, yP.Ae)(fP, 0, AP);
+         0 === Lt || null === Rt || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, rt.Ie)(Rt, 0, Lt);
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4578` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4591) · [Before (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4578)

```diff
-         if (PP === yP.ec.Director) try {
+         if (tt === rt.sc.Director) try {
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4581` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4594) · [Before (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4581)

```diff
-           return this.xg(wP), yP.jb.None
+           return this.Km(et), rt.Bb.None
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4583` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4596) · [Before (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4583)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return PP === yP.ec.AltVeto ? yP.k.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return tt === rt.sc.AltVeto ? rt.o.Allow : 0;
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4587` → after: `L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4600) · [Before (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4587)

```diff
-           throw (0, vP.j)(wP) && (this.fault = wP), wP
+           throw (0, Ot.g)(et) && (this.fault = et), et
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4600-L4601` → after: `L4613-L4614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4613-L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4613-L4614) · [Before (L4600-L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4600-L4601)

```diff
-           case yP.ec.AltVeto:
-           case yP.ec.AltAction: {
+           case rt.sc.AltVeto:
+           case rt.sc.AltAction: {
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4606` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4619) · [Before (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4606)

```diff
-             if (PP === yP.ec.AltAction) return this.first((PP => {
+             if (tt === rt.sc.AltAction) return this.first((tt => {
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4614` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4627) · [Before (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4614)

```diff
-             return "preventAction" === pP ? yP.k.Prevent : "preventPlacement" === pP ? yP.k.PreventPlacement : yP.k.Allow
+             return "preventAction" === Kt ? rt.o.Prevent : "preventPlacement" === Kt ? rt.o.PreventPlacement : rt.o.Allow
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4616` → after: `L4629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4629) · [Before (L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4616)

```diff
-           case yP.ec.Click: {
+           case rt.sc.Click: {
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4618-L4619` → after: `L4631-L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4631-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4631-L4632) · [Before (L4618-L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4618-L4619)

```diff
-               IP = 0 !== (PP & yP.P.Alt),
-               gP = 0 !== (PP & yP.P.HasPos),
+               kt = 0 !== (tt & rt.gb.Alt),
+               mt = 0 !== (tt & rt.gb.HasPos),
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4623` → after: `L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4636) · [Before (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4623)

```diff
-               LP = 0 !== (PP & yP.P.Up),
+               qt = 0 !== (tt & rt.gb.Up),
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4625` → after: `L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4638) · [Before (L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4625)

```diff
-             if (0 === (PP & yP.P.AttackOnly) && this.first((PP => {
+             if (0 === (tt & rt.gb.AttackOnly) && this.first((tt => {
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4638` → after: `L4651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4651) · [Before (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4638)

```diff
-           case yP.ec.ChangeBlock: {
+           case rt.sc.ChangeBlock: {
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4646` → after: `L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4659) · [Before (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4646)

```diff
-           case yP.ec.DropItem: {
+           case rt.sc.DropItem: {
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4654` → after: `L4667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4667) · [Before (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4654)

```diff
-             return this.onError(new Error(`Unknown game call kind ${PP}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${tt}`)), 0
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4658` → after: `L4671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4671) · [Before (L4658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4658)

```diff
-         const GP = fP === yP.Uc ? null : uA.decode(this.api.eventBytes(sP, Math.min(fP, SP)));
+         const Ut = Rt === rt.fd ? null : pR.decode(this.api.eventBytes(At, Math.min(Rt, bt)));
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4660-L4662` → after: `L4673-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4673-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4673-L4675) · [Before (L4660-L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4660-L4662)

```diff
-           Ds: [PP, JP, RP],
-           Ts: AP,
-           hs: GP
+           AA: [tt, pt, ht],
+           bA: Lt,
+           UA: Ut
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4670` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4683) · [Before (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4670)

```diff
-         })), this.lg("blockChangeRefused", null), this.lg("EditBoard", {
+         })), this.bm("blockChangeRefused", null), this.bm("EditBoard", {
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4672` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4685) · [Before (L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4672)

```diff
-         }), this.lg("EditCodeBlock", {
+         }), this.bm("EditCodeBlock", {
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4678` → after: `L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4691) · [Before (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4678)

```diff
-         PP === yP.uc.ChestOpened ? this.items.chestOpened(RP, AP, fP) : PP !== yP.uc.Synced && PP !== yP.uc.ChestClosed && PP !== yP.uc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         tt === rt.Mc.ChestOpened ? this.items.chestOpened(ht, Lt, Rt) : tt !== rt.Mc.Synced && tt !== rt.Mc.ChestClosed && tt !== rt.Mc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4681-L4682` → after: `L4694-L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4694-L4695) · [Before (L4681-L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4681-L4682)

```diff
-               case yP.uc.Synced:
-                 SP.m.lg("syncedInvenFromServer");
+               case rt.Mc.Synced:
+                 bt.m.bm("syncedInvenFromServer");
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4684-L4686` → after: `L4697-L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4697-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4697-L4699) · [Before (L4684-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4684-L4686)

```diff
-               case yP.uc.ChestOpened:
-               case yP.uc.ChestClosed:
-                 SP.m.lg("chestToggleFromServer", PP === yP.uc.ChestOpened, !0);
+               case rt.Mc.ChestOpened:
+               case rt.Mc.ChestClosed:
+                 bt.m.bm("chestToggleFromServer", tt === rt.Mc.ChestOpened, !0);
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4688-L4689` → after: `L4701-L4702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4701-L4702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4701-L4702) · [Before (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4688-L4689)

```diff
-               case yP.uc.ChestRefreshed:
-                 SP.m.lg("chestRefreshedFromServer");
+               case rt.Mc.ChestRefreshed:
+                 bt.m.bm("chestRefreshedFromServer");
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4691-L4693` → after: `L4704-L4706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4704-L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4704-L4706) · [Before (L4691-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4691-L4693)

```diff
-               case yP.uc.EnchantingTable:
-                 SP.m.lg("enchantingTable", {
-                   lG: AP,
+               case rt.Mc.EnchantingTable:
+                 bt.m.bm("enchantingTable", {
+                   Vk: Lt,
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4697-L4698` → after: `L4710-L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4710-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4710-L4711) · [Before (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4697-L4698)

```diff
-               case yP.uc.HotbarRequest:
-                 SP.m.lg("setSelectedInventorySlotI", JP, !0);
+               case rt.Mc.HotbarRequest:
+                 bt.m.bm("setSelectedInventorySlotI", pt, !0);
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4700-L4701` → after: `L4713-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4713-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4713-L4714) · [Before (L4700-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4700-L4701)

```diff
-               case yP.uc.Scrolled:
-                 SP.m.lg("ScrollInventorySlot", JP);
+               case rt.Mc.Scrolled:
+                 bt.m.bm("ScrollInventorySlot", pt);
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4703-L4704` → after: `L4716-L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4716-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4716-L4717) · [Before (L4703-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4703-L4704)

```diff
-               case yP.uc.NumberKey:
-                 SP.m.lg("numkeyPressed", JP + 1);
+               case rt.Mc.NumberKey:
+                 bt.m.bm("numkeyPressed", pt + 1);
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4706-L4707` → after: `L4719-L4720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4719-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4719-L4720) · [Before (L4706-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4706-L4707)

```diff
-               case yP.uc.DropRequested:
-                 SP.m.lg("DropInvenItem", 0 !== JP);
+               case rt.Mc.DropRequested:
+                 bt.m.bm("DropInvenItem", 0 !== pt);
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4710` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4723) · [Before (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4710)

```diff
-                 throw new vP.e(`InventoryEvent of no kind: what ${PP}`)
+                 throw new Ot.c(`InventoryEvent of no kind: what ${tt}`)
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4719` → after: `L4732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4732) · [Before (L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4719)

```diff
-         this.lg("shotPlayer", {
+         this.bm("shotPlayer", {
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4723` → after: `L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4736) · [Before (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4723)

```diff
-           distance: RP
+           LO: ht
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4727-L4729` → after: `L4740-L4742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4740-L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4740-L4742) · [Before (L4727-L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4727-L4729)

```diff
-         this.lg("closeShopOnDamaged", null), this.guard((() => {
-           SP.m.lg("damagedByOtherPlayer", {
-             JJ: null,
+         this.bm("closeShopOnDamaged", null), this.guard((() => {
+           bt.m.bm("damagedByOtherPlayer", {
+             TA: null,
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4731` → after: `L4744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4744) · [Before (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4731)

```diff
-             Ls: PP
+             ih: tt
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4737-L4738` → after: `L4750-L4751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4750-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4750-L4751) · [Before (L4737-L4738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4737-L4738)

```diff
-           SP.m.lg("yourAttackHit", {
-             NJ: AP,
+           bt.m.bm("yourAttackHit", {
+             Bt: Lt,
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4745` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4758) · [Before (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4745)

```diff
-         this.localPhysicsType = PP, this.lg("PlayerPhysicsTypeUpdate", PP)
+         this.localPhysicsType = tt, this.bm("PlayerPhysicsTypeUpdate", tt)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4749` → after: `L4762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4762) · [Before (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4749)

```diff
-           PP === jP.Dd.UPDATE ? (0, XP.h)(JP, {
+           tt === Tt.Bd.UPDATE ? (0, Wt.h)(pt, {
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4754` → after: `L4767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4767) · [Before (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4754)

```diff
-           }) : rP.d.remove(JP)
+           }) : dt.c.remove(pt)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4761` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4774) · [Before (L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4761)

```diff
-         this.lg("showBottomMessage", {
+         this.bm("showBottomMessage", {
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4768` → after: `L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4781) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4768)

```diff
-         this.lg("showBottomMessage", EA.b)
+         this.bm("showBottomMessage", tR.e)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4772` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4785) · [Before (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4772)

```diff
-         !this.zoomUnshown || PP && this.zoomHeld || (this.zoomUnshown = !1, this.lg("cameraZoomSet", this.zoom)), this.zoomHeld = PP
+         !this.zoomUnshown || tt && this.zoomHeld || (this.zoomUnshown = !1, this.bm("cameraZoomSet", this.zoom)), this.zoomHeld = tt
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4777-L4781` → after: `L4790-L4794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4790-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4790-L4794) · [Before (L4777-L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4777-L4781)

```diff
-             JJ: JP,
-             RJ: RP
-           } = (0, FA.e)(kA.p, PP);
-           SP.m.lg("damagedByOtherPlayer", {
-             JJ: JP,
+             TA: pt,
+             OA: ht
+           } = (0, vL.e)(ZL.t, tt);
+           bt.m.bm("damagedByOtherPlayer", {
+             TA: pt,
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4802` → after: `L4815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4815) · [Before (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4802)

```diff
-                   mode: yP.fe.All,
+                   mode: rt.oe.All,
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4806-L4807` → after: `L4819-L4820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4819-L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4819-L4820) · [Before (L4806-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4806-L4807)

```diff
-               } return AP ? RP.size > yP.Kc ? {
-               mode: yP.fe.All,
+               } return Lt ? ht.size > rt.Xc ? {
+               mode: rt.oe.All,
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4810` → after: `L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4823) · [Before (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4810)

```diff
-               mode: yP.fe.Filter,
+               mode: rt.oe.Filter,
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4813` → after: `L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4826) · [Before (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4813)

```diff
-               mode: yP.fe.Off,
+               mode: rt.oe.Off,
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4819` → after: `L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4832) · [Before (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4819)

```diff
-             mode: yP.fe.All,
+             mode: rt.oe.All,
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4823` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4836) · [Before (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4823)

```diff
-         if (RP.mode === yP.fe.Off && !this.vetoSet) return;
+         if (ht.mode === rt.oe.Off && !this.vetoSet) return;
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4825` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4838) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4825)

```diff
-         (0, yP.Of)(JP, 0, RP.mode, RP.roots.length, AP) ? this.vetoSet = RP.mode !== yP.fe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, rt.Sf)(pt, 0, ht.mode, ht.roots.length, Lt) ? this.vetoSet = ht.mode !== rt.oe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4838` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4851) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4838)

```diff
-           for (const RP of PP) RP.onPlayerAltAction && (JP |= 1 << yP.ec.AltAction), (RP.onPlayerClick || RP.onPlayerClickUp || RP.onPlayerAttackEntity) && (JP |= 1 << yP.ec.Click), RP.onPlayerChangeBlock && (JP |= 1 << yP.ec.ChangeBlock), RP.onPlayerDropItem && (JP |= 1 << yP.ec … [truncated]
+           for (const ht of tt) ht.onPlayerAltAction && (pt |= 1 << rt.sc.AltAction), (ht.onPlayerClick || ht.onPlayerClickUp || ht.onPlayerAttackEntity) && (pt |= 1 << rt.sc.Click), ht.onPlayerChangeBlock && (pt |= 1 << rt.sc.ChangeBlock), ht.onPlayerDropItem && (pt |= 1 << rt.sc … [truncated]
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4841` → after: `L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4854) · [Before (L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4841)

```diff
-         (0 !== RP || this.hooksSet) && ((0, yP.Zf)(JP, 0, RP) ? this.hooksSet = 0 !== RP : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== ht || this.hooksSet) && ((0, rt._f)(pt, 0, ht) ? this.hooksSet = 0 !== ht : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4850` → after: `L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4863) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4850)

```diff
-         JP !== this.promptWatchSent && PP && !this.stopped() && (0, yP.rg)(PP, 0, Af[JP]) && (this.promptWatchSent = JP)
+         pt !== this.promptWatchSent && tt && !this.stopped() && (0, rt.vg)(tt, 0, AR[pt]) && (this.promptWatchSent = pt)
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4854` → after: `L4867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4867) · [Before (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4854)

```diff
-         JP && PP !== this.writtenPublicLobby && ((0, yP.ig)(JP, 0, PP ? 1 : 0) ? this.writtenPublicLobby = PP : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         pt && tt !== this.writtenPublicLobby && ((0, rt.jg)(pt, 0, tt ? 1 : 0) ? this.writtenPublicLobby = tt : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4858` → after: `L4871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4871) · [Before (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4858)

```diff
-         JP && ((0, yP.$f)(JP, 0, null === PP ? 0 : 1, null === PP ? Jf : Pf.encode(PP)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         pt && ((0, rt.ag)(pt, 0, null === tt ? 0 : 1, null === tt ? LR : hR.encode(tt)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4868` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4881) · [Before (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4868)

```diff
-             this.xg(RP)
+             this.Km(ht)
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4874` → after: `L4887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4887) · [Before (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4874)

```diff
-           SP.m.lg(PP, JP)
+           bt.m.bm(tt, pt)
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4881` → after: `L4894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4894) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4881)

```diff
-           this.xg(PP)
+           this.Km(tt)
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4888` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4901) · [Before (L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4888)

```diff
-           this.xg(PP)
+           this.Km(tt)
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4893` → after: `L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4906) · [Before (L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4893)

```diff
-         this.sessionLive = !1, this.localPhysicsType = YP.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = Ct.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4923` → after: `L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4936) · [Before (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4923)

```diff
-         void 0 !== JP && this.xg(JP)
+         void 0 !== pt && this.Km(pt)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4933` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4946) · [Before (L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4933)

```diff
-             RP ? this.onError(fP) : this.xg(fP)
+             ht ? this.onError(Rt) : this.Km(Rt)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4941` → after: `L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4954) · [Before (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4941)

```diff
-           this.xg(JP)
+           this.Km(pt)
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4947` → after: `L4960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4960) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4947)

```diff
-       return PP === yP.Wc ? null : String(PP)
+       return tt === rt.hd ? null : String(tt)
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4951` → after: `L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4964) · [Before (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4951)

```diff
-       PP.cg(jP.ud)
+       tt.Pm(Tt.wd)
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4975-L4980` → after: `L4988-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4988-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4988-L4993) · [Before (L4975-L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4975-L4980)

```diff
-     var wf = RP(43020),
-       If = RP(40015),
-       gf = RP(6921),
-       jf = RP(40053),
-       vf = RP(40004),
-       yf = RP(40044);
+     var mR = ht(43298),
+       TR = ht(40321),
+       OR = ht(7199),
+       rR = ht(40351),
+       fR = ht(40308),
+       KR = ht(40338);
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4984` → after: `L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4997) · [Before (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4984)

```diff
-           src: [...(0, vf.w)(PP).src],
+           src: [...(0, fR.s)(tt).src],
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4989` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5002) · [Before (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4989)

```diff
-       return JP.load = () => (JP._preload = !0, (0, yf.c)(PP), RP()), JP
+       return pt.load = () => (pt._preload = !0, (0, KR.f)(tt), ht()), pt
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5017` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5030) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5017)

```diff
-         (0, jf.g)(PP)
+         (0, rR.c)(tt)
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5020` → after: `L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5033) · [Before (L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5020)

```diff
-         (0, ZJ.c)(PP, JP, RP)
+         (0, Qp.e)(tt, pt, ht)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5023-L5024` → after: `L5036-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5036-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5036-L5037) · [Before (L5023-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5023-L5024)

```diff
-     var Hf = RP(40312),
-       Zf = RP(43294);
+     var QR = ht(40628),
+       YR = ht(43580);
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5033` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5046) · [Before (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5033)

```diff
-       return Df ??= new Zf.e(new Hf.d(Tf)), Df
+       return DR ??= new YR.b(new QR.d(MR)), DR
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5042` → after: `L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5055) · [Before (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5042)

```diff
-       AP.e.get("scriptedCameraFacing") !== PP && AP.e.set({
+       Lt.b.get("scriptedCameraFacing") !== tt && Lt.b.set({
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5046-L5051` → after: `L5059-L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5059-L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5059-L5064) · [Before (L5046-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5046-L5051)

```diff
-     var Wf = RP(11763),
-       mf = RP(11693),
-       Of = RP(43318),
-       rf = RP(45418),
-       Xf = RP(5441);
-     const of = Object.entries(yP.ac).reduce(((PP, JP) => {
+     var XR = ht(12051),
+       sR = ht(11984),
+       dR = ht(43616),
+       WR = ht(45701),
+       uR = ht(5678);
+     const PR = Object.entries(rt.rc).reduce(((tt, pt) => {
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5058` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5071) · [Before (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5058)

```diff
-       return 0 !== ((null !== (RP = PP.itemFlags[JP]) && void 0 !== RP ? RP : 0) & yP.wc.Stackable)
+       return 0 !== ((null !== (ht = tt.itemFlags[pt]) && void 0 !== ht ? ht : 0) & rt.Pc.Stackable)
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5069` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5082) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5069)

```diff
-         harvestType: (PP, JP) => of [PP.blockHarvestTypes[JP]],
+         harvestType: (tt, pt) => PR[tt.blockHarvestTypes[pt]],
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5072` → after: `L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5085) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5072)

```diff
-           return RP === yP.Ec ? void 0 : RP
+           return ht === rt.Tc ? void 0 : ht
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5076-L5077` → after: `L5089-L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5089-L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5089-L5090) · [Before (L5076-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5076-L5077)

```diff
-           const AP = null !== (RP = PP.itemHarvests[JP]) && void 0 !== RP ? RP : 0;
-           return 0 !== AP ? of [AP] : void 0 === (0, nA.harvestsNullLevelOf)(JP) ? void 0 : null
+           const Lt = null !== (ht = tt.itemHarvests[pt]) && void 0 !== ht ? ht : 0;
+           return 0 !== Lt ? PR[Lt] : void 0 === (0, BL.harvestsNullLevelOf)(pt) ? void 0 : null
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5081-L5082` → after: `L5094-L5095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5094-L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5094-L5095) · [Before (L5081-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5081-L5082)

```diff
-           const fP = null !== (RP = PP.itemLevels[JP]) && void 0 !== RP ? RP : yP.Ec;
-           return fP !== yP.Ec ? fP : null !== (AP = (0, nA.harvestsNullLevelOf)(JP)) && void 0 !== AP ? AP : void 0
+           const Rt = null !== (ht = tt.itemLevels[pt]) && void 0 !== ht ? ht : rt.Tc;
+           return Rt !== rt.Tc ? Rt : null !== (Lt = (0, BL.harvestsNullLevelOf)(pt)) && void 0 !== Lt ? Lt : void 0
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5103` → after: `L5116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5116) · [Before (L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5103)

```diff
-           if (void 0 === JP) throw new Error(`No item is named ${PP}, an item's root`);
+           if (void 0 === pt) throw new Error(`No item is named ${tt}, an item's root`);
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5114-L5121` → after: `L5127-L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5127-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5127-L5134) · [Before (L5114-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5114-L5121)

```diff
-           blockFlags: qf(fP, yP.B.BYTES, yP.B.flags),
-           blockHarvestTypes: qf(fP, yP.B.BYTES, yP.B.harvestType),
-           blockHarvestLevels: qf(fP, yP.B.BYTES, yP.B.harvestLevel),
-           blockAttachedTops: ef(fP, yP.B.BYTES, yP.B.attachedTop),
-           itemFlags: qf(sP, yP.Ac.BYTES, yP.Ac.flags),
-           itemHarvests: qf(sP, yP.Ac.BYTES, yP.Ac.harvests),
-           itemLevels: qf(sP, yP.Ac.BYTES, yP.Ac.level)
-         }, (0, Xf.k)(Object.freeze(AP)), (0, rf.f)()
+           blockFlags: vR(Rt, rt.H.BYTES, rt.H.flags),
+           blockHarvestTypes: vR(Rt, rt.H.BYTES, rt.H.harvestType),
+           blockHarvestLevels: vR(Rt, rt.H.BYTES, rt.H.harvestLevel),
+           blockAttachedTops: ZR(Rt, rt.H.BYTES, rt.H.attachedTop),
+           itemFlags: vR(At, rt.Sc.BYTES, rt.Sc.flags),
+           itemHarvests: vR(At, rt.Sc.BYTES, rt.Sc.harvests),
+           itemLevels: vR(At, rt.Sc.BYTES, rt.Sc.level)
+         }, (0, uR.j)(Object.freeze(Lt)), (0, WR.d)()
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5124-L5126` → after: `L5137-L5139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5137-L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5137-L5139) · [Before (L5124-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5124-L5126)

```diff
-         if ("number" === typeof PP) return void 0 === (0, Xf.f)(PP) ? void 0 : PP;
-         const JP = (0, Xf.b)(PP);
-         return void 0 === JP && Ff.test(PP) ? void 0 === (0, Xf.f)(+PP) ? void 0 : +PP : JP
+         if ("number" === typeof tt) return void 0 === (0, uR.d)(tt) ? void 0 : tt;
+         const pt = (0, uR.c)(tt);
+         return void 0 === pt && FR.test(tt) ? void 0 === (0, uR.d)(+tt) ? void 0 : +tt : pt
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5129` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5142) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5129)

```diff
-         if (!PP || PP === Wf.e) return Wf.i;
+         if (!tt || tt === XR.b) return XR.c;
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5131` → after: `L5144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5144) · [Before (L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5131)

```diff
-         if (void 0 === JP) throw new Error(`Item ${PP} not found in registry`);
+         if (void 0 === pt) throw new Error(`Item ${tt} not found in registry`);
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5135` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5148) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5135)

```diff
-         return 0 !== PP && void 0 !== (0, Xf.f)(PP) ? this.metaOf(PP).rootId : PP
+         return 0 !== tt && void 0 !== (0, uR.d)(tt) ? this.metaOf(tt).rootId : tt
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5138` → after: `L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5151) · [Before (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5138)

```diff
-         return this.metas[PP] ??= (0, mf.j)((0, Xf.f)(PP), PP, this.rootIdOf, (0, nA.rootMetaDescOf)(PP))
+         return this.metas[tt] ??= (0, sR.j)((0, uR.d)(tt), tt, this.rootIdOf, (0, BL.rootMetaDescOf)(tt))
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5141` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5154) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5141)

```diff
-         if (!PP || PP === Wf.e) return 0;
+         if (!tt || tt === XR.b) return 0;
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5143` → after: `L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5156) · [Before (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5143)

```diff
-         if (void 0 === JP) throw new Error(`Invalid block name. You sent ${PP}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === pt) throw new Error(`Invalid block name. You sent ${tt}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5147` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5160) · [Before (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5147)

```diff
-         if (!PP || PP === Wf.e) return Wf.e;
+         if (!tt || tt === XR.b) return XR.b;
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5149-L5150` → after: `L5162-L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5162-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5162-L5163) · [Before (L5149-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5149-L5150)

```diff
-         if (void 0 === JP) throw new Error(`Item ${PP} not found in registry`);
-         return (0, Xf.f)(JP)
+         if (void 0 === pt) throw new Error(`Item ${tt} not found in registry`);
+         return (0, uR.d)(pt)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5154` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5167) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5154)

```diff
-         if (PP === Wf.e) return 0;
+         if (tt === XR.b) return 0;
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5158-L5159` → after: `L5171-L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5171-L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5171-L5172) · [Before (L5158-L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5158-L5159)

```diff
-             AP = JP > 0 ? (0, Xf.b)(PP.slice(0, JP)) : void 0;
-           RP = void 0 !== AP && this.isBlockId(AP) && (0, nA.rootMetaDescOf)(AP) === PP ? AP : void 0
+             Lt = pt > 0 ? (0, uR.c)(tt.slice(0, pt)) : void 0;
+           ht = void 0 !== Lt && this.isBlockId(Lt) && (0, BL.rootMetaDescOf)(Lt) === tt ? Lt : void 0
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5162` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5175) · [Before (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5162)

```diff
-         if (!JP) throw new Error(`Invalid block name. You sent ${PP}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!pt) throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5169` → after: `L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5182) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5169)

```diff
-         return 0 !== PP && (0, Xf.f)(PP) || Wf.e
+         return 0 !== tt && (0, uR.d)(tt) || XR.b
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5177` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5190) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5177)

```diff
-           name: (0, Xf.f)(JP),
+           name: (0, uR.d)(pt),
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5187` → after: `L5200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5200) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5187)

```diff
-         if (Of.c.has(JP)) {
+         if (dR.d.has(pt)) {
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5189` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5202) · [Before (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5189)

```diff
-             AP = this.options.get((0, Of.d)(RP, JP));
+             Lt = this.options.get((0, dR.e)(ht, pt));
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5203-L5204` → after: `L5216-L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5216-L5217) · [Before (L5203-L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5203-L5204)

```diff
-           throw new Error(`ClientApi.${PP} is not available yet in the wasm client (${JP})`)
-         }(`getItemStat("${PP}")`, `a table of the stat: the wasm client answers ${Object.keys(kf).join(", ")}`), JP
+           throw new Error(`ClientApi.${tt} is not available yet in the wasm client (${pt})`)
+         }(`getItemStat("${tt}")`, `a table of the stat: the wasm client answers ${Object.keys(nR).join(", ")}`), pt
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5209` → after: `L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5222) · [Before (L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5209)

```diff
-         return null !== fP && void 0 !== fP || "displayName" !== JP ? fP : this.getItemName(PP)
+         return null !== Rt && void 0 !== Rt || "displayName" !== pt ? Rt : this.getItemName(tt)
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5215` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5228) · [Before (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5215)

```diff
-         return this.getClientOption(`${PP}GunStats`)
+         return this.getClientOption(`${tt}GunStats`)
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5222` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5235) · [Before (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5222)

```diff
-         return 0 !== ((null !== (JP = this.props.blockFlags[PP]) && void 0 !== JP ? JP : 0) & yP.x.Solid)
+         return 0 !== ((null !== (pt = this.props.blockFlags[tt]) && void 0 !== pt ? pt : 0) & rt.G.Solid)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5229` → after: `L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5242) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5229)

```diff
-         return 0 !== ((null !== (JP = this.props.blockFlags[PP]) && void 0 !== JP ? JP : 0) & yP.x.Fluid)
+         return 0 !== ((null !== (pt = this.props.blockFlags[tt]) && void 0 !== pt ? pt : 0) & rt.G.Fluid)
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5233` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5246) · [Before (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5233)

```diff
-         return 0 !== ((null !== (JP = this.props.blockFlags[PP]) && void 0 !== JP ? JP : 0) & yP.x.PlaceOver)
+         return 0 !== ((null !== (pt = this.props.blockFlags[tt]) && void 0 !== pt ? pt : 0) & rt.G.PlaceOver)
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5237` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5250) · [Before (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5237)

```diff
-         return null !== (JP = this.props.blockAttachedTops[PP]) && void 0 !== JP ? JP : 0
+         return null !== (pt = this.props.blockAttachedTops[tt]) && void 0 !== pt ? pt : 0
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5254-L5256` → after: `L5267-L5269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5267-L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5267-L5269) · [Before (L5254-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5254-L5256)

```diff
-               for (let PP = 0; PP + yP.Vd.BYTES <= sP; PP += yP.Vd.BYTES) GP.push(Object.freeze({
-                 item: JP.nameOfId(yP.Vd.item(SP, PP)),
-                 amt: yP.Vd.amount(SP, PP)
+               for (let tt = 0; tt + rt.ge.BYTES <= At; tt += rt.ge.BYTES) Ut.push(Object.freeze({
+                 item: pt.nameOfId(rt.ge.item(bt, tt)),
+                 amt: rt.ge.amount(bt, tt)
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5276-L5282` → after: `L5289-L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5289-L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5289-L5295) · [Before (L5276-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5276-L5282)

```diff
-     var Qf = RP(39746),
-       Cf = RP(37075),
-       Mf = RP(37270),
-       Uf = RP(11319),
-       tf = RP(40203),
-       bf = RP(44041),
-       Vf = RP(55233);
+     var xR = ht(40044),
+       HR = ht(37414),
+       VR = ht(37581),
+       cR = ht(11620),
+       zR = ht(40530),
+       aR = ht(44344),
+       ER = ht(55336);
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5290` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5303) · [Before (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5290)

```diff
-       return JP.byteLength < jP.Ec ? JP : JP.subarray(0, jP.Ec - 1)
+       return pt.byteLength < Tt.Jc ? pt : pt.subarray(0, Tt.Jc - 1)
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5298` → after: `L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5311) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5298)

```diff
-         this.keyframesVersion = Ef, this.reloadFrom = null !== (PP = null === (JP = this.view()) || void 0 === JP ? void 0 : JP.version) && void 0 !== PP ? PP : Ef
+         this.keyframesVersion = SR, this.reloadFrom = null !== (tt = null === (pt = this.view()) || void 0 === pt ? void 0 : pt.version) && void 0 !== tt ? tt : SR
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5301` → after: `L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5314) · [Before (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5301)

```diff
-         const JP = 1 === this.deps.core.FlP(PP);
+         const pt = 1 === this.deps.core.jGt(tt);
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5322` → after: `L5335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5335) · [Before (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5322)

```diff
-         this.deps.replay.setCameraMode(Vf.b.indexOf(PP))
+         this.deps.replay.setCameraMode(ER.d.indexOf(tt))
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5326` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5339) · [Before (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5326)

```diff
-         const JP = yP.t.replayViewPtr(this.deps.apiView(), 0);
+         const pt = rt.y.replayViewPtr(this.deps.apiView(), 0);
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5328-L5329` → after: `L5341-L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5341-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5341-L5342) · [Before (L5328-L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5328-L5329)

```diff
-         const RP = new DataView(this.deps.buffer(), JP, yP.Pd.BYTES),
-           AP = yP.Pd.version(RP, 0),
+         const ht = new DataView(this.deps.buffer(), pt, rt.Yd.BYTES),
+           Lt = rt.Yd.version(ht, 0),
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5332` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5345) · [Before (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5332)

```diff
-         const sP = yP.Pd.markIn(RP, 0),
+         const At = rt.Yd.markIn(ht, 0),
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5335-L5340` → after: `L5348-L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5348-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5348-L5353) · [Before (L5335-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5335-L5340)

```diff
-             state: yP.Pd.state(RP, 0),
-             cameraMode: null !== (PP = Vf.b[yP.Pd.cameraMode(RP, 0)]) && void 0 !== PP ? PP : "recording",
-             cg: yP.Pd.cg(RP, 0),
-             totalTicks: yP.Pd.totalTicks(RP, 0),
-             speed: yP.Pd.speed(RP, 0),
-             mark: sP === yP.Md ? null : {
+             state: rt.Yd.state(ht, 0),
+             cameraMode: null !== (tt = ER.d[rt.Yd.cameraMode(ht, 0)]) && void 0 !== tt ? tt : "recording",
+             Pm: rt.Yd.Pm(ht, 0),
+             totalTicks: rt.Yd.totalTicks(ht, 0),
+             speed: rt.Yd.speed(ht, 0),
+             mark: At === rt.Wd ? null : {
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5342` → after: `L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5355) · [Before (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5342)

```diff
-               outTick: yP.Pd.markOut(RP, 0)
+               outTick: rt.Yd.markOut(ht, 0)
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5344` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5357) · [Before (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5344)

```diff
-             editVersion: yP.Pd.editVersion(RP, 0)
+             editVersion: rt.Yd.editVersion(ht, 0)
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5352` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5365) · [Before (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5352)

```diff
-         const JP = this.reloadFrom === Ef && PP.state !== jP.id.Cropping && PP.state !== jP.id.None,
+         const pt = this.reloadFrom === SR && tt.state !== Tt.nd.Cropping && tt.state !== Tt.nd.None,
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5357` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5370) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5357)

```diff
-         } = this.deps, fP = AP.HlP(), sP = AP.jx(), SP = [];
+         } = this.deps, Rt = Lt.mGt(), At = Lt.ii(), bt = [];
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5359` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5372) · [Before (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5359)

```diff
-           const PP = new DataView(this.deps.buffer(), sP, fP * jP.sc);
+           const tt = new DataView(this.deps.buffer(), At, Rt * Tt.xc);
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5361` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5374) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5361)

```diff
-             const RP = JP * jP.sc,
+             const ht = pt * Tt.xc,
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5364-L5367` → after: `L5377-L5380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5377-L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5377-L5380) · [Before (L5364-L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5364-L5367)

```diff
-               cg: PP.getUint32(RP + jP.Cc, !0),
-               position: [AP(jP.zc), AP(jP.zc + 8), AP(jP.zc + 16)],
-               direction: [AP(jP.tc), AP(jP.tc + 8), AP(jP.tc + 16)],
-               easing: [AP(jP.xc), AP(jP.xc + 8), AP(jP.xc + 16), AP(jP.xc + 24)]
+               Pm: tt.getUint32(ht + Tt.Ic, !0),
+               position: [Lt(Tt.Ec), Lt(Tt.Ec + 8), Lt(Tt.Ec + 16)],
+               direction: [Lt(Tt.zc), Lt(Tt.zc + 8), Lt(Tt.zc + 16)],
+               easing: [Lt(Tt.Bc), Lt(Tt.Bc + 8), Lt(Tt.Bc + 16), Lt(Tt.Bc + 24)]
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5375` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5388) · [Before (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5375)

```diff
-           JP = [yP.t.eye(PP, 0, 0), yP.t.eye(PP, 0, 1), yP.t.eye(PP, 0, 2)];
+           pt = [rt.y.eye(tt, 0, 0), rt.y.eye(tt, 0, 1), rt.y.eye(tt, 0, 2)];
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5379` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5392) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5379)

```diff
-         }(yP.t.heading(PP, 0), yP.t.pitch(PP, 0)))
+         }(rt.y.heading(tt, 0), rt.y.pitch(tt, 0)))
```
