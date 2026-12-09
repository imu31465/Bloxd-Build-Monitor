# Changed — Bundle Modifications Report (Part 060 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `60 / 127` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 059](part-059.md) · [Part 061 →](part-061.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 23. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L308` → after: `L475-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L475-L501) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L308)

```diff
-           return this.core.Lne(ee)
+           const pt = [],
+             ht = [],
+             Lt = [];
+           for (const Rt of Tt(tt)) {
+             const At = tt.subarray(Rt.offset, Rt.offset + Rt.length),
+               bt = rt(At[0]);
+             bt === Gt.SPS ? pt.push(At) : bt === Gt.PPS ? ht.push(At) : bt === Gt.SPS_EXT && Lt.push(At)
+           }
+           if (0 === pt.length) return null;
+           if (0 === ht.length) return null;
+           const At = pt[0],
+             bt = Bt(At);
+           (0, Rt.J)(null !== bt);
+           const Ut = 100 === bt.profileIdc || 110 === bt.profileIdc || 122 === bt.profileIdc || 144 === bt.profileIdc;
+           return {
+             configurationVersion: 1,
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L310` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L503) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L310)

```diff
-           return this.crash(Ne, Qe), !1
+           return At.d._error("Error building AVC Decoder Configuration Record:", pt), null
```

#### 25. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L312-L314` → after: `L505-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L505-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L505-L530) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L312-L314)

```diff
-       }
-       renderMid(ee) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return le.Mb.Refused;
+       },
+       It = tt => {
+         const pt = [];
+         pt.push(tt.configurationVersion), pt.push(tt.avcProfileIndication), pt.push(tt.profileCompatibility), pt.push(tt.avcLevelIndication), pt.push(252 | 3 & tt.lengthSizeMinusOne), pt.push(224 | 31 & tt.sequenceParameterSets.length);
+         for (const ht of tt.sequenceParameterSets) {
+           const tt = ht.byteLength;
+           pt.push(tt >> 8), pt.push(255 & tt);
+           for (let Lt = 0; Lt < tt; Lt++) pt.push(ht[Lt])
+         }
+         pt.push(tt.pictureParameterSets.length);
+         for (const ht of tt.pictureParameterSets) {
+           const tt = ht.byteLength;
+           pt.push(tt >> 8), pt.push(255 & tt);
+           for (let Lt = 0; Lt < tt; Lt++) pt.push(ht[Lt])
+         }
+         if ((100 === tt.avcProfileIndication || 110 === tt.avcProfileIndication || 122 === tt.avcProfileIndication || 144 === tt.avcProfileIndication) && null !== tt.chromaFormat) {
+ ... (10 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L316` → after: `L532-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L532-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L532-L577) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L316)

```diff
-           return this.core.oP(ee, this.rings.input.cursor)
+           const pt = (0, Rt.sd)(tt);
+           let ht = 0;
+           const Lt = pt.getUint8(ht++),
+             At = pt.getUint8(ht++),
+             bt = pt.getUint8(ht++),
+             Ut = pt.getUint8(ht++),
+             Gt = 3 & pt.getUint8(ht++),
+             et = 31 & pt.getUint8(ht++),
+             kt = [];
+           for (let Rt = 0; Rt < et; Rt++) {
+             const Lt = pt.getUint16(ht, !1);
+             ht += 2, kt.push(tt.subarray(ht, ht + Lt)), ht += Lt
+           }
+           const mt = pt.getUint8(ht++),
+             Tt = [];
+           for (let Rt = 0; Rt < mt; Rt++) {
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L318` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L579) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L318)

```diff
-           return this.crash(Ne, Qe), le.Mb.Refused
+           return At.d._error("Error deserializing AVC Decoder Configuration Record:", pt), null
```

#### 28. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L320-L322` → after: `L581-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L581-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L581-L648) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L320-L322)

```diff
-       }
-       midRefusal(ee) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.sne) return fe;
+       },
+       Yt = {
+         1: {
+           num: 1,
+           den: 1
+         },
+         2: {
+           num: 12,
+           den: 11
+         },
+         3: {
+           num: 10,
+           den: 11
+         },
+         4: {
+           num: 16,
+ ... (52 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L324` → after: `L650-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L650-L776) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L324)

```diff
-           return this.core.sne(ee)
+           const pt = ft(tt),
+             ht = new kt.b(pt);
+           ht.skipBits(1), ht.skipBits(2);
+           if (7 !== ht.readBits(5)) return null;
+           const At = ht.readAlignedByte(),
+             bt = ht.readAlignedByte(),
+             Ut = ht.readAlignedByte();
+           (0, Rt.Hc)(ht);
+           let Gt = 1,
+             et = 0,
+             mt = 0,
+             Tt = 0;
+           if (100 === At || 110 === At || 122 === At || 244 === At || 44 === At || 83 === At || 86 === At || 118 === At || 128 === At) {
+             Gt = (0, Rt.Hc)(ht), 3 === Gt && (Tt = ht.readBits(1)), et = (0, Rt.Hc)(ht), mt = (0, Rt.Hc)(ht), ht.skipBits(1);
+             if (ht.readBits(1))
+               for (let tt = 0; tt < (3 !== Gt ? 8 : 12); tt++) {
+ ... (111 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L326` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L778) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L326)

```diff
-           return this.crash(Ne, Qe), fe
+           return At.d._error("Error parsing AVC SPS:", pt), null
```

#### 31. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L328-L348` → after: `L780-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L780-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L780-L795) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L328-L348)

```diff
-       }
-       get isStopped() {
-         return this.stopped
-       }
-       frame(ee, Qe) {
-         var je;
-         let ae = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: Re,
-           net: ne,
-           worker: Ye,
-           cmd: re
-         } = this.rings, oe = ne.cursor, Ke = Qe && !this.drawsHeld;
-         let ie = le.M.Fatal;
- ... (5 more removed lines; see GitHub link above)
+       },
+       Dt = tt => {
+         const pt = (0, Rt.Hc)(tt);
+         tt.skipBits(4), tt.skipBits(4);
+         for (let ht = 0; ht <= pt; ht++)(0, Rt.Hc)(tt), (0, Rt.Hc)(tt), tt.skipBits(1);
+         tt.skipBits(5), tt.skipBits(5), tt.skipBits(5), tt.skipBits(5)
+       },
+       Mt = (tt, pt) => {
+         if (pt.description) {
+           const ht = 3 & (0, Rt.vd)(pt.description)[21];
+           return Ot(tt, ht + 1)
+         }
+         return Tt(tt)
+       },
+       Ct = tt => tt >> 1 & 63,
+       jt = tt => {
```

#### 32. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L350-L356` → after: `L797-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L797-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L797-L888) · [Before (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L350-L356)

```diff
-           const Qe = (Ke ? le.bb.Draws : 0) | (ae ? le.bb.NetAll : 0) | (he ? le.bb.StopForSends : 0);
-           ie = (0, we.g)((() => {
-             let je = this.core.frame(ee, fe, ne.cursor, me, Qe, pe);
-             for (; je === le.pd && he;) {
-               var Me;
-               if (ve ??= null === (Me = this.gameHost) || void 0 === Me ? void 0 : Me.takeFault(), void 0 === ve && !this.takeSends(he)) return le.M.Fatal;
-               je = this.core.pP()
+           const pt = [],
+             ht = [],
+             Lt = [],
+             bt = [];
+           for (const Rt of Tt(tt)) {
+             const At = tt.subarray(Rt.offset, Rt.offset + Rt.length),
+               Ut = Ct(At[0]);
+             Ut === et.VPS_NUT ? pt.push(At) : Ut === et.SPS_NUT ? ht.push(At) : Ut === et.PPS_NUT ? Lt.push(At) : Ut !== et.PREFIX_SEI_NUT && Ut !== et.SUFFIX_SEI_NUT || bt.push(At)
+           }
+           if (0 === ht.length || 0 === Lt.length) return null;
+           const Ut = (tt => {
+             try {
+               const pt = new kt.b(ft(tt));
+               pt.skipBits(16), pt.readBits(4);
+               const ht = pt.readBits(3),
+                 Lt = pt.readBits(1),
+ ... (76 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L358-L359` → after: `L890-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L890-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L890-L937) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L358-L359)

```diff
-             return je
-           }))
+           })(ht[0]);
+           if (!Ut) return null;
+           let Gt = 0;
+           if (Lt.length > 0) {
+             const tt = Lt[0],
+               pt = new kt.b(ft(tt));
+             pt.skipBits(16), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), pt.skipBits(1), pt.skipBits(1), pt.skipBits(3), pt.skipBits(1), pt.skipBits(1), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), (0, Rt.Jc)(pt), pt.skipBits(1), pt.skipBits(1), pt.readBits(1) && (0, Rt.Hc)(pt), (0, Rt.Jc)(pt), (0, Rt.Jc … [truncated]
+             const ht = pt.readBits(1),
+               At = pt.readBits(1);
+             Gt = ht || At ? ht && !At ? 2 : !ht && At ? 3 : 0 : 0
+           }
+           const mt = [...pt.length ? [{
+             arrayCompleteness: 1,
+             nalUnitType: et.VPS_NUT,
+             nalUnits: pt
+           }] : [], ...ht.length ? [{
+ ... (32 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L362-L399` → after: `L1010-L7004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1010-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L1010-L7004) · [Before (L362-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L362-L399)

```diff
-             error: de
-           }
-         }
-         ve ??= null === (je = this.gameHost) || void 0 === je ? void 0 : je.takeFault();
-         const Ge = this.stopped || null !== Se || void 0 !== ve;
-         this.rings.reset(Ge ? Re.cursor : fe, Ge ? Ye.cursor : me, Ge ? re.cursor : pe);
-         const te = null === Se && void 0 === ve,
-           Be = te && !this.stopped && ie === le.M.Fatal && 0 === this.core.DA(),
-           ze = te && !Be ? this.headerView() : null,
-           Le = Be ? {
-             ...null !== (Te = this.lastHeader) && void 0 !== Te ? Te : (0, le.ye)(new Uint32Array(le.eb)),
-             status: le.M.Fatal,
-             lastError: le.J.CoreBusy,
-             lastErrorDetail: 0
-           } : null === ze ? null : (0, le.ye)(ze);
-         var Te;
- ... (22 more removed lines; see GitHub link above)
+             num: 1,
+             den: 1
+           };
+         if (tt.readBits(1)) {
+           const pt = tt.readBits(8);
+           if (255 === pt) Gt = {
+             num: tt.readBits(16),
+             den: tt.readBits(16)
+           };
+           else {
+             const tt = Yt[pt];
+             tt && (Gt = tt)
+           }
+         }
+         return tt.readBits(1) && tt.readBits(1), tt.readBits(1) && (tt.readBits(3), bt = tt.readBits(1), tt.readBits(1) && (ht = tt.readBits(8), Lt = tt.readBits(8), At = tt.readBits(8))), tt.readBits(1) && ((0, Rt.Hc)(tt), (0, Rt.Hc)(tt)), tt.readBits(1), tt.readBits(1), tt.read … [truncated]
+           pixelAspectRatio: Gt,
+ ... (5979 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L403-L409` → after: `L7007-L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7007-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7007-L7021) · [Before (L403-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L403-L409)

```diff
-         for (const le of ye) {
-           if (this.stopped) return !1;
-           try {
-             var He, be;
-             null === (He = (be = this.handlers).onNetEvent) || void 0 === He || He.call(be, le)
-           } catch (de) {
-             return this.crashOn(ge, de), !1
+         const ht = Mt(this, pt);
+         (0, Lt.J)(this.format);
+         const Rt = (0, Lt.vd)(tt);
+         if (Rt.byteLength < ht.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${ht.allocationSize}, Available: ${Rt.byteLength}`);
+         const Ut = Dt(this.format);
+         let Gt;
+         if (this._data instanceof kt) {
+           let tt = this._data.getDataPlanes();
+           if ((0, Lt.Xb)(tt) && (tt = await tt), !Array.isArray(tt) || tt.some((tt => !(tt.data instanceof Uint8Array) || !Number.isInteger(tt.stride) || tt.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
+           Gt = tt
+         } else if (this._data instanceof Uint8Array)(0, Lt.J)(this._layout), (0, Lt.J)(this._layout.length === Ut.length), Gt = this._layout.map(((tt, pt) => {
+           const ht = Math.ceil(this.codedHeight / Ut[pt].heightDivisor);
+           return {
+             data: this._data.subarray(tt.offset, tt.offset + tt.stride * ht),
+             stride: tt.stride
```

#### 36. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L412-L421` → after: `L7033-L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7033-L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7033-L7051) · [Before (L412-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L412-L421)

```diff
-         return this.handEnvEvents()
-       }
-       handEnvEvents() {
-         for (const ae of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var ee, Qe;
-             null === (ee = (Qe = this.handlers).onReconnectGrace) || void 0 === ee || ee.call(Qe, ae)
-           } catch (Me) {
-             return this.crashOn(ge, Me), !1
+         const et = [],
+           mt = Ut.length;
+         for (let Lt = 0; Lt < mt; Lt++) {
+           const tt = ht.computedLayouts[Lt],
+             pt = Gt[Lt].stride,
+             At = Gt[Lt].data;
+           let bt = tt.sourceTop * pt;
+           bt += tt.sourceLeftBytes;
+           let Ut = tt.destinationOffset;
+           const kt = tt.sourceWidthBytes,
+             mt = {
+               offset: Ut,
+               stride: tt.destinationStride
+             };
+           for (let ht = 0; ht < tt.sourceHeight; ht++) {
+             if (bt + kt > At.byteLength) throw new Error("Source buffer OOB read.");
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L424-L431` → after: `L7055-L7095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7055-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7055-L7095) · [Before (L424-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L424-L431)

```diff
-         for (const ae of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var je, le;
-             null === (je = (le = this.handlers).onEnvEvent) || void 0 === je || je.call(le, ae)
-           } catch (Me) {
-             return this.crashOn(te, Me), !1
-           }
+         if (void 0 !== pt.format) {
+           const tt = this.format.startsWith("RGB") !== pt.format.startsWith("RGB"),
+             Lt = this.format.includes("X") && pt.format.includes("A");
+           if (tt || Lt)
+             for (let pt = 0; pt < ht.allocationSize; pt += 4) {
+               if (tt) {
+                 const tt = Rt[pt],
+                   ht = Rt[pt + 2];
+                 Rt[pt] = ht, Rt[pt + 2] = tt
+               }
+               Lt && (Rt[pt + 3] = 255)
+             }
+         }
+         return et
+       }
+       toVideoFrame() {
+ ... (25 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L433` → after: `L7097-L7114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7097-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7097-L7114) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L433)

```diff
-         return !this.stopped
+         return ot(this._data) ? new VideoFrame(this._data, {
+           timestamp: this.microsecondTimestamp,
+           duration: this.microsecondDuration || void 0
+         }) : this._data instanceof Uint8Array ? ((0, Lt.J)(this._layout), new VideoFrame(this._data, {
+           format: this.format,
+           codedWidth: this.codedWidth,
+           codedHeight: this.codedHeight,
+           layout: this._layout,
+           timestamp: this.microsecondTimestamp,
+           duration: this.microsecondDuration || void 0,
+           colorSpace: this.colorSpace,
+           visibleRect: this.visibleRect,
+           displayWidth: this.squarePixelWidth,
+           displayHeight: this.squarePixelHeight
+         })) : new VideoFrame(this._data, {
+           timestamp: this.microsecondTimestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L435-L436` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7116-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7116-L7147) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L435-L436)

```diff
-       setEventWalker(ee) {
-         this.eventWalker = ee
+       draw(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         let et = 0,
+           kt = 0,
+           mt = this.displayWidth,
+           Tt = this.displayHeight,
+           Ot = 0,
+           rt = 0,
+           ft = this.displayWidth,
+           Kt = this.displayHeight;
+         if (void 0 !== At ? (et = pt, kt = ht, mt = Lt, Tt = Rt, Ot = At, rt = bt, void 0 !== Ut ? (ft = Ut, Kt = Gt) : (ft = mt, Kt = Tt)) : (Ot = pt, rt = ht, void 0 !== Lt && (ft = Lt, Kt = Rt)), !("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderin … [truncated]
+         if (!Number.isFinite(et)) throw new TypeError("sx must be a number.");
+         if (!Number.isFinite(kt)) throw new TypeError("sy must be a number.");
+         if (!Number.isFinite(mt) || mt < 0) throw new TypeError("sWidth must be a non-negative number.");
+         if (!Number.isFinite(Tt) || Tt < 0) throw new TypeError("sHeight must be a non-negative number.");
+         if (!Number.isFinite(Ot)) throw new TypeError("dx must be a number.");
+         if (!Number.isFinite(rt)) throw new TypeError("dy must be a number.");
+ ... (16 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L438-L439` → after: `L7149-L7162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7149-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7149-L7162) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L438-L439)

```diff
-       writePendingInput() {
-         if (this.stopped) return !1;
+       drawWithFit(tt, pt) {
+         if (!("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && tt instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D … [truncated]
+         if (!pt || "object" !== typeof pt) throw new TypeError("options must be an object.");
+         if (!["fill", "contain", "cover"].includes(pt.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
+         if (void 0 !== pt.rotation && ![0, 90, 180, 270].includes(pt.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
+         if (void 0 !== pt.flip && "boolean" !== typeof pt.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
+         void 0 !== pt.crop && Qt(pt.crop, "options.");
+         const ht = tt.canvas.width,
+           Lt = tt.canvas.height,
+           Rt = pt.rotation ?? this.rotation,
+           At = pt.flip ?? this.flip,
+           [bt, Ut] = Rt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         let Gt, et, kt, mt, Tt = pt.crop;
+         Tt && (Tt = It(Tt, bt, Ut));
```

#### 41. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L441-L464` → after: `L7164-L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7164-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7164-L7172) · [Before (L441-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L441-L464)

```diff
-           input: ee
-         } = this.rings;
-         try {
-           const Qe = this.unsentUiPrefs;
-           Qe && ee.writeRecord(le.pb.UiPrefs, 0, Qe.nametagCutDistance, 0, (0, le.Ae)(Qe)) && (this.unsentUiPrefs = null);
-           const je = this.unsentEnvPrefs;
-           je && ee.writeRecord(le.pb.EnvPrefs, (0, le.ie)(je), je.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const Me = this.unsentLookPrefs;
-           Me && ee.writeRecord(le.pb.Sensitivity, 0, Me.mouse, Me.touch, (0, ie.k)(Me.fovPercent)) && (this.unsentLookPrefs = null);
-           let ae = 0;
-           for (const {
-               aux: le,
-               payload: Re
-             }
-             of this.unsentOptions) {
-             if (!ee.writeOptions(le, Re)) {
- ... (8 more removed lines; see GitHub link above)
+           sx: Ot,
+           sy: rt,
+           sWidth: ft,
+           sHeight: Kt
+         } = this._unmapSourceRegion(pt.crop?.left ?? 0, pt.crop?.top ?? 0, pt.crop?.width ?? bt, pt.crop?.height ?? Ut, Rt, At);
+         if ("fill" === pt.fit) Gt = 0, et = 0, kt = ht, mt = Lt;
+         else {
+           const [tt, Rt] = pt.crop ? [pt.crop.width, pt.crop.height] : [bt, Ut], At = "contain" === pt.fit ? Math.min(ht / tt, Lt / Rt) : Math.max(ht / tt, Lt / Rt);
+           kt = tt * At, mt = Rt * At, Gt = (ht - kt) / 2, et = (Lt - mt) / 2
```

#### 42. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L466` → after: `L7174-L7176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7174-L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7174-L7176) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L466)

```diff
-         return !0
+         tt.save();
+         const it = Rt % 180 === 0 ? 1 : kt / mt;
+         tt.translate(ht / 2, Lt / 2), At && tt.scale(-1, 1), tt.rotate(Rt * Math.PI / 180), tt.scale(1 / it, it), tt.translate(-ht / 2, -Lt / 2), tt.drawImage(this.toCanvasImageSource(), Ot, rt, ft, Kt, Gt, et, kt, mt), tt.restore()
```

#### 43. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L468-L469` → after: `L7178-L7187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7178-L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7178-L7187) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L468-L469)

```diff
-       setHoldDraws(ee) {
-         this.drawsHeld = ee
+       _unmapSourceRegion(tt, pt, ht, Lt, Rt, At) {
+         if (At) {
+           tt = (Rt % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - tt - ht
+         }
+         return 90 === Rt ? [tt, pt, ht, Lt] = [pt, this.squarePixelHeight - tt - ht, Lt, ht] : 180 === Rt ? [tt, pt] = [this.squarePixelWidth - tt - ht, this.squarePixelHeight - pt - Lt] : 270 === Rt && ([tt, pt, ht, Lt] = [this.squarePixelWidth - pt - Lt, tt, Lt, ht]), {
+           sx: tt,
+           sy: pt,
+           sWidth: ht,
+           sHeight: Lt
+         }
```

#### 44. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L471-L473` → after: `L7189-L7217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7189-L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7189-L7217) · [Before (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L471-L473)

```diff
-       setUiPrefs(ee) {
-         this.unsentUiPrefs = {
-           ...ee
+       _drawWithFitAndMipmapping(tt, pt, ht) {
+         const Lt = tt.width,
+           Rt = tt.height,
+           [At, bt] = ht.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
+           Ut = ht.crop ? ht.crop.width : At,
+           Gt = ht.crop ? ht.crop.height : bt;
+         let et = 0;
+         2 * Lt < Ut && 2 * Rt < Gt && (et = Math.floor(Math.log2(Math.min(Ut / Lt, Gt / Rt))));
+         const kt = Lt * 2 ** et,
+           mt = Rt * 2 ** et,
+           {
+             canvas: Tt,
+             context: Ot,
+             isNew: rt
+           } = et > 0 ? it(kt, mt) : {
+             canvas: tt,
+ ... (13 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L476-L478` → after: `L7221-L7225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7221-L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7221-L7225) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L476-L478)

```diff
-       setEnvPrefs(ee) {
-         this.unsentEnvPrefs = {
-           ...ee
+       toCanvasImageSource() {
+         if (this._closed) throw new Error("VideoSample is closed.");
+         if ((0, Lt.J)(null !== this._data), this._data instanceof kt || this._data instanceof Uint8Array) {
+           const tt = this.toVideoFrame();
+           return queueMicrotask((() => tt.close())), tt
```

#### 46. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L481-L483` → after: `L7229-L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7229-L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7229-L7266) · [Before (L481-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L481-L483)

```diff
-       setLookPrefs(ee) {
-         this.unsentLookPrefs = {
-           ...ee
+       async transform(tt) {
+         if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
+         if (void 0 !== tt.width && (!Number.isInteger(tt.width) || tt.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
+         if (void 0 !== tt.height && (!Number.isInteger(tt.height) || tt.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
+         if (void 0 !== tt.roundDimensionsTo && (!Number.isInteger(tt.roundDimensionsTo) || tt.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
+         if (void 0 !== tt.fit && !["fill", "contain", "cover"].includes(tt.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
+         if (void 0 !== tt.width && void 0 !== tt.height && void 0 === tt.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
+         if (void 0 !== tt.rotate && ![0, 90, 180, 270].includes(tt.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
+         if (void 0 !== tt.flip && "boolean" !== typeof tt.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
+         if (void 0 !== tt.crop && Qt(tt.crop, "options."), void 0 !== tt.alpha && !["keep", "discard"].includes(tt.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
+         const {
+           rotation: pt,
+           flip: ht
+         } = (0, Lt.db)(this.rotation, this.flip, tt.rotate ?? 0, tt.flip ?? !1), [Rt, At] = pt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         let bt = tt.crop;
+         bt && (bt = It(bt, Rt, At));
+ ... (22 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L486-L490` → after: `L7287-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7287-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7287-L7289) · [Before (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L486-L490)

```diff
-       queueOptions(ee, Qe) {
-         return !this.isStopped && (Qe.byteLength > le.fc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: ee,
-           payload: Qe
-         }), !0))
+       setRotation(tt) {
+         if (![0, 90, 180, 270].includes(tt)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
+         this.rotation = tt
```

#### 48. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L492-L493` → after: `L7291-L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7291-L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7291-L7293) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L492-L493)

```diff
-       setChunkCap(ee) {
-         return this.callCore("setChunkCap", null, (Qe => Qe.NYe(ee)))
+       setFlip(tt) {
+         if ("boolean" !== typeof tt) throw new TypeError("newFlip must be a boolean.");
+         this.flip = tt
```

#### 49. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L495-L497` → after: `L7295-L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7295-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7295-L7297) · [Before (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L495-L497)

```diff
-       shedMemory(ee) {
-         const Qe = this.callCore("shedMemory", null, (Qe => Qe.gYe(ee)));
-         return 0 === Qe ? null : Qe
+       setTimestamp(tt) {
+         if (!Number.isFinite(tt)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = tt
```

#### 50. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L499-L502` → after: `L7299-L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7299-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7299-L7301) · [Before (L499-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L499-L502)

```diff
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (ee => {
-           ee.Dne()
-         }))
+       setDuration(tt) {
+         if (!Number.isFinite(tt) || tt < 0) throw new TypeError("newDuration must be a non-negative number.");
+         this.duration = tt
```

#### 51. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L504-L506` → after: `L7303-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7303-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7303-L7307) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L504-L506)

```diff
-       addDistanceInUse() {
-         const ee = this.callCore("addDistanceInUse", null, (ee => ee.ane()));
-         return 0 === ee ? null : ee
+       setEncodeOptions(tt) {
+         if (!tt || "object" !== typeof tt) throw new TypeError("newEncodeOptions must be an object.");
+         this.encodeOptions = tt
+       } [Symbol.dispose]() {
+         this.close()
```

#### 52. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L508-L509` → after: `L7309-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7309-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7309-L7324) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L508-L509)

```diff
-       setChunkAddDistance(ee, Qe) {
-         return this.callCore("setChunkAddDistance", !1, (je => je.fYe(ee, Qe)))
+     }
+     const rt = [],
+       ft = [];
+     let Kt = 0;
+     const it = (tt, pt) => {
+       for (const Lt of ft)
+         if (Lt.canvas.width === tt && Lt.canvas.height === pt) return Lt.age = Kt++, {
+           canvas: Lt.canvas,
+           context: Lt.context,
+           isNew: !1
+         };
+       let ht;
+       if ("undefined" !== typeof OffscreenCanvas) ht = new OffscreenCanvas(tt, pt);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         ht = document.createElement("canvas"), ht.width = tt, ht.height = pt
```

#### 53. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L511-L512` → after: `L7326-L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7326-L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7326-L7338) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L511-L512)

```diff
-       setGameHost(ee) {
-         return this.callCore("setGameHost", !1, (Qe => (Qe.zne(ee), this.gameHost = ee, !0)))
+       const Rt = ht.getContext("2d", {
+         alpha: !0,
+         willReadFrequently: !1
+       });
+       if (!Rt) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
+       return ft.length >= 3 && ft.splice((0, Lt.H)(ft, (tt => tt.age)), 1), ft.push({
+         canvas: ht,
+         context: Rt,
+         age: Kt++
+       }), {
+         canvas: ht,
+         context: Rt,
+         isNew: !0
```

#### 54. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L514-L515` → after: `L7340-L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7340-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7340-L7353) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L514-L515)

```diff
-       setAntiCheatProbes(ee) {
-         return this.callCore("setAntiCheatProbes", !1, (Qe => Qe.AYe(ee)))
+     };
+     class qt {
+       constructor(tt) {
+         if (void 0 !== tt) {
+           if (!tt || "object" !== typeof tt) throw new TypeError("init.colorSpace, when provided, must be an object.");
+           const pt = Object.keys(Lt.h);
+           if (null != tt.primaries && !pt.includes(tt.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${pt.join(", ")}.`);
+           const ht = Object.keys(Lt.x);
+           if (null != tt.transfer && !ht.includes(tt.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${ht.join(", ")}.`);
+           const Rt = Object.keys(Lt.p);
+           if (null != tt.matrix && !Rt.includes(tt.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Rt.join(", ")}.`);
+           if (null != tt.fullRange && "boolean" !== typeof tt.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
+         }
+         this.primaries = tt?.primaries ?? null, this.transfer = tt?.transfer ?? null, this.matrix = tt?.matrix ?? null, this.fullRange = tt?.fullRange ?? null
```

#### 55. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L517-L520` → after: `L7355-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7355-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7355-L7361) · [Before (L517-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L517-L520)

```diff
-       setAmbientOcclusion(ee) {
-         this.callCore("setAmbientOcclusion", void 0, (Qe => {
-           Qe.iYe(ee)
-         }))
+       toJSON() {
+         return {
+           primaries: this.primaries,
+           transfer: this.transfer,
+           matrix: this.matrix,
+           fullRange: this.fullRange
+         }
```

#### 56. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L522-L525` → after: `L7363-L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7363-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7363-L7579) · [Before (L522-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L522-L525)

```diff
-       setPoseLod(ee) {
-         this.callCore("setPoseLod", void 0, (Qe => {
-           Qe.cYe(ee)
-         }))
+     }
+     const ot = tt => "undefined" !== typeof VideoFrame && tt instanceof VideoFrame,
+       It = (tt, pt, ht) => {
+         const Rt = Math.min(tt.left, pt),
+           At = Math.min(tt.top, ht),
+           bt = Math.min(tt.width, pt - Rt),
+           Ut = Math.min(tt.height, ht - At);
+         return (0, Lt.J)(bt >= 0), (0, Lt.J)(Ut >= 0), {
+           left: Rt,
+           top: At,
+           width: bt,
+           height: Ut
+         }
+       },
+       Qt = (tt, pt) => {
+         if (!tt || "object" !== typeof tt) throw new TypeError(pt + "crop, when provided, must be an object.");
+ ... (201 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L527-L530` → after: `L7581-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7581-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7581-L7584) · [Before (L527-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L527-L530)

```diff
-       setDebugLog(ee, Qe) {
-         this.callCore(be, void 0, (je => {
-           je.AP(ee, Qe)
-         }))
+     }
+     class dt {
+       get microsecondTimestamp() {
+         return Math.trunc(Lt.u * this.timestamp)
```

#### 58. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L532-L533` → after: `L7586-L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7586-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7586-L7587) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L532-L533)

```diff
-       takeDebugLog(ee) {
-         return this.callCore(be, [], (Qe => Qe.wP(ee)))
+       get microsecondDuration() {
+         return Math.trunc(Lt.u * this.duration)
```

#### 59. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L535-L536` → after: `L7589-L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7589-L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7589-L7621) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L535-L536)

```diff
-       setTextureLayers(ee) {
-         return this.callCore("setTextureLayers", !1, (Qe => Qe.FYe(ee)))
+       constructor(tt) {
+         if (this._closed = !1, Ft(tt)) {
+           if (null === tt.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = tt, this.format = tt.format, this.sampleRate = tt.sampleRate, this.numberOfFrames = tt.numberOfFrames, this.numberOfChannels = tt.numberOfChannels, this.timestamp = tt.timestamp / 1e6, this.duration = tt.numberOfFrames / tt.sampleRate
+         } else if (tt instanceof st) {
+           if (this._data = tt, tt._referenceCount++, this.format = tt.getFormat(), !Xt.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = tt.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = tt.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = tt.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+           if (this.timestamp = tt.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
+           this.duration = this.numberOfFrames / this.sampleRate
+         } else {
+           if (!tt || "object" !== typeof tt) throw new TypeError("Invalid AudioDataInit: must be an object.");
+           if (!Xt.has(tt.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
+           if (!Number.isFinite(tt.sampleRate) || tt.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
+           if (!Number.isInteger(tt.numberOfChannels) || 0 === tt.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
+ ... (17 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L538-L544` → after: `L7623-L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7623-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7623-L7639) · [Before (L538-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L538-L544)

```diff
-       setBlockColours(ee) {
-         let {
-           blocks: Qe,
-           counts: je,
-           values: le
-         } = ee;
-         return this.callCore("setBlockColours", !1, (ee => ee.FRe(Qe, je, le)))
+       allocationSize(tt) {
+         if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(tt.planeIndex) || tt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== tt.format && !Xt.has(tt.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== tt.frameOffset && (!Number.isInteger(tt.frameOffset) || tt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== tt.frameCount && (!Number.isInteger(tt.frameCount) || tt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const pt = tt.format ?? this.format,
+           ht = tt.frameOffset ?? 0;
+         if (ht >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
+         const Lt = void 0 !== tt.frameCount ? tt.frameCount : this.numberOfFrames - ht;
+         if (Lt > this.numberOfFrames - ht) throw new RangeError("frameCount out of range");
+         const Rt = Wt(pt),
+           At = ut(pt);
+         if (At && tt.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
+         if (!At && 0 !== tt.planeIndex) throw new RangeError("planeIndex out of range");
+ ... (1 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L546-L547` → after: `L7641-L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7641-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7641-L7738) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L546-L547)

```diff
-       terrainTextureNames() {
-         return this.callCore(de, [], (ee => ee.TYe()))
+       copyTo(tt, pt) {
+         if (!(0, Lt.xb)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!pt || "object" !== typeof pt) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(pt.planeIndex) || pt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== pt.format && !Xt.has(pt.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== pt.frameOffset && (!Number.isInteger(pt.frameOffset) || pt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== pt.frameCount && (!Number.isInteger(pt.frameCount) || pt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const {
+           format: ht,
+           frameCount: Rt,
+           frameOffset: At
+         } = pt;
+         let {
+           planeIndex: bt
+         } = pt, Ut = this.format;
+ ... (82 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L549-L550` → after: `L7740-L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7740-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7740-L7757) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L549-L550)

```diff
-       setTerrainTextures(ee, Qe, je, le) {
-         return this.callCore(de, !1, (Me => Me.GYe(ee, je, Qe, le)))
+       clone() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         if (this._data instanceof st) {
+           const tt = new dt(this._data);
+           return tt.setTimestamp(this.timestamp), tt
+         }
+         if (Ft(this._data)) {
+           const tt = new dt(this._data.clone());
+           return tt.setTimestamp(this.timestamp), tt
+         }
+         return new dt({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.timestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L552-L556` → after: `L7759-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7759-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7759-L7791) · [Before (L552-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L552-L556)

```diff
-       setShaderPack(ee, Qe, je, le, Me, ae) {
-         return this.callCore("setShaderPack", !1, (Re => {
-           var ne, Ye;
-           return null !== (ne = null === (Ye = Re.SYe) || void 0 === Ye ? void 0 : Ye.call(Re, ee, Qe, je, le, Me, ae)) && void 0 !== ne && ne
-         }))
+       trim(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
+         if (!Number.isInteger(tt) || tt < 0) throw new TypeError("startFrame must be a non-negative integer.");
+         if (!Number.isInteger(pt) || pt < 0) throw new TypeError("endFrame must be a non-negative integer.");
+         if (tt > this.numberOfFrames) throw new RangeError("startFrame out of range.");
+         if (pt > this.numberOfFrames) throw new RangeError("endFrame out of range.");
+         if (pt < tt) throw new RangeError("endFrame must not be less than startFrame.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const ht = pt - tt,
+           Lt = Wt(this.format);
+         let Rt;
+         if (ut(this.format)) {
+           const pt = ht * Lt;
+           if (Rt = new Uint8Array(pt * this.numberOfChannels), ht > 0)
+             for (let Lt = 0; Lt < this.numberOfChannels; Lt++) this.copyTo(Rt.subarray(Lt * pt, (Lt + 1) * pt), {
+               planeIndex: Lt,
+ ... (17 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L558-L562` → after: `L7793-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7793-L7794) · [Before (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L558-L562)

```diff
-       warmBeforeJoin(ee, Qe) {
-         Qe !== Xe.Joined && (0, oe.d)(this.webGpu) || this.callCore(Oe, void 0, (je => {
-           var le;
-           null === (le = je.tne) || void 0 === le || le.call(je, ee, Qe)
-         }))
+       close() {
+         this._closed || (et?.unregister(this), this._data instanceof st ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Ft(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
```

#### 65. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L564-L568` → after: `L7796-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7796-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7796-L7805) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L564-L568)

```diff
-       firstViewTerrainCodes() {
-         return this.callCore(Oe, null, (ee => {
-           var Qe, je;
-           return null !== (Qe = null === (je = ee.Bne) || void 0 === je ? void 0 : je.call(ee)) && void 0 !== Qe ? Qe : null
-         }))
+       toAudioData() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         return this._data instanceof st ? this._createAudioDataFromData() : Ft(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.microsecondTimestamp,
+           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
+         })
```

#### 66. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L570-L574` → after: `L7807-L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7807-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7807-L7842) · [Before (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L570-L574)

```diff
-       sunShadowWantedTextures() {
-         return this.callCore(ke, null, (ee => {
-           var Qe, je;
-           return null !== (Qe = null === (je = ee.tYe) || void 0 === je ? void 0 : je.call(ee)) && void 0 !== Qe ? Qe : null
-         }))
+       _createAudioDataFromData() {
+         if (ut(this.format)) {
+           const tt = this.allocationSize({
+               planeIndex: 0,
+               format: this.format
+             }),
+             pt = new ArrayBuffer(tt * this.numberOfChannels);
+           for (let ht = 0; ht < this.numberOfChannels; ht++) this.copyTo(new Uint8Array(pt, ht * tt, tt), {
+             planeIndex: ht,
+             format: this.format
+           });
+           return new AudioData({
+             format: this.format,
+             sampleRate: this.sampleRate,
+             numberOfFrames: this.numberOfFrames,
+             numberOfChannels: this.numberOfChannels,
+ ... (20 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L576-L580` → after: `L7844-L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7844-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7844-L7859) · [Before (L576-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L576-L580)

```diff
-       setSunShadowTexture(ee, Qe, je, le, Me) {
-         this.callCore(ke, void 0, (ae => {
-           var Re;
-           null === (Re = ae.hYe) || void 0 === Re || Re.call(ae, ee, Qe, je, le, Me)
-         }))
+       toAudioBuffer() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const tt = new AudioBuffer({
+             numberOfChannels: this.numberOfChannels,
+             length: this.numberOfFrames,
+             sampleRate: this.sampleRate
+           }),
+           pt = new Float32Array(this.allocationSize({
+             planeIndex: 0,
+             format: "f32-planar"
+           }) / 4);
+         for (let ht = 0; ht < this.numberOfChannels; ht++) this.copyTo(pt, {
+           planeIndex: ht,
+           format: "f32-planar"
+         }), tt.copyToChannel(pt, ht);
+         return tt
```

#### 68. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L582-L586` → after: `L7861-L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7861-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7861-L7865) · [Before (L582-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L582-L586)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(ke, [], (ee => {
-           var Qe, je;
-           return null !== (Qe = null === (je = ee.zYe) || void 0 === je ? void 0 : je.call(ee)) && void 0 !== Qe ? Qe : []
-         }))
+       setTimestamp(tt) {
+         if (!Number.isFinite(tt)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = tt
+       } [Symbol.dispose]() {
+         this.close()
```

#### 69. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L588-L592` → after: `L7867-L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7867-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7867-L7887) · [Before (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L588-L592)

```diff
-       sunShadowsHeld() {
-         return this.callCore(ke, null, (ee => {
-           var Qe, je;
-           return null !== (Qe = null === (je = ee.BYe) || void 0 === je ? void 0 : je.call(ee)) && void 0 !== Qe ? Qe : null
-         }))
+       static * _fromAudioBuffer(tt, pt) {
+         if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const ht = tt.numberOfChannels,
+           Lt = tt.sampleRate,
+           Rt = tt.length,
+           At = Math.floor(24e4 / ht);
+         let bt = 0,
+           Ut = Rt;
+         for (; Ut > 0;) {
+           const Rt = Math.min(At, Ut),
+             Gt = new Float32Array(ht * Rt);
+           for (let pt = 0; pt < ht; pt++) tt.copyFromChannel(Gt.subarray(pt * Rt, (pt + 1) * Rt), pt, bt);
+           yield new dt({
+             format: "f32-planar",
+             sampleRate: Lt,
+             numberOfFrames: Rt,
+ ... (5 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L594-L599` → after: `L7889-L7910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7889-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7889-L7910) · [Before (L594-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L594-L599)

```diff
-       callCore(ee, Qe, je) {
-         if (this.stopped) return Qe;
-         try {
-           return je(this.core)
-         } catch (le) {
-           return this.crash(ee, le), Qe
+       static fromAudioBuffer(tt, pt) {
+         if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const ht = tt.numberOfChannels,
+           Lt = tt.sampleRate,
+           Rt = tt.length,
+           At = Math.floor(24e4 / ht);
+         let bt = 0,
+           Ut = Rt;
+         const Gt = [];
+         for (; Ut > 0;) {
+           const Rt = Math.min(At, Ut),
+             et = new Float32Array(ht * Rt);
+           for (let pt = 0; pt < ht; pt++) tt.copyFromChannel(et.subarray(pt * Rt, (pt + 1) * Rt), pt, bt);
+           const kt = new dt({
+             format: "f32-planar",
+             sampleRate: Lt,
+ ... (6 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L602-L643` → after: `L7914-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7914-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L7914-L8004) · [Before (L602-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L602-L643)

```diff
-       readEvents(ee) {
-         this.netOffsets.length = 0;
-         const Qe = this.headerView(),
-           je = Qe[le.fb.EventsPtr],
-           Me = Qe[le.fb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Me) return se;
-         const ae = [],
-           Re = this.memory().buffer;
-         if (je % 4 !== 0 || je + Me > Re.byteLength) return this.crash(He, `events of ${Me} bytes at ${je} outside ${Re.byteLength} bytes of memory`), se;
-         const ne = new DataView(Re, je, Me),
-           Ye = this.rings.net,
-           re = (Qe, je) => Qe + je <= ee ? Ye.copyWritten(Qe, je) : null;
-         let oe = 0;
-         for (; oe < Me;) {
-           const ee = oe + le.U,
-             Qe = ee <= Me ? ne.getUint32(oe, !0) : -1,
- ... (26 more removed lines; see GitHub link above)
+     }
+     const Wt = tt => {
+         switch (tt) {
+           case "u8":
+           case "u8-planar":
+             return 1;
+           case "s16":
+           case "s16-planar":
+             return 2;
+           case "s32":
+           case "s32-planar":
+           case "f32":
+           case "f32-planar":
+             return 4;
+           default:
+             throw new Error("Unknown AudioSampleFormat")
+ ... (75 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L645-L703` → after: `L8006-L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8006-L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8006-L8034) · [Before (L645-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L645-L703)

```diff
-             null === (Ke = (ie = this.handlers).onCoreErrors) || void 0 === Ke || Ke.call(ie, Qe, Be(1 + 2 * ee))
-           } else if (te === le.W.RenderReload) {
-             var Ae, we;
-             if (Ye !== le.Zc.BYTES) return this.crash(He, `RenderReload at ${oe} of ${Ye} bytes`), se;
-             null === (Ae = (we = this.handlers).onRenderReload) || void 0 === Ae || Ae.call(we, Be(0), Be(1), Be(2))
-           } else if (te === le.W.JoinPreloadEnded) {
-             var fe, Ne;
-             if (Ye !== le.sb.BYTES) return this.crash(He, `JoinPreloadEnded at ${oe} of ${Ye} bytes`), se;
-             null === (fe = (Ne = this.handlers).onJoinPreloadEnded) || void 0 === fe || fe.call(Ne, {
-               chunks: Be(le.sb.CHUNKS),
-               bytes: Be(le.sb.BYTES_HELD),
-               asked: Be(le.sb.ASKED),
-               replaced: Be(le.sb.REPLACED),
-               dropped: Be(le.sb.DROPPED)
-             })
-           } else if (te === le.W.Images) {
- ... (43 more removed lines; see GitHub link above)
+             for (let tt = 0; tt < Gt; tt++) {
+               kt(pt, tt * Tt, et(At, tt * mt))
+             }
+           } else {
+             const Rt = new ArrayBuffer(Gt * At * mt),
+               Ot = (0, Lt.sd)(Rt);
+             tt.copyTo(Rt, {
+               planeIndex: 0,
+               frameOffset: Ut,
+               frameCount: Gt,
+               format: ht
+             });
+             for (let tt = 0; tt < Gt; tt++) {
+               kt(pt, tt * Tt, et(Ot, (tt * At + bt) * mt))
+             }
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L705` → after: `L8036-L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8036-L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8036-L8049) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L705)

```diff
-           oe = ee + (0, le.ue)(Ye)
+         } else {
+           const Rt = new ArrayBuffer(Gt * At * mt),
+             bt = (0, Lt.sd)(Rt);
+           tt.copyTo(Rt, {
+             planeIndex: 0,
+             frameOffset: Ut,
+             frameCount: Gt,
+             format: ht
+           });
+           for (let tt = 0; tt < Gt; tt++)
+             for (let ht = 0; ht < At; ht++) {
+               const Lt = tt * At + ht;
+               kt(pt, Lt * Tt, et(bt, Lt * mt))
+             }
```

#### 74. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L707` → after: `L8051-L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8051-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8051-L8068) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L707)

```diff
-         return ae
+       },
+       Zt = (tt, pt) => {
+         const ht = tt.allocationSize({
+             format: pt,
+             planeIndex: 0
+           }),
+           Lt = new ArrayBuffer(ht);
+         return tt.copyTo(Lt, {
+           format: pt,
+           planeIndex: 0
+         }), new dt({
+           data: Lt,
+           format: pt,
+           numberOfChannels: tt.numberOfChannels,
+           sampleRate: tt.sampleRate,
+           timestamp: tt.timestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L709-L716` → after: `L8070-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8070-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8070-L8116) · [Before (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L709-L716)

```diff
-       takeSends(ee) {
-         this.atSendsStop = !0;
-         try {
-           ee()
-         } catch (Qe) {
-           this.crashOn(Le, Qe)
-         } finally {
-           this.atSendsStop = !1
+   },
+   44447: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt,
+       g: () => et,
+       j: () => At,
+       m: () => Gt
+     });
+     const Lt = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
+       Rt = /^WEBVTT(.|\n)*?\n{2}/,
+       At = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
+     class bt {
+       constructor(tt) {
+         this.preambleText = null, this.preambleEmitted = !1, this.options = tt
+       }
+       parse(tt) {
+ ... (31 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L720-L724` → after: `L8119-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8119-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8119-L8131) · [Before (L720-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L720-L724)

```diff
-       forEachNetOut(ee) {
-         this.forEachOut(Se, "net-out", le.fb.NetOutPtr, le.fb.NetOutLen, le.Yb, 0, ((Qe, je, Me, ae) => {
-           const Re = (0, le.ne)(je);
-           Re === le._b.Frame ? ee((0, le.ke)(je), Me) : this.crash(Se, `net-out record at ${ae} is kind ${Re}, not a frame`)
-         }))
+     }
+     const Ut = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
+       Gt = tt => {
+         const pt = Ut.exec(tt);
+         if (!pt) throw new Error("Expected match.");
+         return 36e5 * Number(pt[1] || "0") + 6e4 * Number(pt[2]) + 1e3 * Number(pt[3]) + Number(pt[4])
+       },
+       et = tt => {
+         const pt = Math.floor(tt / 36e5),
+           ht = Math.floor(tt % 36e5 / 6e4),
+           Lt = Math.floor(tt % 6e4 / 1e3),
+           Rt = tt % 1e3;
+         return pt.toString().padStart(2, "0") + ":" + ht.toString().padStart(2, "0") + ":" + Lt.toString().padStart(2, "0") + "." + Rt.toString().padStart(3, "0")
```

#### 77. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L726-L731` → after: `L8133-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8133-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8133-L8147) · [Before (L726-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L726-L731)

```diff
-       forEachWorkerOut(ee) {
-         this.forEachOut(he, "worker-out", le.fb.WorkerOutPtr, le.fb.WorkerOutLen, le.Kd, 4, ((Qe, je, Me, ae) => {
-           const Re = 255 & Qe,
-             ne = Re === le._d.Init ? this.initOf(Me, ae) : Me;
-           null !== ne && ee(Re, Qe >>> 8 & 16777215, ne)
-         }))
+   },
+   44459: (tt, pt, ht) => {
+     var Lt;
+     ht.d(pt, {
+       b: () => et,
+       d: () => kt,
+       g: () => Tt,
+       j: () => bt
+     });
+     var Rt = ht(44463),
+       At = ht(44394);
+     "undefined" !== typeof(Lt || (Lt = ht.t(Rt, 2))) && (Lt || (Lt = ht.t(Rt, 2)));
+     class bt extends At.l {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
```

#### 78. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L733-L785` → after: `L8149-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8149-L8150) · [Before (L733-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L733-L785)

```diff
-       initOf(ee, Qe) {
-         const je = this.memory().buffer;
-         if (ee.byteLength !== le.jb) return this.crash(he, `worker-out Init record at ${Qe} is ${ee.byteLength} bytes, not a view`), null;
-         const Me = new DataView(ee.buffer, ee.byteOffset, le.jb),
-           ae = Me.getUint32(0, !0),
-           Re = Me.getUint32(4, !0);
-         return ae + Re > je.byteLength ? (this.crash(he, `worker-out Init record at ${Qe} names ${Re} bytes at ${ae} outside ${je.byteLength} bytes of memory`), null) : new Uint8Array(je, ae, Re)
-       }
-       forEachOut(ee, Qe, je, Me, ae, Re, ne) {
-         if (!this.headerReadable()) return;
-         const Ye = this.headerView(),
-           re = Ye[je],
-           oe = Ye[Me];
-         if (0 === oe) return;
-         const Ke = this.memory().buffer;
-         if (re % 4 !== 0 || re + oe > Ke.byteLength) return void this.crash(ee, `${Qe} of ${oe} bytes at ${re} outside ${Ke.byteLength} bytes of memory`);
- ... (37 more removed lines; see GitHub link above)
+       _setMonotonicity(tt) {
+         !1 !== this._monotonicity && (this._monotonicity = tt)
```

#### 79. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L787-L788` → after: `L8152-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8152-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8152-L8156) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L787-L788)

```diff
-       headerWord(ee) {
-         return this.headerReadable() ? this.headerView()[ee] : 0
+       _dispatchWrite(tt, pt) {
+         this.onwrite?.(tt, pt), this._emit("write", {
+           start: tt,
+           end: pt
+         })
```

#### 80. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L790-L791` → after: `L8158-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8158-L8160) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L790-L791)

```diff
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
+       slice(tt) {
+         if (!Number.isInteger(tt) || tt < 0) throw new TypeError("offset must be a non-negative integer.");
+         return new mt(this, tt)
```

#### 81. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L793-L795` → after: `L8162-L8177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8162-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8162-L8177) · [Before (L793-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L793-L795)

```diff
-       readLoadCounts(ee) {
-         const Qe = this.loadCountWords();
-         return null !== Qe && (ee.chunksReceived = Qe[le.Jb.ChunksReceived], ee.chunksCancelled = this.headerView()[le.fb.ChunksCancelled], ee.chunksStored = Qe[le.Jb.ChunksStored], ee.jobsSent = Qe[le.Jb.JobsSent], ee.jobsDone = Qe[le.Jb.JobsDone], ee.jobsInFlight = Qe[le.Jb.Job … [truncated]
+     }
+     const Ut = 65536,
+       Gt = 2 ** 32;
+     class et extends bt {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (super(), this.buffer = null, this._maxPos = 0, !tt || "object" !== typeof tt) throw new TypeError("BufferTarget options, when provided, must be an object.");
+         if (void 0 !== tt.onFinalize && "function" !== typeof tt.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
+         if (this._options = tt, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
+           this._buffer = new ArrayBuffer(Ut, {
+             maxByteLength: Gt
+           })
+         } catch {
+           this._buffer = new ArrayBuffer(Ut), this._supportsResize = !1
+         } else this._buffer = new ArrayBuffer(Ut);
+         this._bytes = new Uint8Array(this._buffer)
```

#### 82. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L797-L800` → after: `L8179-L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8179-L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8179-L8190) · [Before (L797-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L797-L800)

```diff
-       readViewQueuedPrograms() {
-         var ee, Qe;
-         const je = null !== (ee = null === (Qe = this.loadCountWords()) || void 0 === Qe ? void 0 : Qe[le.Jb.ViewQueuedPrograms]) && void 0 !== ee ? ee : 0;
-         return 0 === je ? null : je - 1
+       _ensureSize(tt) {
+         let pt = this._buffer.byteLength;
+         for (; pt < tt;) pt *= 2;
+         if (pt !== this._buffer.byteLength) {
+           if (pt > Gt) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
+           if (this._supportsResize) this._buffer.resize(pt);
+           else {
+             const tt = new ArrayBuffer(pt),
+               ht = new Uint8Array(tt);
+             ht.set(this._bytes, 0), this._buffer = tt, this._bytes = ht
+           }
+         }
```

#### 83. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L802-L804` → after: `L8192-L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8192-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8192-L8194) · [Before (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L802-L804)

```diff
-       readFirstViewWait(ee, Qe) {
-         const je = this.loadCountWords();
-         return null === je ? null : [je[le.Jb.FirstViewLinkMs], je[le.Jb.FirstViewTerrainMs], je[le.Jb.FirstViewHeldMs], je[le.Jb.FirstViewOtherMs], je[le.Jb.FirstViewGaps], je[le.Jb.FirstViewGapMs], ee, Qe]
+       _start() {}
+       _write(tt, pt) {
+         this._ensureSize(pt + tt.byteLength), this._bytes.set(tt, pt), this._maxPos = Math.max(this._maxPos, pt + tt.byteLength), this._dispatchWrite(pt, pt + tt.byteLength)
```

#### 84. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L806-L811` → after: `L8196-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8196-L8198) · [Before (L806-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L806-L811)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const ee = this.core.iP();
-         if (0 === ee) return null;
-         const Qe = this.memory().buffer;
-         return Qe !== this.loadCountsBuffer && (this.loadCountsBuffer = Qe, this.loadCounts = new Uint32Array(Qe, ee, le.zb)), this.loadCounts
+       async _flush() {}
+       async _finalize() {
+         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
```

#### 85. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L813-L815` → after: `L8200-L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8200-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8200-L8202) · [Before (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L813-L815)

```diff
-       headerView() {
-         const ee = this.memory().buffer;
-         return ee !== this.headerBuffer && (this.headerBuffer = ee, this.header = new Uint32Array(ee, this.core.DA(), le.eb)), this.header
+       async _close() {}
+       _getSlice(tt, pt) {
+         return this._bytes.slice(tt, pt)
```

#### 86. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L818-L834` → after: `L8205-L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8205-L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8205-L8208) · [Before (L818-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L818-L834)

```diff
-   },
-   39718: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re,
-       g: () => ae
-     });
-     var le = je(6669);
-     let Me = null;
- 
-     function ae(ee) {
-       Me = {
-         scanned: !1
-       };
-       try {
-         return ee()
-       } finally {
- ... (1 more removed lines; see GitHub link above)
+     class kt extends bt {
+       _start() {}
+       _write(tt, pt) {
+         this._dispatchWrite(pt, pt + tt.byteLength)
```

#### 87. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L837-L842` → after: `L8216-L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8216-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8216-L8239) · [Before (L837-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L837-L842)

```diff
- 
-     function Re() {
-       const ee = Me;
-       if (null === ee) return (0, le.e)();
-       const Qe = (0, le.e)(!ee.scanned);
-       return ee.scanned = !0, Qe
+     class mt extends bt {
+       constructor(tt, pt) {
+         super(), this._baseTarget = tt, this._offset = pt
+       }
+       _start() {}
+       _write(tt, pt) {
+         this._baseTarget._write(tt, this._offset + pt), this._dispatchWrite(pt, pt + tt.byteLength)
+       }
+       _flush() {
+         return this._baseTarget._flush()
+       }
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
+       _setMonotonicity(tt) {
+ ... (8 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L845` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8242) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L845)

```diff
-   39820: (ee, Qe, je) => {
+   44438: (tt, pt, ht) => {
```

#### 89. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L849-L853` → after: `L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8246) · [Before (L849-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L849-L853)

```diff
-     const le = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
-     }
+     const Lt = "Mediabunny v1.61.3"
```

#### 90. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L855` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8248) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L855)

```diff
-   39333: (ee, Qe, je) => {
+   44450: (tt, pt, ht) => {
```

#### 91. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L857-L860` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8250) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L857-L860)

```diff
-       b: () => ne,
-       c: () => re,
-       g: () => Re,
-       h: () => Ke
+       d: () => Rt
```

#### 92. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L862-L891` → after: `L8252-L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8252-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8252-L8256) · [Before (L862-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L862-L891)

```diff
-     var le = je(39320),
-       Me = je(10);
-     const ae = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function Re(ee) {
-       if (ee instanceof WebAssembly.RuntimeError) return !0;
-       const Qe = ee instanceof Error ? ee.stack : void 0;
-       return "string" === typeof Qe && ae.test(Qe)
-     }
- 
-     function ne(ee, Qe, je) {
-       var Me;
-       const Re = ee instanceof Error ? ee.name : "thrown",
-         ne = (ee instanceof Error && null !== (Me = ee.stack) && void 0 !== Me ? Me : "").split("\n").filter((ee => ae.test(ee))).slice(0, 8).map((ee => ee.trim())),
-         Ye = null === Qe ? "wasm memory unknown" : `wasm memory ${Math.round(Qe/2**20)} MB`,
-         re = null === je.panic ? "" : `, panic: ${(0,le.k)(je.panic)}`,
- ... (14 more removed lines; see GitHub link above)
+     var Lt = ht(44394);
+     class Rt {
+       constructor(tt, pt) {
+         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, tt._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
+         this.target = tt, tt._setMonotonicity(pt), tt._writerAcquired = !0
```

#### 93. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L893-L906` → after: `L8258-L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8258-L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8258-L8259) · [Before (L893-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L893-L906)

```diff
-     }
-     const oe = 500;
- 
-     function Ke(ee) {
-       let Qe = "[object Object]";
-       try {
-         Qe = String(ee)
-       } catch {}
-       if ("[object Object]" !== Qe) return Qe;
-       try {
-         var je, le;
-         return null !== (je = null === (le = JSON.stringify(ee)) || void 0 === le ? void 0 : le.slice(0, oe)) && void 0 !== je ? je : Qe
-       } catch {
-         return Qe
+       start() {
+         (0, Lt.J)(!this.started), this.target._start(), this.started = !0
```

#### 94. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L908-L942` → after: `L8261-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8261-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L8261-L8302) · [Before (L908-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L908-L942)

```diff
-     }
-   },
-   39320: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => le,
-       g: () => ae,
-       k: () => Ye,
-       n: () => Re,
-       r: () => Me
-     });
-     const le = /^alloc_failed (\d+) bytes$/;
- 
-     function Me(ee, Qe) {
-       return ae(ee, Qe) ? `trap=alloc_failed ${Qe} bytes` : `trap=${ee}`
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+       write(tt) {
+         (0, Lt.J)(this.started && !this.finalized), this.maybeTrackWrites(tt), this.target._write(tt, this.pos), this.pos += tt.byteLength
+       }
+       seek(tt) {
+         this.pos = tt
+       }
+       getPos() {
+         return this.pos
+       }
+       async flush() {
+         return (0, Lt.J)(this.started && !this.finalized), this.target._flush()
+       }
+       async finalize() {
+         (0, Lt.J)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+       }
+       maybeTrackWrites(tt) {
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   39398: (ee, Qe, je) => {
+   45998: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/271.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/271.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => ne,
-       ITEM_SPRITES: () => ae,
-       ITEM_SPRITES_WITHOUT_FILE: () => Re,
-       ITEM_SPRITE_RUNS: () => Me,
-       MAX_SPRITE_ITEM_ID: () => le
+       default: () => At
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L12-L16` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/271.js#L8-L37) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/271.js#L12-L16)

```diff
-     const le = 10217,
-       Me = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       ae = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Re = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       ne = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var Lt = ht(39649),
+       Rt = ht.n(Lt);
+ 
+     function At() {
+       return Rt()('/*! For license information please see replayMoments.worker.8ae95132.worker.js.LICENSE.txt */\n(()=>{var tt={17:(tt,pt,ht)=>{var Lt=ht(26),Rt=ht(45);tt.exports={Protocol:Lt.Service,assemble:Lt.assembleProtocol},Rt.copyOwnProperties(Lt,tt.exports)},26:(tt,pt,ht) … [truncated]
+     }
+   },
+   39649: tt => {
+     tt.exports = function(tt, pt, ht, Lt) {
+       var Rt = self || window;
+       try {
+         try {
+           var At;
+           try {
+             At = new Rt.Blob([tt])
+           } catch (et) {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   39405: (ee, Qe, je) => {
+   57686: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L11` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L6-L7) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L6-L11)

```diff
-       capturePreviewPicture: () => me,
-       holdPreviewsLow: () => ae.g,
-       openLiveFigure: () => Pe,
-       pageRenderBackend: () => Ae.H,
-       rasterNametag: () => ie.rasterNametag,
-       yoursOnly: () => we
+       loadGlbAsset: () => jp,
+       loadGlbTree: () => Cp
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L13-L92` → after: `L9-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L9-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L9-L62) · [Before (L13-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L13-L92)

```diff
-     var le = je(37185),
-       Me = je(37179),
-       ae = je(39413),
-       Re = je(39416),
-       ne = je(4908),
-       Ye = je(5608);
-     var re = je(39420),
-       oe = je(39435),
-       Ke = je(39439),
-       ie = je(39446),
-       Ae = je(39583);
-     const we = !1,
-       fe = {
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: ae.u
- ... (64 more removed lines; see GitHub link above)
+     var Lt = ht(42119),
+       Rt = ht(781),
+       At = ht(1432);
+ 
+     function bt(tt) {
+       return (0, Rt.isThroughDiscordProxy)() ? `https://${At.d.discordDomain}/${tt.href}` : tt.href
+     }
+     const Ut = {
+       scriptUrl: bt(new ht.U(ht(57688))),
+       wasmBinaryUrl: bt(new ht.U(ht(57694)))
+     };
+     var Gt = ht(3050),
+       et = ht(39649),
+       kt = ht.n(et);
+ 
+     function mt() {
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L94-L101` → after: `L64-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L64-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L64-L78) · [Before (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L94-L101)

```diff
-           Qe(Ke.e)
-         },
-         hitMask: () => pe,
-         close: () => {
-           var ee;
-           Ae = !0, null === (ee = ce) || void 0 === ee || ee(), ie.close()
-         }
-       }
+           const At = ht.slice().buffer,
+             bt = {
+               id: "init",
+               url: tt,
+               wasmBinary: At
+             };
+           Rt.postMessage(bt, [At])
+         }))
+       }))
+     }
+ 
+     function Mt(tt) {
+       const pt = ot.indexOf(tt); - 1 !== pt && ot.splice(pt, 1);
+       const ht = It.shift();
+       ht && jt(ht)
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L105-L111` → after: `L82-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L82-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L82-L105) · [Before (L105-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L105-L111)

```diff
-       return new Promise((je => {
-         const le = Me => {
-           (0, ae.c)((() => {
-             if (!Qe()) return void je(null);
-             const ae = ee.isConnected ? (0, re.e)((0, re.c)(ee)) : null;
-             null !== ae || Me <= 1 || !ee.isConnected ? je(ae) : le(Me - 1)
-           }))
+       tt.busy = !0, tt.releaseTimer && (clearTimeout(tt.releaseTimer), tt.releaseTimer = null);
+       tt.worker.then((ht => {
+         const Lt = Qt++;
+         ht.onmessage = Rt => {
+           let {
+             data: At
+           } = Rt;
+           if (("decoded" === At.id || "decodeError" === At.id) && At.seq === Lt) {
+             if (ht.onmessage = null, ht.onerror = null, "decoded" === At.id) return Yt.decodes++, pt.resolve({
+               indices: At.indices,
+               attributes: At.attributes,
+               totalVertices: At.totalVertices
+             }), void(() => {
+               const pt = It.shift();
+               pt ? Ct(tt, pt) : (tt.busy = !1, tt.releaseTimer = setTimeout((() => {
+                 const pt = ot.indexOf(tt); - 1 !== pt && ot.splice(pt, 1), tt.worker.then((tt => {
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L113` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L107-L116) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L113)

```diff
-         le(Ke.e)
+         const Rt = {
+           id: "decode",
+           seq: Lt,
+           data: pt.data,
+           attributeIds: pt.attributeIds,
+           expected: pt.expected
+         };
+         ht.postMessage(Rt, [pt.data.buffer])
+       }), (ht => {
+         pt.reject(ht instanceof Error ? ht : new Error(String(ht))), Mt(tt)
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L116-L123` → after: `L119-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L119-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L119-L137) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L116-L123)

```diff
-   },
-   39416: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => le,
-       c: () => ae
-     });
-     const le = 4e5,
-       Me = 2;
+ 
+     function jt(tt) {
+       const pt = ot.find((tt => !tt.busy));
+       if (pt) Ct(pt, tt);
+       else {
+         if (Bt ??= (0, Ot.f)() ? 1 : function(tt, pt) {
+             const ht = tt ? Math.max(1, Math.min(Math.floor(.5 * tt), 4)) : 1;
+             return pt ? Math.min(ht, ft) : ht
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Tt.isMobile)()), ot.length < Bt) {
+           const pt = {
+             worker: Dt(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return ot.push(pt), Yt.mostWorkers = Math.max(Yt.mostWorkers, ot.length), void Ct(pt, tt)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L126-L128` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L140-L148) · [Before (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L126-L128)

```diff
-       let [ae, Re] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Qe], ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : le, Ye = Math.min(Number.isFinite(je) && je > 0 ? je : 1, Me);
-       const re = Math.max(0, ae, ee) * Math.max(0, Re, Qe) * Ye * Ye;
-       return re > ne && (Ye *= Math.sqrt(ne / re)), [Math.max(1, Math.floor(Math.max(0, ee) * Ye)), Math.max(1, Math.floor(Math.max(0, Qe) * Ye))]
+       return new Promise(((Lt, Rt) => {
+         jt({
+           data: new Int8Array(tt.buffer, tt.byteOffset, tt.byteLength).slice(),
+           attributeIds: pt,
+           expected: ht,
+           resolve: Lt,
+           reject: Rt
+         })
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L130-L131` → after: `L150-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L150-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L150-L161) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L130-L131)

```diff
-   },
-   39811: (ee, Qe, je) => {
+     var Xt = ht(41523),
+       st = ht(41533),
+       dt = ht(37652),
+       Wt = ht(37643);
+     const ut = {
+       index: -1,
+       magFilter: void 0,
+       minFilter: void 0,
+       wrapS: void 0,
+       wrapT: void 0
+     };
+ 
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L133-L145` → after: `L163-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L163-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L163-L429) · [Before (L133-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L133-L145)

```diff
-       return "fetch" === ee || "timeout" === ee || "integrity" === ee ? "download" : "browser"
-     }
-     je.d(Qe, {
-       d: () => Me,
-       g: () => Ye,
-       j: () => oe,
-       l: () => ne,
-       o: () => Re,
-       q: () => re,
-       s: () => le,
-       u: () => ae
-     });
-     const Me = "https://discord.gg/playbloxd";
+       const pt = (0, Wt.h)(tt.byteLength);
+       if (pt) throw new dt.s(pt);
+       const {
+         json: ht,
+         bin: Lt
+       } = (0, dt.I)(tt), Rt = (0, Wt.f)(ht, Lt);
+       if (Rt) throw new dt.s(Rt);
+       try {
+         return function(tt, pt) {
+           var ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt;
+           const it = new Map,
+             qt = ht => {
+               let Lt = it.get(ht);
+               if (!Lt) {
+                 var Rt;
+                 const At = tt.bufferViews[ht],
+ ... (251 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L148-L171` → after: `L432-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L432-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L432-L512) · [Before (L148-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L148-L171)

```diff
-       return "download" === ee ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === ee || "noContext" === ee || "graphicsLost" === ee ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ee}Title`,
-         help: `wasmUnsupported:${ee}Help${Qe?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (8 more removed lines; see GitHub link above)
+       const ht = pt.attributes.map((tt => {
+         let {
+           kind: pt,
+           data: ht,
+           size: Lt,
+           byteOffset: Rt,
+           byteStride: At,
+           normalized: bt
+         } = tt;
+         return {
+           kind: pt,
+           data: ht,
+           offset: Rt,
+           stride: At,
+           components: Lt,
+           glType: 5120 + Nt.indexOf(ht.constructor),
+ ... (65 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L176-L178` → after: `L517-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L517-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L517-L694) · [Before (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L176-L178)

```diff
-       return {
-         ...ae(ee, Qe),
-         help: Qe ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
+       let {
+         translation: ht,
+         rotation: Lt,
+         scale: Rt
+       } = tt;
+       const At = new Float32Array(16);
+       return (0, Xt.e)(Rt, 0, Lt, 0, ht, 0, At), pt && (0, Xt.p)(At, pt, 0, At), At
+     }
+     class Rp {
+       constructor(tt, pt, ht, Lt) {
+         this.model = tt, this.decode = pt, this.fileInfo = ht, this.uniqueRootUrl = Lt, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const Rt = new Set,
+           At = (pt, ht) => {
+             const Lt = tt.nodes[pt];
+             if (this.parents.has(Lt)) throw new dt.o(`/nodes/${pt}: Invalid recursive node hierarchy`);
+             this.parents.set(Lt, ht);
+ ... (162 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L183-L190` → after: `L702-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L702-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L702-L794) · [Before (L183-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L183-L190)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ee}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       if (null === tt || void 0 === tt || !tt.min || !tt.max) return null;
+       const [pt, ht, Lt] = tt.min, [Rt, At, bt] = tt.max, {
+         BoundingInfo: Ut,
+         ar: Gt
+       } = (0, bp.e)();
+       return new Ut(new Gt(pt, ht, Lt), new Gt(Rt, At, bt))
+     }
+ 
+     function kp(tt) {
+       (0, Up.h)(tt) || (tt.geometry && tt.geometry.useBoundingInfoFromGeometry ? tt._updateBoundingInfo() : tt.refreshBoundingInfo(!0, !0))
+     }
+     class mp {
+       constructor(tt, pt) {
+         this.bK = tt, this.decode = pt, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+       }
+       viewBytes(tt) {
+ ... (77 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L195-L204` → after: `L806-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L806-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L806-L815) · [Before (L195-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L195-L204)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Qe ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: ee.code
-         },
-         discordLink: Qe,
-         confirm: "general:reload",
-         cancel: "general:back"
+       tt.metadata = tt.metadata || {};
+       const ht = tt._internalMetadata = tt._internalMetadata || {},
+         Lt = ht.yV = ht.yV || {};
+       (Lt.pointers = Lt.pointers || []).push(pt)
+     }
+ 
+     function Qp(tt, pt) {
+       if (pt && Object.keys(pt).length > 0) {
+         const ht = tt.metadata = tt.metadata || {};
+         (ht.yV = ht.yV || {}).extras = pt
```

#### 15. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L208-L216` → after: `L819-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L819-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L819-L1026) · [Before (L208-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L208-L216)

```diff
-     function re() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+     function Yp(tt, pt) {
+       pt.position = tt.translation ? rp.ar.FromArray(tt.translation) : rp.ar.Zero(), pt.rotationQuaternion = tt.rotation ? rp.Quaternion.FromArray(tt.rotation) : rp.Quaternion.Identity(), pt.sm = tt.scale ? rp.ar.FromArray(tt.scale) : rp.ar.One()
+     }
+     class Bp {
+       constructor(tt, pt) {
+         if (this.bK = tt, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, pt) {
+           const pt = tt.Vr(),
+             ht = tt.iJ.add((() => {
+               this.dispose()
+             })),
+             Lt = pt.Hr.add((() => {
+               for (const tt of [...this.geometries, ...this.meshes, ...this.textures]) tt._rebuild()
+             }));
+           this.release = () => {
+             tt.iJ.remove(ht), pt.Hr.remove(Lt)
+           }
+ ... (192 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L220-L230` → after: `L1030-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1030-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/272.js#L1030-L1044) · [Before (L220-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/272.js#L220-L230)

```diff
-     function oe(ee, Qe, je) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: je ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: ee.reason
-         },
-         discordLink: null === ee.name,
-         confirm: Qe ? "general:reconnect" : ee.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+     function Mp() {
+       Op.d.dracoDecodes = Yt.decodes, Op.d.dracoWorkersStarted = Yt.workersStarted, Op.d.dracoMostWorkers = Yt.mostWorkers
+     }
+     async function Cp(tt, pt, ht, Rt, At) {
+       try {
+         return await async function(tt, pt, ht, Rt, At, bt) {
+           var Ut;
+           let Gt;
+           const et = null === (Ut = (0, qp.d)()) || void 0 === Ut ? void 0 : Ut.Wm,
+             kt = null !== et && void 0 !== et && et.ff && pt === et.bJ() ? et : null,
+             mt = At && !kt;
+           return await Ap(tt, pt, ht, Rt, Lt.e, (tt => (Gt = new Bp(pt, mt), new Dp(tt, pt, Gt, mt, new mp(pt, Rt), bt, kt).load())), !At), Gt
+         }(tt, pt, ht, lt, Rt, At)
+       } finally {
+         Mp()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/273.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   39446: (ee, Qe, je) => {
+   57699: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/273.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/273.js#L6)

```diff
-       rasterNametag: () => Re
+       default: () => At
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8-L33` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/273.js#L8-L35) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/273.js#L8-L33)

```diff
-     var le = je(39455),
-       Me = je(39457),
-       ae = je(39552);
-     async function Re(ee) {
-       var Qe;
-       await ae.h.load();
-       const je = {
-           name: ee.name,
-           info: null,
-           colour: null !== (Qe = ee.nameColour) && void 0 !== Qe ? Qe : "default",
-           ranks: ee.ranks,
-           effects: [],
-           health: null,
-           gR: null,
-           hideNameSeed: null,
-           player: !ee.isYou && void 0 === ee.relation
- ... (10 more removed lines; see GitHub link above)
+     var Lt = ht(39649),
+       Rt = ht.n(Lt);
+ 
+     function At() {
+       return Rt()('/*! For license information please see 8wx45.procGen.worker.693743e1.worker.js.LICENSE.txt */\n(()=>{var tt={63:tt=>{const pt="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,ht=()=>pt.now(),Lt=tt=>tt===1/0||(tt=> … [truncated]
+     }
+   },
+   39649: tt => {
+     tt.exports = function(tt, pt, ht, Lt) {
+       var Rt = self || window;
+       try {
+         try {
+           var At;
+           try {
+             At = new Rt.Blob([tt])
+           } catch (et) {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/274.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/274.js#L4-L7)

```diff
-   39581: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => ne,
-       i: () => Re
+   57710: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => At
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L9-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/274.js#L8-L9) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/274.js#L9-L11)

```diff
-     var le = je(5431);
-     let Me = null,
-       ae = null;
+     var Lt = ht(39649),
+       Rt = ht.n(Lt);
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L14-L644` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/274.js#L12) · [Before (L14-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/274.js#L14-L644)

```diff
-       return ae ??= je.e(271).then((() => je(39398))).then((ee => {
-         let {
-           ITEM_SPRITES: Qe,
-           ITEM_SPRITES_WITHOUT_FILE: je,
-           ITEM_FILES_WITHOUT_SPRITE: ae
-         } = ee;
-         Me = function(ee, Qe, je) {
-           const Me = new Set,
-             ae = (0, le.x)(Qe);
-           let Re = 0;
-           for (const [le, ne] of ee.entries()) le === ae[Re] ? Re++ : Me.add(ne);
-           if ("" !== je)
-             for (const ne of je.split(le.t)) Me.add(ne);
-           return Me
-         }(Qe.split(le.t), je, ae)
-       }), (ee => {
- ... (615 more removed lines; see GitHub link above)
+       return Rt()('(()=>{var tt={20:(tt,pt,ht)=>{tt.exports=ht.p+"static/media/bloxd_wasm_bg.4d33b17341ed45975e7b.wasm"},26:(tt,pt,ht)=>{tt.exports=ht.p+"static/media/bloxd_wasm_textures_bg.90ad35b7f6fe7a5f4212.wasm"},11:(tt,pt,ht)=>{tt.exports=ht.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L647-L840` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/274.js#L15-L18) · [Before (L647-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/274.js#L647-L840)

```diff
-   39552: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => QQ,
-       e: () => nQ,
-       f: () => Ve,
-       h: () => Ze,
-       l: () => De,
-       o: () => eQ,
-       q: () => oQ,
-       t: () => ue,
-       w: () => xe
-     });
-     var le = je(6085),
-       Me = je(6118),
-       ae = je(37130),
-       Re = je(5422),
- ... (178 more removed lines; see GitHub link above)
+   39649: tt => {
+     tt.exports = function(tt, pt, ht, Lt) {
+       var Rt = self || window;
+       try {
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L842-L851` → after: `L20-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L20-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/274.js#L20-L31) · [Before (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/274.js#L842-L851)

```diff
-           return function(ee, Qe) {
-             let [je, le, Me] = Qe;
-             const ae = (0, re.f)(ee.width, ee.height),
-               {
-                 canvas: Re
-               } = ae;
-             return ae.drawImage(ee, 0, 0), ae.globalCompositeOperation = "multiply", ae.fillStyle = `rgb(${je}, ${le}, ${Me})`, ae.fillRect(0, 0, Re.width, Re.height), ae.globalCompositeOperation = "destination-in", ae.drawImage(ee, 0, 0), Re
-           }(le, je)
-         } finally {
-           le.close()
+           var At;
+           try {
+             At = new Rt.Blob([tt])
+           } catch (et) {
+             (At = new(Rt.BlobBuilder || Rt.WebKitBlobBuilder || Rt.MozBlobBuilder || Rt.MSBlobBuilder)).append(tt), At = At.getBlob()
+           }
+           var bt = Rt.URL || Rt.webkitURL,
+             Ut = bt.createObjectURL(At),
+             Gt = new Rt[pt](Ut, ht);
+           return bt.revokeObjectURL(Ut), Gt
+         } catch (et) {
+           return new Rt[pt]("data:application/javascript,".concat(encodeURIComponent(tt)), ht)
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L853-L934` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/274.js#L33-L35) · [Before (L853-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/274.js#L853-L934)

```diff
-       })).then((ee => {
-         jQ.get(Me) === Re && lQ.delete(Me), ee !== Re.image && (Re.image = ee, ue(!1))
-       }), (Qe => {
-         console.warn(`[bloxd-wasm-client] text icon ${ee} did not load`, Qe), jQ.get(Me) === Re && (jQ.delete(Me), lQ.delete(Me), null !== Re.image && ue(!1))
-       })), Re.image
-     }(0, Ae.b)((() => {
-       lQ.clear();
-       for (const [ee, {
-           image: Qe
-         }] of jQ) null !== Qe && lQ.set(ee, Qe);
-       jQ.clear(), ue(!1)
-     }));
-     const aQ = new Set(le.e),
-       RQ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);
- 
-     function nQ() {
- ... (66 more removed lines; see GitHub link above)
+       } catch (et) {
+         if (!Lt) throw Error("Inline worker is not supported");
+         return new Rt[pt](Lt, ht)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/275.js#L4-L12) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/275.js#L4)

```diff
-   39464: (ee, Qe, je) => {
+   40058: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Ut
+     });
+     const Lt = 1 << 20,
+       Rt = 1 << 21,
+       At = 1024,
+       bt = 2048;
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6-L17` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/275.js#L14-L18) · [Before (L6-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/275.js#L6-L17)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Qe).getContext("2d", je);
-       const le = document.createElement("canvas");
-       return le.width = ee, le.height = Qe, le.getContext("2d", je)
-     }
- 
-     function Me(ee, Qe) {
-       return ee.getContext("2d", Qe)
-     }
-     je.d(Qe, {
-       e: () => Me,
-       f: () => le
-     })
+       const Ut = tt + Lt,
+         Gt = pt + At,
+         et = ht + Lt;
+       return Ut < 0 || Ut >= Rt || et < 0 || et >= Rt || Gt < 0 || Gt >= bt ? -1 : (Ut * Rt + et) * bt + Gt
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L19-L40` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/275.js#L20) · [Before (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/275.js#L19-L40)

```diff
-   39563: (ee, Qe, je) => {
-     function le() {
-       return je(39568)
-     }
- 
-     function Me() {
-       return je(39575)
-     }
- 
-     function ae(ee) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
-     }
-     je.d(Qe, {
-       e: () => ae,
-       g: () => le,
-       k: () => Me
- ... (6 more removed lines; see GitHub link above)
+   40052: (tt, pt, ht) => {
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L44` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/275.js#L55) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/275.js#L44)

```diff
-       j: () => oe,
+       i: () => Xt,
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L47-L49` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/275.js#L58-L68) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/275.js#L47-L49)

```diff
-       q: () => re,
-       s: () => le,
-       u: () => ae
+       p: () => ut,
+       t: () => It,
+       x: () => qt,
+       B: () => ot,
+       D: () => lt,
+       E: () => wt,
+       H: () => Dt,
+       L: () => vt,
+       P: () => zt,
+       S: () => Pt,
+       U: () => Ft
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L51` → after: `L70-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L70-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/275.js#L70-L223) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/275.js#L51)

```diff
-     const Me = "https://discord.gg/playbloxd";
+     var Lt = ht(7139),
+       Rt = ht(40049),
+       At = (ht(40052), ht(9));
+     class bt {
+       constructor(tt, pt) {
+         this.memory = tt, this.access = pt, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new At.n(0), this.f32 = new At.g(0), this.u8 = new At.e(0), this.dataView = new At.k(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, At.G)(this.memory()), this.u32 = new At.n(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new At.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new At.e(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, At.G)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (138 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L54-L79` → after: `L226-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L226-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/275.js#L226-L240) · [Before (L54-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/275.js#L54-L79)

```diff
-       return "download" === ee ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === ee || "noContext" === ee || "graphicsLost" === ee ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ee}Title`,
-         help: `wasmUnsupported:${ee}Help${Qe?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (10 more removed lines; see GitHub link above)
+       tt.forEachWorkerOut(((ht, Rt, At) => {
+         if ((0, Lt.ce)(ht)) try {
+           var bt;
+           null === (bt = pt.worldgen) || void 0 === bt || bt.take(ht, At)
+         } catch (Gt) {
+           tt.crash(Dt, Gt)
+         } else try {
+           var Ut;
+           null === (Ut = pt.mesh) || void 0 === Ut || Ut.take(ht, Rt, At)
+         } catch (Gt) {
+           tt.crash(ut, Gt)
+         }
+       }))
+     }
+     const gt = 1048576;
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L83-L86` → after: `L891-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L891-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/275.js#L891-L894) · [Before (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/275.js#L83-L86)

```diff
-         ...ae(ee, Qe),
-         help: Qe ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
-       }
-     }
+         arrayBufferDetached: (0, Rt.R)(null === (pt = (0, Rt.N)(ht, "detached")) || void 0 === pt ? void 0 : pt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const kt = 500;
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L90-L144` → after: `L940-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L940-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/275.js#L940-L949) · [Before (L90-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/275.js#L90-L144)

```diff
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ee}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
-     }
- 
-     function Ye(ee, Qe) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Qe ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
- ... (39 more removed lines; see GitHub link above)
+         kind: Lt,
+         panic: At > 0 ? null : Rt,
+         refusedBytes: At
+       }
+     }
+     const Ut = 300;
+ 
+     function Gt(tt) {
+       return tt.replace(/\s*\n\s*/g, " / ").slice(0, Ut)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4-L889` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/276.js#L4-L16) · [Before (L4-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/276.js#L4-L889)

```diff
-   43857: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => le,
-       h: () => Me
-     });
-     const le = "The world isn't loaded, so no blocks can be seen.",
-       Me = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43116: (ee, Qe, je) => {
-     function le(ee) {
-       return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
-     }
-     je.d(Qe, {
-       d: () => le
-     })
-   },
- ... (870 more removed lines; see GitHub link above)
+   39743: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       ITEM_FILES_WITHOUT_SPRITE: () => Ut,
+       ITEM_SPRITES: () => At,
+       ITEM_SPRITES_WITHOUT_FILE: () => bt,
+       ITEM_SPRITE_RUNS: () => Rt,
+       MAX_SPRITE_ITEM_ID: () => Lt
+     });
+     const Lt = 10217,
+       Rt = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       At = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       bt = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       Ut = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277];
+ export const ids = [277, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L4)

```diff
-   57435: (ee, Qe, je) => {
+   39781: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L7) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L8-L9)

```diff
-       i: () => Re,
-       j: () => re
+       g: () => Gt
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L11-L34` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L9-L13) · [Before (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L11-L34)

```diff
-     var le = je(41040),
-       Me = je(42697),
-       ae = je(42693);
- 
-     function Re(ee, Qe, je, le) {
-       const Me = ae.p;
-       Qe.fill(0), ee.gravity.toArray(Qe, Me.gravity), ee.colorDead.toArray(Qe, Me.colorDead), je[Me.ramp] = ee.useRampGradients ? 1 : 0;
-       const Re = ee.getColorGradients(),
-         ne = ie(ee, Re, "colour", le);
-       je[Me.colorCount] = ne;
-       for (let ae = 0; ae < ne; ae++) {
-         var Ye;
-         const ee = Re[Ae(Re, ae)];
-         Qe[Me.colorPositions + ae] = ee.gradient, ee.color1.toArray(Qe, Me.color1 + 4 * ae), (null !== (Ye = ee.color2) && void 0 !== Ye ? Ye : ee.color1).toArray(Qe, Me.color2 + 4 * ae)
-       }
-       const re = ee.getVelocityGradients(),
- ... (8 more removed lines; see GitHub link above)
+     var Lt = ht(39771),
+       Rt = ht(39763);
+     const At = 16,
+       bt = 40;
+     let Ut = null;
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L36` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L15-L23) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L36)

```diff
-     function ne() {
+     function Gt(tt) {
+       const pt = kt({
+         canvas: tt,
+         x: 0,
+         width: tt.width
+       }, bt);
+       if (null === pt || !(0, Lt.b)(pt.pixels)) return null;
+       const ht = new Uint8Array(pt.cols * pt.rows);
+       for (let Lt = 0; Lt < ht.length; Lt++) ht[Lt] = 0 !== pt.pixels[4 * Lt + 3] ? 1 : 0;
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L38-L39` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L25-L27) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L38-L39)

```diff
-         key: [],
-         texels: new Uint8Array(4 * ae.h)
+         cols: pt.cols,
+         rows: pt.rows,
+         drawn: ht
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L44-L49` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L31-L33) · [Before (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L44-L49)

```diff
-     function re(ee, Qe) {
-       return oe(ee, Ye), !Pe(Ye, Qe.key) && (Qe.key.length = 0, Qe.key.push(...Ye), Qe.key.length > 0 && function(ee, Qe) {
-         for (let je = 0; je < ae.h; je++) Me.h.GetCurrentGradient(je / ae.h, ee, ((ee, Qe, je) => {
-           le.Color3.LerpToRef(ee.color, Qe.color, je, Ke)
-         })), Qe[4 * je] = 255 * Ke.r, Qe[4 * je + 1] = 255 * Ke.g, Qe[4 * je + 2] = 255 * Ke.b, Qe[4 * je + 3] = 255
-       }(ee.getRampGradients(), Qe.texels), !0)
+     function et(tt) {
+       const pt = kt((0, Rt.b)(tt), At);
+       return null !== pt && (0, Lt.b)(pt.pixels)
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L53-L57` → after: `L37-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L37-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L37-L52) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L53-L57)

```diff
-       Qe.length = 0;
-       const je = ee.useRampGradients ? ee.getRampGradients() : null;
-       if (null !== je && void 0 !== je && je.length) {
-         Qe.push(je.length);
-         for (const ee of je) Qe.push(ee.gradient, ee.color.r, ee.color.g, ee.color.b)
+       let {
+         canvas: ht,
+         x: Lt,
+         width: Rt
+       } = tt;
+       if (0 === Rt || 0 === ht.height) return null;
+       if (Ut ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === Ut) return null;
+       const At = Ut.canvas;
+       At.height = Math.min(ht.height, pt), At.width = Math.max(1, Math.round(Rt * At.height / ht.height));
+       const bt = Ut;
+       return bt.imageSmoothingQuality = "high", bt.drawImage(ht, Lt, 0, Rt, ht.height, 0, 0, At.width, At.height), {
+         cols: At.width,
+         rows: At.height,
+         pixels: bt.getImageData(0, 0, At.width, At.height).data
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L88-L112` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L56) · [Before (L88-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L88-L112)

```diff
-   45572: (ee, Qe, je) => {
-     function le(ee, Qe, je) {
-       const le = Qe * Qe * 4,
-         Me = ee[0].layers,
-         ae = Me * (ee.length - 1) + ee[ee.length - 1].layers,
-         Re = new Uint8Array(ae * le);
-       ee.forEach(((Qe, je) => {
-         const ae = je + 1 < ee.length ? Math.min(Qe.layers, Me) : Qe.layers;
-         Re.set(new Uint8Array(Qe.pixels.buffer, Qe.pixels.byteOffset, ae * le), je * Me * le)
-       }));
-       const ne = Math.max(1, Math.min(ae, je || ae));
-       if (ne === ae) return [{
-         pixels: Re,
-         layers: ae
-       }];
-       const Ye = [];
- ... (9 more removed lines; see GitHub link above)
+   39785: (tt, pt, ht) => {
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L114-L115` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L58-L59) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L114-L115)

```diff
-       c: () => le,
-       f: () => ae
+       d: () => At,
+       g: () => Ut
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L117` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L61-L64) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L117)

```diff
-     const Me = new WeakMap;
+     var Lt = ht(752),
+       Rt = ht(4218);
+     const At = 30,
+       bt = 1e4;
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L120-L141` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L67-L69) · [Before (L120-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L120-L141)

```diff
-       var le, ae;
-       const Re = null !== (le = Me.get(ee)) && void 0 !== le ? le : new Map;
-       Me.set(ee, Re);
-       const ne = null !== (ae = Re.get(Qe[0])) && void 0 !== ae ? ae : [];
-       Re.set(Qe[0], ne);
-       const Ye = ne.find((ee => ee.urls.length === Qe.length && ee.urls.every(((ee, je) => ee === Qe[je]))));
-       if (Ye) return Ye.built;
-       const re = {
-         urls: [...Qe],
-         built: je()
-       };
-       return ne.push(re), re.built.catch((() => {
-         ne.splice(ne.indexOf(re), 1)
-       })), re.built
-     }
-   },
- ... (6 more removed lines; see GitHub link above)
+       for (const bt of Lt.y) {
+         var At;
+         tt.setCosmetic(bt, null !== (At = pt.cosmetics[bt]) && void 0 !== At ? At : (0, Rt.d)(bt))
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L148-L152` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L82-L84) · [Before (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L148-L152)

```diff
-   57479: (ee, Qe, je) => {
-     je.d(Qe, {
-       createLiteRendererAsync: () => Vo,
-       liteBabylonBackend: () => Ie,
-       setPipelineFailureHook: () => nQ
+   39787: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       rasterNametag: () => bt
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L154-L355` → after: `L86-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L86-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L86-L111) · [Before (L154-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L154-L355)

```diff
-     var le = je(41040),
-       Me = je(41367),
-       ae = je(41784),
-       Re = je(41094),
-       ne = je(41798);
-     class Ye extends ne.d {
-       constructor() {
-         for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
-         super(...Qe), this.color = new le.Color3(1, 1, 1), this.alpha = 1, this.material = {
-           name: "colorShader",
-           uniqueId: Qe[0].yE().getUniqueId(),
-           shaderPath: "color",
-           fillMode: 4,
-           sideOrientation: null,
-           alphaMode: 2,
-           forceDepthWrite: !1,
- ... (186 more removed lines; see GitHub link above)
+     var Lt = ht(39795),
+       Rt = ht(39801),
+       At = ht(39902);
+     async function bt(tt) {
+       var pt;
+       await At.i.load();
+       const ht = {
+           name: tt.name,
+           info: null,
+           colour: null !== (pt = tt.nameColour) && void 0 !== pt ? pt : "default",
+           ranks: tt.ranks,
+           effects: [],
+           health: null,
+           ub: null,
+           hideNameSeed: null,
+           player: !tt.isYou && void 0 === tt.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L358-L372` → after: `L114-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L114-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L114-L139) · [Before (L358-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L358-L372)

```diff
- 
-     function ye() {
-       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
-     }
-     const Ie = {
-       Eae: ye,
-       Aoe: (ee, Qe) => {
-         const je = new Ce(ee.engine, le.e.FromArray(Qe.clearColor), le.Color3.FromArray(Qe.ambientColor));
-         (0, Re.d)(qe, je), ee.KN = je,
-           function(ee, Qe) {
-             const je = Object.assign((0, Je.i)(ee, "camera"), {
-               layerMask: 268435455
-             });
-             ee.model.nodes.setWorldSource(je.row, ee.model.view.worldMatrix), ee.camera = Qe.activeCamera = je
-           }(ee, je), (0, Me.i)(ee, ((ee, Qe, je) => (0, ae.h)(ee, Qe, je, ne.d)))
+   },
+   39745: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       capturePreviewPicture: () => qt,
+       holdPreviewsLow: () => At.g,
+       openLiveFigure: () => it,
+       pageRenderBackend: () => Ot.A,
+       rasterNametag: () => Tt.rasterNametag,
+       yoursOnly: () => rt
+     });
+     var Lt = ht(37510),
+       Rt = ht(37499),
+       At = ht(39749),
+       bt = ht(39756),
+       Ut = ht(5092),
+       Gt = ht(5860);
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L374-L417` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L141) · [Before (L374-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L374-L417)

```diff
-       roe: () => {},
-       setBabylonFog: () => {},
-       Noe: ye,
-       coe: () => {},
-       linesFromArrays: (ee, Qe, je) => (0, ae.h)(ee, Qe, je, Ye),
-       iN: () => {},
-       poe: ye
-     };
-     var He = je(57536),
-       se = je(57541),
-       be = je(57549);
-     class de {
-       constructor(ee) {
-         this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
-         const Qe = new Promise((ee => {
-           this.refused = ee
- ... (28 more removed lines; see GitHub link above)
+       Kt = bt.e * Gt.f / Gt.e;
```

#### 17. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L420-L456` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L144-L150) · [Before (L420-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L420-L456)

```diff
-       const Me = ee.createBuffer({
-         label: le,
-         size: Xe(Qe.byteLength),
-         usage: je,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(Me.getMappedRange(), 0, Qe.byteLength).set(new Uint8Array(Qe.buffer, Qe.byteOffset, Qe.byteLength)), Me.unmap(), Me
-     }
- 
-     function Ee(ee, Qe) {
-       return Math.floor(Math.log2(Math.max(ee, Qe))) + 1
-     }
- 
-     function Ve(ee, Qe, je, le, Me, ae) {
-       const Re = ee.createTexture({
-           label: ae,
- ... (21 more removed lines; see GitHub link above)
+       const Tt = Rt.j.openCharacter(tt, "player");
+       let Ot = !1,
+         rt = !1,
+         it = null,
+         qt = {
+           alpha: Lt.e.player.yaw,
+           beta: Lt.e.player.pitch
```

#### 18. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L458-L478` → after: `L152-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L152-L167) · [Before (L458-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L458-L478)

```diff
-       ne(Qe, 0, je, le);
-       let Ye = 1;
-       for (const re of function*(ee, Qe, je, le) {
-           let Me = ee,
-             ae = Qe,
-             Re = je;
-           for (; ae > 1 || Re > 1;) {
-             const ee = Math.max(1, ae >> 1),
-               Qe = Math.max(1, Re >> 1),
-               je = new Uint8Array(ee * Qe * le * 4),
-               ne = 4 * ae;
-             let Ye = 0;
-             for (let re = 0; re < le; re++) {
-               const le = re * ne * Re;
-               for (let re = 0; re < Qe; re++) {
-                 const Qe = le + Math.min(2 * re, Re - 1) * ne,
- ... (5 more removed lines; see GitHub link above)
+       let ot = null,
+         It = null;
+       const Qt = async () => {
+         const tt = Tt.dev.canvas(),
+           pt = await (Lt = () => tt.isConnected && (0, kt.e)(tt), Rt = At.d, bt = () => !Ot && Tt.isReady(), Ut = ft, new Promise((tt => {
+             let pt = Number.NEGATIVE_INFINITY;
+             const ht = () => {
+               Rt((() => {
+                 try {
+                   if (!bt()) return void tt(!1);
+                   if (Ut.skip()) return void tt(!0);
+                   const Rt = Ut.now();
+                   if (Rt - pt >= Ut.minGapMs && (pt = Rt, Lt())) return void tt(!0);
+                   ht()
+                 } catch (Rt) {
+                   console.warn("[loading-character] couldn't read a figure's frame", Rt), tt(!1)
```

#### 19. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L480-L686` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L169-L172) · [Before (L480-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L480-L686)

```diff
-               }
-             }
-             yield {
-               data: je,
-               width: ee,
-               height: Qe
-             }, Me = je, ae = ee, Re = Qe
-           }
-         }(Qe, je, le, Me)) ne(re.data, Ye++, re.width, re.height);
-       return Re
-     }
-     const ue = {
-       premultiplyAlpha: "none",
-       colorSpaceConversion: "none"
-     };
- 
- ... (191 more removed lines; see GitHub link above)
+               }))
+             };
+             ht()
+           })));
```

#### 20. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L688-L759` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L174) · [Before (L688-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L688-L759)

```diff
-         super(ee), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (le = null === je | … [truncated]
-           this.inputs[ee] = new wQ(this.attributesKey, 4 * this.offsets[Qe], 4 * this.rowStride, je.strides[ee])
-         })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), ee.batchUploads.set(Qe, this), Qe.sE.addOnce((() => {
-           this.release()
-         }))
-       }
-       rebind() {
-         this.bind(this.matrices, this.attributes)
-       }
-       get packedMatrices() {
-         return this.matrices
-       }
-       packedRowMesh(ee) {
-         const Qe = this.packedBatch;
-         return Qe.renderSelf ? 0 === ee ? this.packedSource : Qe.instances[ee - 1] : Qe.instances[ee]
-       }
- ... (56 more removed lines; see GitHub link above)
+         return !pt || Ot || rt || (rt = !0, ht(!0)), pt
```

#### 21. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L761-L782` → after: `L176-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L176-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L176-L192) · [Before (L761-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L761-L782)

```diff
- 
-     function mQ(ee, Qe, je) {
-       var le;
-       let Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-         ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PQ;
-       const Re = null !== (le = Qe._colorFormat) && void 0 !== le ? le : "bgra8unorm",
-         ne = Me ? 15 : 0;
-       return je ? {
-         ...ee,
-         targets: [{
-           format: Re,
-           blend: {
-             color: je,
-             alpha: ae
-           },
-           writeMask: ne
- ... (6 more removed lines; see GitHub link above)
+       return Tt.ready.then((() => !Ot && (0, mt.g)(Tt, pt, At.d))).then((async tt => {
+         if (!Ot && Tt.isReady() && await Qt() && tt) return (0, et.e)(Tt.dev.canvas(), (() => !Ot && Tt.isReady()), Gt, mt.d)
+       })).catch((tt => {
+         console.warn("[loading-character] a figure couldn't draw", tt)
+       })), {
+         resize: (tt, pt) => {
+           const Lt = (0, bt.i)(tt, pt, window.devicePixelRatio, void 0, Kt),
+             Rt = null !== it && (it[0] !== Lt[0] || it[1] !== Lt[1]);
+           it = Lt, Tt.resize(tt, pt, Kt), Rt && rt && (rt = !1, ht(!1), Qt())
+         },
+         turn: (tt, pt) => {
+           !Ot && Tt.isReady() && ((tt, pt) => {
+             qt = (0, Ut.i)(qt, tt, pt), Tt.setOrbit({
+               yaw: qt.alpha,
+               pitch: qt.beta
+             })
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L784-L787` → after: `L194-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L194-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L194-L211) · [Before (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L784-L787)

```diff
-         targets: [{
-           format: Re,
-           writeMask: ne
-         }]
+         readHitMask: () => {
+           var tt;
+           null === (tt = It) || void 0 === tt || tt();
+           const pt = tt => {
+             It = (0, At.d)((() => {
+               It = null;
+               const ht = Tt.dev.canvas(),
+                 Lt = !Ot && Tt.isReady() && ht.isConnected ? (0, kt.g)(ht) : null;
+               null !== Lt ? ot = Lt : tt > 1 && !Ot && pt(tt - 1)
+             }))
+           };
+           pt(mt.d)
+         },
+         hitMask: () => ot,
+         close: () => {
+           var tt;
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L792-L801` → after: `L216-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L216-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L216-L225) · [Before (L792-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L792-L801)

```diff
-       ee._renderables.push(Qe)
-     }
- 
-     function cQ(ee) {
-       return ee._device
-     }
- 
-     function vQ(ee) {
-       var Qe, je;
-       return null !== (Qe = null === (je = ee._frameGraph) || void 0 === je ? void 0 : je._tasks) && void 0 !== Qe ? Qe : []
+       return new Promise((ht => {
+         const Lt = Rt => {
+           (0, At.d)((() => {
+             if (!pt()) return void ht(null);
+             const At = tt.isConnected ? (0, et.h)((0, et.b)(tt)) : null;
+             null !== At || Rt <= 1 || !tt.isConnected ? ht(At) : Lt(Rt - 1)
+           }))
+         };
+         Lt(mt.d)
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L804-L805` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L236-L239) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L804-L805)

```diff
-     function SQ(ee) {
-       return ee._currentEncoder
+     function At(tt, pt, ht) {
+       let [At, bt] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [tt, pt], Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lt, Gt = Math.min(Number.isFinite(ht) && ht > 0 ? ht : 1, Rt);
+       const et = Math.max(0, At, tt) * Math.max(0, bt, pt) * Gt * Gt;
+       return et > Ut && (Gt *= Math.sqrt(Ut / et)), [Math.max(1, Math.floor(Math.max(0, tt) * Gt)), Math.max(1, Math.floor(Math.max(0, pt) * Gt))]
```

#### 25. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L807` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L241-L242) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L807)

```diff
- 
+   },
+   40175: (tt, pt, ht) => {
```

#### 26. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L809-L824` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L244) · [Before (L809-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L809-L824)

```diff
-       return ee.createBindGroupLayout({
-         label: "lite-scene-equivalent",
-         entries: [{
-           binding: 0,
-           visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }, {
-           binding: 1,
-           visibility: GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }]
-       })
+       return "fetch" === tt || "timeout" === tt || "integrity" === tt ? "download" : "browser"
```

#### 27. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L826-L829` → after: `L246-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L246-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L246-L256) · [Before (L826-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L826-L829)

```diff
-     const GQ = "greater-equal",
-       FQ = 2e5,
-       gQ = 1e5,
-       tQ = new WeakMap;
+     ht.d(pt, {
+       e: () => Rt,
+       i: () => Gt,
+       k: () => kt,
+       l: () => Ut,
+       n: () => bt,
+       p: () => et,
+       q: () => Lt,
+       t: () => At
+     });
+     const Rt = "https://discord.gg/playbloxd";
```

#### 28. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L832-L874` → after: `L259-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L259-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L259-L282) · [Before (L832-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L832-L874)

```diff
-       let je = tQ.get(ee);
-       if (!je) {
-         je = {
-           module: ee.createShaderModule({
-             label: "placeholder",
-             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
-           }),
-           pipelines: new Map
-         }, tQ.set(ee, je)
-       }
-       const le = `${Qe._colorFormat}|${Qe._depthStencilFormat}|${Qe._sampleCount}`;
-       let Me = je.pipelines.get(le);
-       if (!Me) {
-         var ae;
-         const {
-           module: Re
- ... (27 more removed lines; see GitHub link above)
+       return "download" === tt ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === tt || "noContext" === tt || "graphicsLost" === tt ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${tt}Title`,
+         help: `wasmUnsupported:${tt}Help${pt?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L901-L915` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L286-L289) · [Before (L901-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L901-L915)

```diff
-     function HQ(ee, Qe, je) {
-       const {
-         up: le,
-         mieDirectionalG: Me
-       } = ee, ae = 1 - dQ(1 - Math.exp(Qe[1] / 45e4), 0, 1), Re = ee.rayleigh - (1 - ae), ne = Math.hypot(Qe[0], Qe[1], Qe[2]), Ye = ne > 0 ? 1 / ne : 0, re = je.sunDir;
-       for (let Ae = 0; Ae < 3; Ae++) re[Ae] = Qe[Ae] * Ye;
-       const oe = re[0] * le[0] + re[1] * le[1] + re[2] * le[2],
-         Ke = 1e3 * Math.max(0, 1 - Math.exp(-(CQ - Math.acos(dQ(oe, -1, 1))) / 1.5));
-       je.sunE = Ke;
-       const ie = .2 * ee.turbidity * 1e-17 * ee.mieCoefficient;
-       for (let Ae = 0; Ae < 3; Ae++) {
-         const ee = yQ[Ae] * Re,
-           Qe = IQ[Ae] * ie,
-           le = Ke / (ee + Qe);
-         je.inScatterR[Ae] = ee * le, je.inScatterM[Ae] = Qe * le, je.extinctionBeta[Ae] = 8400 * ee + 1250 * Qe
+     function bt(tt, pt) {
+       return {
+         ...At(tt, pt),
+         help: pt ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${tt}StillHelp`
```

#### 30. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L939-L940` → after: `L293-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L293-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L293-L302) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L939-L940)

```diff
-     function dQ(ee, Qe, je) {
-       return Math.min(Math.max(ee, Qe), je)
+     function Ut(tt) {
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${tt}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L947-L951` → after: `L306-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L306-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L306-L316) · [Before (L947-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L947-L951)

```diff
-       return Qe ? `${Qe}${ee[0].toUpperCase()}${ee.slice(1)}` : ee
-     }
- 
-     function EQ(ee) {
-       return OQ.replace(new RegExp(`\\b(${XQ.join("|")})\\b`, "g"), (Qe => xQ(Qe, ee)))
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: pt ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: tt.code
+         },
+         discordLink: pt,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L954` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L319) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L954)

```diff
-     function VQ(ee, Qe, je) {
+     function et() {
```

#### 33. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L956-L961` → after: `L321-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L321-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L321-L327) · [Before (L956-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L956-L961)

```diff
-         position: Qe,
-         exposure: `${ee}.exposure`,
-         turbidity: `${ee}.turbidity`,
-         rayleigh: `${ee}.rayleigh`,
-         zenithOffset: `${ee}.zenithOffset`,
-         tint: je
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 34. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1050-L1053` → after: `L333-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L333-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/277.js#L333-L341) · [Before (L1050-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/277.js#L1050-L1053)

```diff
-         slots: je,
-         floats: Math.max(4, 4 * Math.ceil(le / 4)),
-         wgsl: `${ae.join("\n")}\nstruct ${ee} {\n${Me.join("\n")}\n}\n`,
-         stridedArrays: Re
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: ht ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: tt.reason
+         },
+         discordLink: null === tt.name,
+         confirm: pt ? "general:reconnect" : tt.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278];
+ export const ids = [278, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L4-L115) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   39826: (ee, Qe, je) => {
+   39781: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => et,
+       g: () => Gt
+     });
+     var Lt = ht(39771),
+       Rt = ht(39763);
+     const At = 16,
+       bt = 40;
+     let Ut = null;
+ 
+     function Gt(tt) {
+       const pt = kt({
+         canvas: tt,
+         x: 0,
+         width: tt.width
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L13-L20` → after: `L124-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L124-L131) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L13-L20)

```diff
-     var le = je(37185),
-       Me = je(37179),
-       ae = je(4908),
-       Re = je(5616),
-       ne = je(39420),
-       Ye = je(39435),
-       re = je(39439),
-       oe = je(39446);
+     var Lt = ht(37510),
+       Rt = ht(37499),
+       At = ht(5092),
+       bt = ht(5873),
+       Ut = ht(39763),
+       Gt = ht(39781),
+       et = ht(39785),
+       kt = ht(39787);
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L49` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L160) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L49)

```diff
-         Ke = Me.f.openCharacter(ee, "player")
+         mt = Rt.j.openCharacter(tt, "player")
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L55-L56` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L166-L167) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L55-L56)

```diff
-           alpha: le.d.player.yaw,
-           beta: le.d.player.pitch
+           alpha: Lt.e.player.yaw,
+           beta: Lt.e.player.pitch
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L62` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L173) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L62)

```diff
-       return Ke.ready.then((() => !ie && (Ke.playEmote(null), (0, re.h)(Ke, Qe, (ee => {
+       return mt.ready.then((() => !Tt && (mt.playEmote(null), (0, et.g)(mt, pt, (tt => {
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L72-L73` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L183-L184) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L72-L73)

```diff
-         }(pe, me, re.e) && (je(!0), ee && await async function(ee, Qe, je) {
-           for (let le = re.e; le > 0; le--) {
+         }(ot, qt, et.d) && (ht(!0), tt && await async function(tt, pt, ht) {
+           for (let Lt = et.d; Lt > 0; Lt--) {
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L75-L76` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L186-L187) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L75-L76)

```diff
-             const le = (0, ne.c)(ee()),
-               Me = (0, ne.g)(le);
+             const Lt = (0, Ut.b)(tt()),
+               Rt = (0, Ut.k)(Lt);
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L78-L80` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L189-L191) · [Before (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L78-L80)

```diff
-             if ("fK" === je.wanted(Me.height)) return void je.fK();
-             const ae = (0, Re.t)(),
-               Ye = (0, ne.e)(le);
+             if ("km" === ht.wanted(Rt.height)) return void ht.km();
+             const At = (0, bt.o)(),
+               Gt = (0, Ut.h)(Lt);
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L92` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L203) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L92)

```diff
-           me() && (Ae = (0, ae.k)(Ae, ee, Qe), Ke.setOrbit({
+           qt() && (Ot = (0, At.i)(Ot, tt, pt), mt.setOrbit({
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L100` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L211) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L100)

```diff
-             for (let Qe = re.e; Qe > 0; Qe--) {
+             for (let pt = et.d; pt > 0; pt--) {
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L103` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L214) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L103)

```diff
-                 je = Qe.isConnected ? (0, Ye.h)(Qe) : null;
+                 ht = pt.isConnected ? (0, Gt.g)(pt) : null;
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L116` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L227) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L116)

```diff
-       for (let je = re.e; je > 0; je--) {
+       for (let ht = et.d; ht > 0; ht--) {
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L118` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/278.js#L229) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/278.js#L118)

```diff
-         const je = (0, ne.e)((0, ne.c)(ee));
+         const ht = (0, Ut.h)((0, Ut.b)(tt));
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/279.js#L4)

```diff
-   39832: (ee, Qe, je) => {
+   39787: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/279.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/279.js#L6)

```diff
-       CreateCustomLobby: () => ze
+       rasterNametag: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L46` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/279.js#L8-L13) · [Before (L8-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/279.js#L8-L46)

```diff
-     je(39841);
-     var le = je(6265),
-       Me = je(69),
-       ae = je(2052),
-       Re = je(1315),
-       ne = je.n(Re),
-       Ye = je(5263),
-       re = je(1336),
-       oe = je(1426),
-       Ke = je(6225),
-       ie = je(1768),
-       Ae = je(39848),
-       we = je(1412),
-       fe = je(136),
-       Ne = je(1850),
-       Pe = je(20),
- ... (23 more removed lines; see GitHub link above)
+     var Lt = ht(39795),
+       Rt = ht(39801),
+       At = ht(39902);
+     async function bt(tt) {
+       var pt;
+       await At.i.load();
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L48-L51` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/279.js#L15-L23) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/279.js#L48-L51)

```diff
-         baseOptions: {
-           gameNameWithVariation: se ? "classic" : Le,
-           name: "",
-           visibility: "unlisted"
+           name: tt.name,
+           info: null,
+           colour: null !== (pt = tt.nameColour) && void 0 !== pt ? pt : "default",
+           ranks: tt.ranks,
+           effects: [],
+           health: null,
+           ub: null,
+           hideNameSeed: null,
+           player: !tt.isYou && void 0 === tt.relation
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L53-L80` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/279.js#L25-L27) · [Before (L53-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/279.js#L53-L80)

```diff
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
-           mapType: "classic_creativeFlat" === Le ? "flat" : "default",
-           schematicIdList: []
-         },
-         worldOptions: null
-       };
-       se && (Oe.worldOptions = {
-         defaultGamemode: Ue,
-         disableProtectors: !1,
-         spawnProtection: !0,
-         disableTpRequests: !1,
- ... (12 more removed lines; see GitHub link above)
+         bt = document.createElement("canvas");
+       bt.getContext("2d", {
+         willReadFrequently: !0
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L82-L91` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/279.js#L29-L33) · [Before (L82-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/279.js#L82-L91)

```diff
-       const [Xe, xe] = (0, Me.useState)(Oe), [Ee, Ve] = (0, Me.useState)(null);
- 
-       function ue(ee, Qe) {
-         xe({
-           ...Xe,
-           baseOptions: {
-             ...Xe.baseOptions,
-             [ee]: Qe
-           }
-         })
+       const [Ut, Gt] = (0, Rt.b)((0, Rt.f)(Lt.d.Nametag, ht), bt, !0);
+       return 0 === Ut || 0 === Gt ? null : {
+         src: bt.toDataURL("image/png"),
+         width: Ut,
+         height: Gt
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L488-L716` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/279.js#L36) · [Before (L488-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/279.js#L488-L716)

```diff
-   },
-   39857: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Ye
-     });
-     var le = je(1315),
-       Me = je.n(le),
-       ae = je(69),
-       Re = je(6210),
-       ne = je(1515);
- 
-     function Ye(ee) {
-       let {
-         locked: Qe,
-         children: je
-       } = ee;
- ... (213 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   39848: (ee, Qe, je) => {
+   39932: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L7)

```diff
-       e: () => ie
+       d: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9-L15` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L9-L32) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L9-L15)

```diff
-     var le = je(69),
-       Me = je(1638),
-       ae = je(1412),
-       Re = je(1782),
-       ne = je(5648),
-       Ye = je(6961),
-       re = je(1515);
+     var Lt = ht(5683);
+     let Rt = null,
+       At = null;
+ 
+     function bt() {
+       return At ??= ht.e(276).then((() => ht(39743))).then((tt => {
+         let {
+           ITEM_SPRITES: pt,
+           ITEM_SPRITES_WITHOUT_FILE: ht,
+           ITEM_FILES_WITHOUT_SPRITE: At
+         } = tt;
+         Rt = function(tt, pt, ht) {
+           const Rt = new Set,
+             At = (0, Lt.p)(pt);
+           let bt = 0;
+           for (const [Lt, Ut] of tt.entries()) Lt === At[bt] ? bt++ : Rt.add(Ut);
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L18-L51` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L35-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L35-L43) · [Before (L18-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L18-L51)

```diff
-       let {
-         loading: Qe,
-         schematics: je,
-         onSchematicPicked: le,
-         selectedSchematicIdList: Me = [],
-         disableAutoExport: Ye
-       } = ee;
-       const {
-         t: oe
-       } = (0, ae.F)();
-       return (0, re.jsxs)("div", {
-         className: "SchematicList",
-         children: [Qe && (0, re.jsx)(Re.d, {}), !Qe && 0 === je.length && (0, re.jsx)("div", {
-           className: "NoSchematicsText",
-           children: oe("worldBuilder:noSavedSchematic")
-         }), !Qe && je.map((ee => (0, re.jsx)(ne.d, {
- ... (18 more removed lines; see GitHub link above)
+       var pt, ht;
+       return null !== (pt = null === (ht = Rt) || void 0 === ht ? void 0 : ht.has(tt)) && void 0 !== pt && pt
+     }
+   },
+   39804: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, pt).getContext("2d", ht);
+       const Lt = document.createElement("canvas");
+       return Lt.width = tt, Lt.height = pt, Lt.getContext("2d", ht)
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L55-L92` → after: `L101-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L101-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L101-L115) · [Before (L55-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L55-L92)

```diff
-       let {
-         ownedSchematics: Qe,
-         currentWorldSchematicId: je,
-         onClose: Me
-       } = ee;
-       const {
-         t: Re
-       } = (0, ae.F)(), [ne, Ke] = (0, le.useState)(null);
-       return (0, re.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === ne && (0, re.jsxs)(re.Fragment, {
-           children: [(0, re.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: Re("worldBuilder:schematicList")
-           }), (0, re.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
- ... (22 more removed lines; see GitHub link above)
+       return `team-${tt.iconName}`
+     }
+     const Dt = new Map;
+     for (const [st, dt] of Object.entries(Qt)) {
+       const tt = Bt(dt),
+         pt = It.I[st];
+       pt && Dt.set(pt.toLowerCase(), {
+         icon: tt,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L97-L111` → after: `L122-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L122-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L122-L136) · [Before (L97-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L97-L111)

```diff
-       let {
-         ownedSchematics: Qe,
-         currentWorldSchematicId: je,
-         onClose: le
-       } = ee;
-       Me.NotificationProvider.showCustomPopup({
-         body: ee => (0, re.jsx)(Ke, {
-           ownedSchematics: Qe,
-           currentWorldSchematicId: je,
-           onClose: ee
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: le,
-         unlockPointerKey: "schematicListPopup"
-       })
+       if (tt !== Mt) {
+         Mt = tt;
+         for (const tt of Ct) tt()
+       }
+     }
+ 
+     function lt(tt) {
+       var pt;
+       return "string" === typeof tt && Mt && null !== (pt = Dt.get(tt.toLowerCase())) && void 0 !== pt ? pt : null
+     }
+ 
+     function Xt(tt) {
+       return Ct.add(tt), () => {
+         Ct.delete(tt)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L114-L116` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L139-L142) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L114-L116)

```diff
-   57319: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       runClientGameMessage: () => ze
+   39821: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       d: () => bt
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L118-L131` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L144) · [Before (L118-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L118-L131)

```diff
-     var le = je(3054),
-       Me = je(3077),
-       ae = je(1624),
-       Re = je(39848),
-       ne = je(7017),
-       Ye = je(1315),
-       re = je.n(Ye),
-       oe = je(69),
-       Ke = je(1638),
-       ie = je(1768),
-       Ae = je(450),
-       we = je(1412),
-       fe = je(1676),
-       Ne = je(1515);
+     var Lt = ht(10481);
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L134-L194` → after: `L147-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L147-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L147-L204) · [Before (L134-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L134-L194)

```diff
-       let {
-         onFilePicked: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, we.F)(), [le, Me] = (0, oe.useState)(null), {
-         getRootProps: ae,
-         getInputProps: Re,
-         isDragActive: Ye
-       } = (0, ne.b)({
-         onDrop: ee => {
-           ee.length > 0 && Me(ee[0])
-         },
-         useFsAccessApi: !1
-       }), Ke = le && le.size > 1024 * Ae.qd;
-       return (0, Ne.jsxs)("div", {
- ... (45 more removed lines; see GitHub link above)
+       const [pt, ht, , , Lt] = tt.icon;
+       return {
+         width: pt,
+         height: ht,
+         path: "string" === typeof Lt ? Lt : Lt.join(" ")
+       }
+     }
+     const At = new Map([
+       ["trophy", Rt(Lt.e)]
+     ]);
+ 
+     function bt(tt) {
+       var pt;
+       return null !== (pt = At.get(tt)) && void 0 !== pt ? pt : null
+     }
+   },
+ ... (42 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L198-L234` → after: `L243-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L243-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L243-L360) · [Before (L198-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L198-L234)

```diff
-       let {
-         ownedSchematics: Qe,
-         onClose: je,
-         onChosenPreset: le,
-         onChosenFile: Me
-       } = ee;
-       const {
-         t: ae
-       } = (0, we.F)();
-       return (0, Ne.jsxs)(Ne.Fragment, {
-         children: [(0, Ne.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: ae("worldBuilder:loadSchematic")
-         }), (0, Ne.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: ae("worldBuilder:chooseOneOfYourSchematics")
- ... (21 more removed lines; see GitHub link above)
+       return "object" !== typeof tt || null === tt || Array.isArray(tt) ? void 0 : tt
+     }
+     const Kt = new Set(Lt.c);
+ 
+     function it(tt, pt) {
+       return "string" === typeof tt ? (0, Gt.o)(tt, pt) : pt
+     }
+ 
+     function qt(tt) {
+       return it(tt.width, kt)
+     }
+ 
+     function ot(tt, pt) {
+       var ht;
+       const Lt = null !== (ht = tt.applyTo) && void 0 !== ht ? ht : "both";
+       return "both" === Lt || Lt === pt
+ ... (102 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L237-L238` → after: `L363-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L363-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L363-L408) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L237-L238)

```diff
-         })]
-       })
+           if (nt) {
+             const pt = [];
+             ot(nt, "nametag") && pt.push({
+               x: Lp,
+               y: Rp,
+               width: hp,
+               height: yt.height + (ut ? Nt.height : 0)
+             }), Lt && ot(nt, "healthbar") && pt.push(Lt), pt.length > 0 && function(tt, pt, ht) {
+               const Lt = qt(pt),
+                 Rt = Lt / 2,
+                 At = tt => tt.width > 0 && tt.height > 0,
+                 bt = ht.map((tt => ({
+                   x: tt.x + Rt,
+                   y: tt.y + Rt,
+                   width: tt.width - Lt,
+                   height: tt.height - Lt
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L240-L243` → after: `L410-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L410-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L410-L435) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L240-L243)

```diff
-     var pe = je(6961),
-       ce = je(2052),
-       ve = je(5906),
-       Se = je(430);
+   },
+   39814: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       f: () => It,
+       h: () => ft,
+       k: () => Bt,
+       l: () => Yt,
+       n: () => Qt,
+       o: () => mt,
+       q: () => Ot
+     });
+     var Lt = ht(702),
+       Rt = ht(424),
+       At = ht(2525),
+       bt = ht(39821);
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L246-L305` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L438) · [Before (L246-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L246-L305)

```diff
-       var Qe;
-       let {
-         ownedSchematics: je,
-         onClose: le,
-         onChosenEdit: Me,
-         onChosenNew: ae,
-         onChosenDownload: ne
-       } = ee;
-       const {
-         t: Ye
-       } = (0, we.F)(), [re, Ke] = (0, oe.useState)("choose"), [Ae, fe] = (0, oe.useState)(null), [Pe, me] = (0, oe.useState)(null);
-       return (0, Ne.jsxs)(Ne.Fragment, {
-         children: [(0, Ne.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: Ye("worldBuilder:saveSchematic")
-         }), "choose" === re && (0, Ne.jsxs)(Ne.Fragment, {
- ... (44 more removed lines; see GitHub link above)
+       return `bolder ${tt}px 'Jetbrains Mono'`
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L309-L389` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L442) · [Before (L309-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L309-L389)

```diff
-       let {
-         type: Qe,
-         prepopName: je,
-         ownedSchematics: le,
-         onSubmit: Me,
-         onBack: ae
-       } = ee;
-       const {
-         t: Re
-       } = (0, we.F)(), [ne, Ye] = (0, oe.useState)(""), [Ke, Ae] = (0, oe.useState)(""), [fe, Pe] = (0, oe.useState)(null), [me, pe] = (0, oe.useState)(!0), he = ee => {
-         var Me;
-         ee = null !== (Me = ee) && void 0 !== Me ? Me : ne;
-         const ae = (0, Se.Cb)(ee, "new" === Qe || "existing" === Qe && ee !== je);
-         return ae ? (Pe(Re(ae.translationKey, ae.params)), !1) : "new" === Qe && le.find((Qe => Qe.name === ee)) ? (Pe(Re("worldBuilder:schematicAlreadyExists")), !1) : (Pe(null), !0)
-       };
-       return (0, Ne.jsxs)("div", {
- ... (65 more removed lines; see GitHub link above)
+       return "object" === typeof tt && null !== tt
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L397-L472` → after: `L446-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L446-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L446-L511) · [Before (L397-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L397-L472)

```diff
-       if ("devDownloadJson" !== ee) ! function(ee, Qe) {
-         const je = Fe.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, ae.d)().websocketUrl);
-         let ne = !1;
-         const Ye = async (ee, Qe) => {
-           if (ne) return;
-           ne = !0;
-           const {
-             gameNameWithVariation: le,
-             lobbyName: Re
-           } = (0, ae.d)(), Ye = {
-             gameNameWithVariation: le,
-             lobbyName: Re
-           };
-           return await (0, Be.postJsonWithMetricsCookiesAndJsonResponse)(`${je}/schematic/${ee}`, Me.C[ee].toBuffer({
-             ...Ye,
-             ...Qe
- ... (60 more removed lines; see GitHub link above)
+       const ht = "number" === typeof tt ? tt : "string" === typeof tt ? Number(tt.replace("px", "")) : NaN;
+       return Number.isFinite(ht) && ht > 0 ? ht : pt
+     }
+ 
+     function Tt(tt) {
+       return kt(tt) ? tt : void 0
+     }
+ 
+     function Ot(tt) {
+       const pt = "number" === typeof tt ? Lt.z[tt] : tt;
+       return "string" === typeof pt && Object.hasOwn(Lt.j, pt) ? Lt.j[pt] : void 0
+     }
+ 
+     function rt(tt, pt) {
+       return "string" === typeof tt ? tt : kt(tt) ? "string" === typeof tt.translationKey ? pt.translate(tt.translationKey, tt.params).map((tt => "string" === typeof tt ? tt : tt.icon)).join("") : "string" === typeof tt.entityName ? pt.shownPlayerName(tt.entityName) : "" : void 0 … [truncated]
+     }
+ ... (50 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L474-L480` → after: `L513-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L513-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L513-L599) · [Before (L474-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L474-L480)

```diff
-         });
-         else if ("Plugin|WorldBuilder|LoadSchematic" === ee) ! function(ee) {
-           let {
-             ownedSchematics: Qe,
-             onChosenFile: je,
-             onChosenPreset: le,
-             onClose: Me
+         }
+         At.push({
+           kind: "text",
+           text: rt(tt, ht),
+           size: ft,
+           colour: Kt
+         })
+       }
+       return At
+     }
+ 
+     function Kt(tt) {
+       return void 0 !== tt && "rank" !== tt.kind
+     }
+ 
+     function it(tt, pt) {
+ ... (71 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L482-L496` → after: `L601-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L601-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L601-L844) · [Before (L482-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L482-L496)

```diff
-           Ke.NotificationProvider.showCustomPopup({
-             body: ee => (0, Ne.jsx)(me, {
-               ownedSchematics: Qe,
-               onChosenFile: je,
-               onChosenPreset: le,
-               onClose: ee
-             }),
-             middleScreenPopupClassName: "SchematicPopup",
-             onClose: Me,
-             unlockPointerKey: "schematicLoaderPopup"
-           })
-         }({
-           ownedSchematics: Qe,
-           onChosenFile: async ee => {
-             const Qe = le.AK.from(await ee.arrayBuffer()),
+           if (Tt.icon === Lt.m) return void(0, At.h)(Ut, pt, ht, Rt, bt, ((tt, pt, ht, Lt, Rt, At) => {
+             Dt(Ut, tt, pt, ht, Lt, Rt, At)
+           }));
+           Ut.fillStyle = Tt.mainRGB, Ut.fillRect(pt, ht, Rt, bt);
+           const Ot = et.rankIcon(Tt.icon);
+           if (!Ot) return;
+           const rt = Gt / Ot.height,
+             ft = pt + (Rt - Ot.width * rt) / 2,
+             Kt = ht + (bt - Gt) / 2;
+           Dt(Ut, new Path2D(Ot.path), ft, Kt, rt, (null === (kt = Tt.nameTag) || void 0 === kt ? void 0 : kt.iconRGB) || "white", (null === (mt = Tt.nameTag) || void 0 === mt ? void 0 : mt.iconShadowRGB) || "black")
+         }(tt, pt, ht, bt, Rt, kt, mt), bt
+       }
+       if (0 === tt.text.length) return 0;
+       const Kt = et(tt.size);
+       kt.font = Kt;
+       const it = null !== Ot && void 0 !== Ot ? Ot : kt.measureText(tt.text).width;
+ ... (228 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L498-L542` → after: `L846-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L846-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/280.js#L846-L934) · [Before (L498-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/280.js#L498-L542)

```diff
-                 gameNameWithVariation: Re,
-                 lobbyName: ne
-               } = (0, ae.d)();
-             await (0, Be.postBinaryWithMetricsCookiesAndCustomResponse)(`${je}/schematic/upload-schematic`, Me.C["upload-schematic"].toBuffer({
-               gameNameWithVariation: Re,
-               lobbyName: ne,
-               schematic: Qe
-             }), {
-               retries: 1
-             }, Be.HttpPayloadType.json)
-           },
-           onChosenPreset: ee => {
-             Ye("load-from-profile", {
-               schematicId: ee
-             })
-           },
- ... (29 more removed lines; see GitHub link above)
+                 canvas: bt
+               } = At;
+             return At.drawImage(tt, 0, 0), At.globalCompositeOperation = "multiply", At.fillStyle = `rgb(${ht}, ${Lt}, ${Rt})`, At.fillRect(0, 0, bt.width, bt.height), At.globalCompositeOperation = "destination-in", At.drawImage(tt, 0, 0), bt
+           }(Lt, ht)
+         } finally {
+           Lt.close()
+         }
+       })).then((tt => {
+         Lp.get(Rt) === bt && Rp.delete(Rt), tt !== bt.image && (bt.image = tt, St(!1))
+       }), (pt => {
+         console.warn(`[bloxd-wasm-client] text icon ${tt} did not load`, pt), Lp.get(Rt) === bt && (Lp.delete(Rt), Rp.delete(Rt), null !== bt.image && St(!1))
+       })), bt.image
+     }(0, Ot.c)((() => {
+       Rp.clear();
+       for (const [tt, {
+           image: pt
+ ... (73 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [66, 281];
+ export const ids = [281];
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L8313` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L4-L8) · [Before (L4-L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L4-L8313)

```diff
-   42615: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Me,
-       f: () => ae
-     });
-     const le = new WeakMap;
- 
-     function Me(ee, Qe) {
-       return le.set(ee, Qe), ee
-     }
- 
-     function ae(ee) {
-       var Qe;
-       return null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : null
-     }
-   },
- ... (8294 more removed lines; see GitHub link above)
+   39804: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, pt).getContext("2d", ht);
+       const Lt = document.createElement("canvas");
+       return Lt.width = tt, Lt.height = pt, Lt.getContext("2d", ht)
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8317-L8334` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L11-L12) · [Before (L8317-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8317-L8334)

```diff
-     function FR(ee) {
-       let {
-         conversation: Qe,
-         completedLabel: je
-       } = ee;
-       return (0, iM.jsxs)("article", {
-         className: "SkyblockDialogueConversation",
-         children: [(0, iM.jsxs)("header", {
-           children: [(0, iM.jsx)("h3", {
-             children: Qe.questName
-           }), Qe.completed && (0, iM.jsx)("span", {
-             className: "SkyblockDialogueCompleted",
-             children: je
-           })]
-         }), Qe.lines.map((ee => (0, iM.jsx)(GR.b, {
-           display: ee.display
- ... (2 more removed lines; see GitHub link above)
+     function Rt(tt, pt) {
+       return tt.getContext("2d", pt)
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8336-L8408` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L14-L21) · [Before (L8336-L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8336-L8408)

```diff
- 
-     function gR(ee) {
-       let {
-         controller: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, oM.F)(), le = (0, KM.f)(dl, Qe.getSnapshot()), Me = hM();
-       if (!le.enabled) return null;
-       const ae = !le.loading && 0 === le.conversations.length;
-       return (0, iM.jsx)(cM.d, {
-         show: le.open,
-         close: Qe.dismiss,
-         togglePointerLock: !1,
-         className: "SkyblockSkillsOverlay",
-         children: (0, iM.jsxs)("section", {
- ... (57 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       b: () => Rt,
+       d: () => Lt
+     })
+   },
+   39913: (tt, pt, ht) => {
+     function Lt() {
+       return ht(39921)
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8411-L8501` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L24-L25) · [Before (L8411-L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8411-L8501)

```diff
-     function tR(ee) {
-       let {
-         controller: Qe
-       } = ee;
-       const je = (0, KM.f)(El, Qe.getSnapshot()),
-         {
-           t: le
-         } = (0, oM.F)(),
-         Me = hM();
-       return je.enabled ? (0, iM.jsx)(cM.d, {
-         show: je.open,
-         close: Qe.dismiss,
-         togglePointerLock: !1,
-         className: "SkyblockSkillsOverlay",
-         children: (0, iM.jsxs)("section", {
-           className: "SkyblockSkillsPanel SkyblockAutographsPanel",
- ... (75 more removed lines; see GitHub link above)
+     function Rt() {
+       return ht(39923)
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8538` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L29) · [Before (L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8538)

```diff
-       return "next" === ee.phase ? "\u2192" : zR[ee.kind]
+       return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
```

#### 7. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8540-L8606` → after: `L31-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L31-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L31-L37) · [Before (L8540-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8540-L8606)

```diff
-     const TR = (0, Ge.memo)((function(ee) {
-       let {
-         controller: Qe,
-         display: je
-       } = ee;
-       const le = (0, KM.f)(xQ, Qe.getNotificationSnapshot()),
-         [Me, ae] = (0, Ge.useState)(!1);
-       return (0, KM.e)("qteStateUpdated", (ee => {
-         ae(ee.isActive)
-       })), (0, iM.jsxs)("div", {
-         className: "SkyblockQuestNotificationAnchor" + (Me ? " UnderQte" : ""),
-         role: "status",
-         "aria-live": "polite",
-         "aria-atomic": "true",
-         children: [le && (0, iM.jsxs)("div", {
-           className: `SkyblockQuestNotification ${le.kind} ${le.phase}`,
- ... (51 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       e: () => At,
+       g: () => Lt,
+       i: () => Rt
+     })
+   },
+   40175: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8608-L8609` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L39) · [Before (L8608-L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8608-L8609)

```diff
-       const Qe = parseInt(ee.replace("#", ""), 16);
-       return `${Qe>>16&255}, ${Qe>>8&255}, ${255&Qe}`
+       return "fetch" === tt || "timeout" === tt || "integrity" === tt ? "download" : "browser"
```

#### 9. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8611-L8661` → after: `L41-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L41-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L41-L69) · [Before (L8611-L8661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8611-L8661)

```diff
-     const qR = (0, Ge.memo)((function(ee) {
-       let {
-         controller: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, oM.F)(), le = (0, KM.f)(cj, Qe.getSnapshot());
-       if (!le) return null;
-       const Me = "arrival" === le.phase;
-       return (0, iM.jsxs)("div", {
-         className: lM()("SkyblockPortalTransit", {
-           Departure: !Me,
-           Arrival: Me
-         }),
-         style: {
-           "--portal-rgb": UR(le.colour),
- ... (35 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       e: () => Rt,
+       i: () => Gt,
+       k: () => kt,
+       l: () => Ut,
+       n: () => bt,
+       p: () => et,
+       q: () => Lt,
+       t: () => At
+     });
+     const Rt = "https://discord.gg/playbloxd";
+ 
+     function At(tt, pt) {
+       return "download" === tt ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8663-L8680` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L71-L77) · [Before (L8663-L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8663-L8680)

```diff
-         x: window.innerWidth - 48,
-         y: 48
-       }
-     }
- 
-     function WR(ee) {
-       return {
-         x: ee.left + ee.width / 2,
-         y: ee.top + ee.height / 2
-       }
-     }
- 
-     function CR() {
-       var ee;
-       const Qe = null === (ee = document.querySelector(".HotBar")) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
-       return Qe && Qe.width > 0 ? WR(Qe) : {
- ... (2 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: pt ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
+         help: pt ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === tt ? "noWebAssemblyHelp" : "help"),
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 11. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8717-L8747` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L83-L84) · [Before (L8717-L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8717-L8747)

```diff
-         x: Math.cos(je) * le,
-         y: Math.sin(je) * le * .7
-       }
-     }
- 
-     function HR(ee) {
-       let {
-         origin: Qe,
-         target: je,
-         count: le
-       } = ee;
-       const Me = [];
-       for (let ae = 0; ae < le; ae++) {
-         const ee = IR(ae, le);
-         Me.push((0, iM.jsx)("span", {
-           className: "SkyblockDailyRewardCoin",
- ... (15 more removed lines; see GitHub link above)
+         ...At(tt, pt),
+         help: pt ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${tt}StillHelp`
```

#### 12. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8931-L8932` → after: `L90-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L90-L96) · [Before (L8931-L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L8931-L8932)

```diff
-         "--letter-delay": `${XR(ee)}ms`,
-         "--letter-land": `${XR(ee)+300}ms`
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${tt}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 13. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L10427-L10518` → after: `L102-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L102-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L102-L110) · [Before (L10427-L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L10427-L10518)

```diff
-         rotation: Ye,
-         transform: `rotate(${Ye}rad) translate(-${Re}%, -${ne}%)`
-       }
-     }
-   },
-   42451: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => de
-     });
-     var le = je(909),
-       Me = je(117),
-       ae = je(3600),
-       Re = je(41641),
-       ne = je(42458),
-       Ye = je(862),
-       re = je(39981),
- ... (76 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: pt ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: tt.code
+         },
+         discordLink: pt,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 14. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L10623-L10718` → after: `L116-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L116-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L116-L122) · [Before (L10623-L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L10623-L10718)

```diff
-         xs: new Int32Array(he),
-         ys: new Int32Array(he),
-         zs: new Int32Array(he),
-         blockIds: new Uint16Array(he),
-         surfaceYs: new Float32Array(he)
-       }
-     }
-     class se {
-       constructor(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = ee, this.sounds = Qe, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Re.s)(), this.embers = new ne.g(Fe, Je, ze), this.pops = new ne.g(ge, We, Le), this.popSmoke = new ne.g(te, Ce, Te), this.smoke = new ne.g(Be, ye, Ue), this.live = He(), t … [truncated]
-         for (const je of (0, Re.l)("lava")) this.lava[je] = 1
-       }
-       get sourceCount() {
-         return this.count
-       }
- ... (80 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 15. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L10722-L10728` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L126) · [Before (L10722-L10728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L10722-L10728)

```diff
-     function be(ee, Qe, je, le, Me) {
-       return Math.min(ee + Math.min(Qe / je, le) * Me, 2)
-     }
- 
-     function de(ee, Qe) {
-       let je;
-       const ae = new se(ee, new we(ee, Qe));
+     function kt(tt, pt, ht) {
```

#### 16. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L10730-L10735` → after: `L128-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L128-L132) · [Before (L10730-L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L10730-L10735)

```diff
-         onCreate(ee) {
-           je = ee,
-             function() {
-               return "undefined" !== typeof window && (ee = (0, Me.isMobile)(), Qe = (0, le.b)(), ee && null !== Qe && ke.has(Qe));
-               var ee, Qe
-             }() && ae.drawNoParticles()
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: ht ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: tt.reason
```

#### 17. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L10737-L10781` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L134-L136) · [Before (L10737-L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L10737-L10781)

```diff
-         onAfterRender(ee) {
-           ae.onAfterRender(je, ee)
-         },
-         onClose() {
-           ae.dispose()
-         }
-       }
-     }
-     const ke = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
-   },
-   39863: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Me,
-       f: () => le
-     });
-     const le = "skyblockSkills",
- ... (29 more removed lines; see GitHub link above)
+         discordLink: null === tt.name,
+         confirm: pt ? "general:reconnect" : tt.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 18. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L10825-L10826` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L140-L141) · [Before (L10825-L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L10825-L10826)

```diff
-   42581: (ee, Qe, je) => {
-     ee.exports = je.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
+   39921: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 19. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L10828-L10829` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/281.js#L143-L144) · [Before (L10828-L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/281.js#L10828-L10829)

```diff
-   42590: (ee, Qe, je) => {
-     ee.exports = je.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
+   39923: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L26` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/282.js#L4-L112) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/282.js#L4-L26)

```diff
-   39865: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       default: () => Ge
-     });
-     var le = je(1315),
-       Me = je.n(le),
-       ae = je(1863),
-       Re = je(1310),
-       ne = je(145),
-       Ye = je(1412),
-       re = je(1768),
-       oe = je(1850),
-       Ke = je(5707),
-       ie = je(1676),
-       Ae = je(5648),
-       we = je(4184),
- ... (7 more removed lines; see GitHub link above)
+   44228: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt,
+       f: () => Rt
+     });
+     const Lt = "The world isn't loaded, so no blocks can be seen.",
+       Rt = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43441: (tt, pt, ht) => {
+     function Lt(tt) {
+       return !(!tt.lobbyLeaderboardInfo && !tt.lobbyManage)
+     }
+     ht.d(pt, {
+       c: () => Lt
+     })
+   },
+ ... (93 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L28-L95` → after: `L114-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L114-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/282.js#L114-L143) · [Before (L28-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/282.js#L28-L95)

```diff
-         type: "preview",
-         preview: ee.preview
-       }
-     }
- 
-     function me(ee) {
-       let {
-         game: Qe,
-         disabled: je,
-         showPlaceholder: le
-       } = ee;
-       return null !== Qe ? (0, fe.jsx)(Ae.d, {
-         source: Pe(Qe),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: je,
- ... (52 more removed lines; see GitHub link above)
+         ownerDbId: ht,
+         cachedPasskey: Lt
+       }
+     }(0, et.m)(bt.e, (tt => {
+       const pt = (0, Gt.h)(bt.e, tt);
+       if (!(0, Gt.e)(pt) || pt.RR) return;
+       if (rt++, !pt.JL || null === pt.hR) return void(Ot = null);
+       const ht = mt(pt.hR);
+       Ot = {
+         key: ht,
+         type: pt.pR
+       }, null !== pt.LR && Tt.set(ht, {
+         ie: [...pt.LR],
+         lastOpened: Date.now()
+       })
+     })), (0, et.f)((() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L97-L160` → after: `L145-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L145-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/282.js#L145-L215) · [Before (L97-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/282.js#L97-L160)

```diff
-         })]
-       })
-     }
-     const ce = {
-       parkourPlace: ee => (0, fe.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, fe.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, fe.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, fe.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [ee(0), ee(2)]
-             }), ee(1)]
-           }), ee(4)]
-         }), (0, fe.jsxs)("div", {
- ... (48 more removed lines; see GitHub link above)
+         },
+         ironChestOpenRequested: {
+           watch: tt => (0, Lt.o)("OpenIronChest", (pt => {
+             let {
+               pos: ht
+             } = pt;
+             tt(function(tt) {
+               return {
+                 pos: tt,
+                 ...it(tt)
+               }
+             }(ht))
+           }))
+         }
+       },
+       ot = {
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L165-L176` → after: `L615-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L615-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/282.js#L615-L720) · [Before (L165-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/282.js#L165-L176)

```diff
-         t: Qe
-       } = (0, Ye.F)(), je = (0, ae.z)(), le = (0, he.l)(), ie = (0, Ke.d)({
-         refresh: !0
-       }), Ae = je.customGamePlace;
-       if (!(0, Re.m)(Ae)) return (0, fe.jsx)(oe.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const we = ne.d[Ae],
-         Ne = Re.e[Ae],
-         Pe = null !== (ee = null === ie || void 0 === ie ? void 0 : ie[Ae]) && void 0 !== ee ? ee : null,
-         me = Se[Ae],
-         ce = Ne.map(((ee, je) => {
+         rootName: At
+       } = ht.getMetaInfo(tt);
+       At !== tt && (Lt.rootName = At);
+       const bt = ht.getItemStat(tt, "armourReduction");
+       return void 0 !== bt && null !== bt && (Lt.armourReduction = bt), Lt
+     }(0, kt.v)((tt => {
+       Kt = tt
+     }));
+     const It = (0, bt.e)("DisplayName", "Description");
+ 
+     function Qt() {
+       return Boolean(At.d.get("useInventory") && At.d.get("useFullInventory"))
+     }
+     let Yt = null;
+     const Bt = {
+         inventory: function() {
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L178-L215` → after: `L722-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L722-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/282.js#L722-L888) · [Before (L178-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/282.js#L178-L215)

```diff
-           return {
-             id: ee.id,
-             category: ee.category,
-             title: Qe(ee.displayTranslationKey),
-             tintColour: ee.tintColour,
-             layout: me[je],
-             gameCount: ee.maxGames,
-             games: null !== (le = null === Pe || void 0 === Pe ? void 0 : Pe[ee.id]) && void 0 !== le ? le : null
-           }
-         }));
-       return (0, fe.jsxs)("div", {
-         className: Me()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === Ae
-         }),
-         children: [(0, fe.jsx)("div", {
-           className: "BackgroundImage",
- ... (22 more removed lines; see GitHub link above)
+           let {
+             pos: ht,
+             ie: Lt
+           } = tt;
+           null === (pt = (0, kt.k)()) || void 0 === pt || pt.send(Ot.c.ChangeIronChestPasskey, (0, Ot.i)({
+             hR: ht,
+             ie: Lt
+           }))
+         },
+         openIronChest(tt) {
+           var pt;
+           let {
+             pos: ht,
+             ie: Lt
+           } = tt;
+           null === (pt = (0, kt.k)()) || void 0 === pt || pt.send(Ot.c.OpenIronChest, (0, Ot.C)({
+ ... (151 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   39885: (ee, Qe, je) => {
+   57772: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L6)

```diff
-       d: () => Pe
+       d: () => Kt,
+       g: () => Ut,
+       i: () => bt,
+       m: () => et
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L19` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L11-L13) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L8-L19)

```diff
-     var le = je(69),
-       Me = je(1315),
-       ae = je.n(Me),
-       Re = je(39888),
-       ne = je(4056),
-       Ye = je(4058);
-     const re = new Map([
-       [Ye.cb, () => je.e(351).then((() => je(54910))).then((ee => ee.default))]
-     ]);
-     var oe = je(1676),
-       Ke = je(1515);
-     const ie = new Map;
+     var Lt = ht(41327),
+       Rt = ht(43006),
+       At = ht(43e3);
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L21-L40` → after: `L15-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L15-L33) · [Before (L21-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L21-L40)

```diff
-     function Ae(ee) {
-       var Qe;
-       const [je, Me] = (0, le.useState)(null);
-       return (0, le.useEffect)((() => {
-         if (null === ee || ie.has(ee) || ! function(ee) {
-             return re.has(ee)
-           }(ee)) return;
-         let Qe = !0;
-         return async function(ee) {
-           const Qe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : re).get(ee);
-           return Qe ? Qe().catch((Qe => (console.error(`Failed to load achievement art for ${ee}`, Qe), null))) : null
-         }(ee).then((je => {
-           null !== je && (ie.set(ee, je), Qe && Me({
-             scope: ee,
-             art: je
-           }))
- ... (4 more removed lines; see GitHub link above)
+     function bt(tt, pt, ht, Lt) {
+       const Rt = At.w;
+       pt.fill(0), tt.gravity.toArray(pt, Rt.gravity), tt.colorDead.toArray(pt, Rt.colorDead), ht[Rt.ramp] = tt.useRampGradients ? 1 : 0;
+       const bt = tt.getColorGradients(),
+         Ut = Tt(tt, bt, "colour", Lt);
+       ht[Rt.colorCount] = Ut;
+       for (let At = 0; At < Ut; At++) {
+         var Gt;
+         const tt = bt[Ot(bt, At)];
+         pt[Rt.colorPositions + At] = tt.gradient, tt.color1.toArray(pt, Rt.color1 + 4 * At), (null !== (Gt = tt.color2) && void 0 !== Gt ? Gt : tt.color1).toArray(pt, Rt.color2 + 4 * At)
+       }
+       const et = tt.getVelocityGradients(),
+         kt = Tt(tt, et, "sK", Lt);
+       ht[Rt.velocityCount] = kt;
+       for (let At = 0; At < kt; At++) qt(pt, Rt.sK + 4 * At, et[Ot(et, At)]);
+       const mt = tt.useRampGradients ? tt.getColorRemapGradients() : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L45-L101` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L36-L40) · [Before (L45-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L45-L101)

```diff
-     function Ne(ee) {
-       let {
-         src: Qe,
-         silhouette: je
-       } = ee;
-       const [Me] = (0, le.useState)((() => fe++)), [ae, Re] = (0, le.useState)(!1);
-       if (ae) return null;
-       const ne = `AchievementArtOutline${Me}${je?"Silhouette":""}`;
-       return (0, Ke.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Ke.jsxs)("filter", {
-           id: ne,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Ke.jsx)("feComponentTransfer", {
-             in: je ? "SourceAlpha" : "SourceGraphic",
- ... (41 more removed lines; see GitHub link above)
+     function Ut() {
+       return {
+         key: [],
+         texels: new Uint8Array(4 * At.m)
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L103-L163` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L42) · [Before (L103-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L103-L163)

```diff
-     const Pe = (0, le.memo)((function(ee) {
-       let {
-         scope: Qe,
-         id: je,
-         locked: le,
-         hidden: Me = !1,
-         lockBadge: Ye = !0,
-         className: re
-       } = ee;
-       const ie = Ae(Me ? null : Qe),
-         we = ie && Object.hasOwn(ie, je) ? ie[je] : null,
-         fe = Me ? null : function(ee, Qe) {
-           var je, le;
-           return null !== (je = null === (le = Re.d.getDefinition((0, ne.g)(ee, Qe))) || void 0 === le ? void 0 : le.category) && void 0 !== je ? je : null
-         }(Qe, je);
-       return (0, Ke.jsxs)("span", {
- ... (45 more removed lines; see GitHub link above)
+     const Gt = [];
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L166` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L45-L49) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L166)

```diff
-       return ee(`achievements:set_${Qe}`)
+       return kt(tt, Gt), !it(Gt, pt.key) && (pt.key.length = 0, pt.key.push(...Gt), pt.key.length > 0 && function(tt, pt) {
+         for (let ht = 0; ht < At.m; ht++) Rt.i.GetCurrentGradient(ht / At.m, tt, ((tt, pt, ht) => {
+           Lt.Color3.LerpToRef(tt.color, pt.color, ht, mt)
+         })), pt[4 * ht] = 255 * mt.r, pt[4 * ht + 1] = 255 * mt.g, pt[4 * ht + 2] = 255 * mt.b, pt[4 * ht + 3] = 255
+       }(tt.getRampGradients(), pt.texels), !0)
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L178-L187` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L52-L58) · [Before (L178-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L178-L187)

```diff
-     function Ye(ee, Qe, je) {
-       let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const ae = ee(ne[Qe], {
-         game: Re(ee, je),
-         minutes: Me.o
-       });
-       return null === le ? ae : ee("achievements:countsInWithMaxPerMinute", {
-         where: ae,
-         max: le
-       })
+     function kt(tt, pt) {
+       pt.length = 0;
+       const ht = tt.useRampGradients ? tt.getRampGradients() : null;
+       if (null !== ht && void 0 !== ht && ht.length) {
+         pt.push(ht.length);
+         for (const tt of ht) pt.push(tt.gradient, tt.color.r, tt.color.g, tt.color.b)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L191-L204` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L63) · [Before (L191-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L191-L204)

```diff
-       const ne = le.filter((ee => {
-         var Qe;
-         return (null === (Qe = (0, ae.j)(ee)) || void 0 === Qe ? void 0 : Qe.scope) === je
-       })).length;
-       if (je === Me.cb) return 1 === ne ? ee("achievements:toastBackfillAccountOne") : ee("achievements:toastBackfillAccountMany", {
-         count: ne.toLocaleString(Qe)
-       });
-       const Ye = Re(ee, je);
-       return 1 === ne ? ee("achievements:toastBackfillOne", {
-         game: Ye
-       }) : ee("achievements:toastBackfillMany", {
-         count: ne.toLocaleString(Qe),
-         game: Ye
-       })
+       return pt ? pt.length > At.d ? (Lt(`particleStops:${ht}`, `GPU particles use the first 2 and last ${At.d-2} of more than ${At.d} ${ht} gradient stops (${tt.name})`), At.d) : pt.length : 0
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L207-L213` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L66-L67) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L207-L213)

```diff
-     function oe(ee, Qe, je) {
-       const le = je.amount.toLocaleString(Qe);
-       return 1 === je.amount ? ee(`achievements:reward_${je.currency}_one`, {
-         count: le
-       }) : ee(`achievements:reward_${je.currency}_many`, {
-         count: le
-       })
+     function Ot(tt, pt) {
+       return pt < 2 || tt.length <= At.d ? pt : tt.length - At.d + pt
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L217-L220` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L73) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L217-L220)

```diff
-       let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
-       return je <= 0 || null === (0, le.g)(Me) ? null : ee("achievements:seasonPassXp", {
-         xp: je.toLocaleString(Qe)
-       })
+       return bt(tt, rt, ft, ht), pt && it(ft, pt) ? null : ft.slice()
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L223-L226` → after: `L76-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L76-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L76-L110) · [Before (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L223-L226)

```diff
-     function ie(ee, Qe, je, le) {
-       const Me = Ke(ee, Qe, je),
-         ae = null === Me ? [] : [Me];
-       for (const Re of le) ae.push(oe(ee, Qe, Re));
+     function it(tt, pt) {
+       if (tt.length !== pt.length) return !1;
+       for (let ht = 0; ht < tt.length; ht++)
+         if (tt[ht] !== pt[ht]) return !1;
+       return !0
+     }
+ 
+     function qt(tt, pt, ht) {
+       var Lt;
+       tt[pt] = ht.gradient, tt[pt + 1] = ht.factor1, tt[pt + 2] = null !== (Lt = ht.factor2) && void 0 !== Lt ? Lt : ht.factor1
+     }
+   },
+   45962: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       const Lt = pt * pt * 4,
+         Rt = tt[0].layers,
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L230-L240` → after: `L119-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L119-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L119-L185) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L230-L240)

```diff
-     function Ae(ee, Qe, je, le, Me) {
-       const ae = ie(ee, Qe, je, le);
-       if (0 === ae.length) return null;
-       const ne = 1 === ae.length ? ae[0] : ee("achievements:claimAnd", {
-         first: ae.slice(0, -1).join(", "),
-         last: ae.at(-1)
-       });
-       return null === Me ? ne : ee("achievements:toastClaimIn", {
-         what: ne,
-         game: Re(ee, Me)
-       })
+     function At(tt, pt, ht) {
+       var Lt, At;
+       const bt = null !== (Lt = Rt.get(tt)) && void 0 !== Lt ? Lt : new Map;
+       Rt.set(tt, bt);
+       const Ut = null !== (At = bt.get(pt[0])) && void 0 !== At ? At : [];
+       bt.set(pt[0], Ut);
+       const Gt = Ut.find((tt => tt.urls.length === pt.length && tt.urls.every(((tt, ht) => tt === pt[ht]))));
+       if (Gt) return Gt.built;
+       const et = {
+         urls: [...pt],
+         built: ht()
+       };
+       return Ut.push(et), et.built.catch((() => {
+         Ut.splice(Ut.indexOf(et), 1)
+       })), et.built
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L243-L244` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L196-L198) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L243-L244)

```diff
-     function we(ee, Qe) {
-       return ee(`achievements:difficulty_${Qe}`)
+     function it(tt, pt, ht, Lt) {
+       let Rt = 0;
+       return tt.isVerticesDataPresent("color") && (Rt |= mt), "none" !== pt && (Rt |= Tt), "thin" === pt && (Rt |= Ot, tt.isVerticesDataPresent("instanceColor") && (Rt |= rt)), Lt.fogEnabled && tt.applyFog && 0 !== Lt.fogMode && (Rt |= ft), ht >= 1 && (Rt |= Kt), Rt
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L248` → after: `L202-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L202-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L202-L253) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L248)

```diff
-       return Qe.hidden ? ee("achievements:secretTitle") : Qe.definition.title
+       tt.updateColor4("color", pt.color, pt.alpha)
+     }
+     var ot = ht(42038),
+       It = ht(41478);
+     var Qt = ht(41398),
+       Yt = ht(41342),
+       Bt = ht(42024),
+       Dt = ht(42033),
+       Mt = ht(41376),
+       Ct = ht(41378),
+       jt = ht(41388);
+     const lt = Yt.c.GLSL;
+     class Xt {
+       constructor(tt, pt) {
+         this.name = tt, this.bK = pt, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.iJ = {
+           addOnce: tt => {
+ ... (36 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L251-L254` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L257-L258) · [Before (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L251-L254)

```diff
-     function Ne(ee, Qe) {
-       return ee("achievements:tier", {
-         tier: `${Qe.index}/${Qe.count}`
-       })
+     function dt(tt) {
+       return st.has(tt)
```

#### 17. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L257-L260` → after: `L261-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L261-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L261-L356) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L257-L260)

```diff
-     function Pe(ee, Qe) {
-       return Qe.hidden ? Qe.definition.hint ? ee("achievements:secretHint", {
-         hint: Qe.definition.hint
-       }) : "" : Qe.definition.description
+     function Wt(tt) {
+       st.add(tt)
+     }
+     const ut = {
+       create: (tt, pt) => ((0, Qt.m)(tt, new Xt(tt.name, pt)), Ct.d.defines()),
+       write: () => {},
+       addFeature: (tt, pt) => {
+         const ht = tt.mirror;
+         pt.feature === Dt.i && pt.state.dirLightCount > 0 && (tt.disableLighting = !0, (0, Mt.Z)(tt)), "BLOXD_LIGHTING" in pt.defines && (0, It.j)(ht), pt.feature === Bt.e && ((0, ot.j)(pt.state, lt), function(tt, pt) {
+           const ht = tt.bJ().Vr();
+           setTimeout((() => {
+             ht.atlasArrays(pt.sources).then((ht => {
+               (0, ot.d)(tt, pt, ht.map((tt => ({
+                 atlas: tt,
+                 layers: tt.layers
+               }))), ht[0].layerWidth, lt)
+ ... (80 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L263-L264` → after: `L359-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L359-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L359-L410) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L263-L264)

```diff
-     function me(ee, Qe) {
-       return null !== Qe.unlockedAt || Qe.hidden || null === Qe.progressLimit ? null : ee(`achievements:progressLimit_${Qe.progressLimit}`)
+     function nt() {
+       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
+     }
+     const vt = {
+       pbt: nt,
+       gkt: (tt, pt) => {
+         const ht = new Ft(tt.engine, Lt.d.FromArray(pt.clearColor), Lt.Color3.FromArray(pt.ambientColor));
+         (0, bt.b)(ut, ht), tt.bK = ht,
+           function(tt, pt) {
+             const ht = Object.assign((0, Pt.k)(tt, "camera"), {
+               layerMask: 268435455
+             });
+             tt.model.nodes.setWorldSource(ht.row, tt.model.view.worldMatrix), tt.camera = pt.activeCamera = ht
+           }(tt, ht), (0, Rt.h)(tt, ((tt, pt, ht) => (0, At.g)(tt, pt, ht, Ut.e)))
+       },
+       dkt: () => {},
+ ... (36 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L267-L270` → after: `L415-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L415-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L415-L424) · [Before (L267-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L267-L270)

```diff
-     function pe(ee, Qe, je) {
-       const le = ee(`achievements:rarity_${je.tier}`);
-       if (je.percent > 0 && je.percent < .1) return ee("achievements:rarityUnderTenth", {
-         tier: le
+     function Vt(tt) {
+       return Math.max(4, 4 * Math.ceil(tt / 4))
+     }
+ 
+     function ct(tt, pt, ht, Lt) {
+       const Rt = tt.createBuffer({
+         label: Lt,
+         size: Vt(pt.byteLength),
+         usage: ht,
+         mappedAtCreation: !0
```

#### 20. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L272-L278` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L426) · [Before (L272-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L272-L278)

```diff
-       const Me = je.percent < 1 ? 1 : 0;
-       return ee("achievements:rarityLine", {
-         tier: le,
-         percent: (Math.floor(je.percent * 10 ** Me) / 10 ** Me).toLocaleString(Qe, {
-           maximumFractionDigits: Me
-         })
-       })
+       return new Uint8Array(Rt.getMappedRange(), 0, pt.byteLength).set(new Uint8Array(pt.buffer, pt.byteOffset, pt.byteLength)), Rt.unmap(), Rt
```

#### 21. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L282-L286` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L430) · [Before (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L282-L286)

```diff
-       return new Date(1e3 * Qe).toLocaleDateString(ee, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+       return Math.floor(Math.log2(Math.max(tt, pt))) + 1
```

#### 22. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L289-L294` → after: `L433-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L433-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L433-L489) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L289-L294)

```diff
-     function ve(ee, Qe) {
-       return new Date(Qe).toLocaleDateString(ee, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+     function Et(tt, pt, ht, Lt, Rt, At) {
+       const bt = tt.createTexture({
+           label: At,
+           size: {
+             width: ht,
+             height: Lt,
+             depthOrArrayLayers: Rt
+           },
+           format: "rgba8unorm",
+           mipLevelCount: zt(ht, Lt),
+           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
+         }),
+         Ut = (pt, ht, Lt, At) => {
+           tt.queue.writeTexture({
+             texture: bt,
+             mipLevel: ht
+ ... (41 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L297-L300` → after: `L496-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L496-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L496-L523) · [Before (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L297-L300)

```diff
-     function Se(ee, Qe, je) {
-       return ee(`achievements:timeLeft_${je.unit}`, {
-         count: je.count.toLocaleString(Qe)
-       })
+     function Jt(tt) {
+       if (tt.startsWith("data:")) {
+         const pt = tt.search(/[;,]/);
+         return `data:${pt>5?tt.slice(5,pt):""} URL of ${tt.length} characters`
+       }
+       return tt.length > 80 ? `${tt.slice(0,80)}...` : tt
+     }
+     async function tp(tt) {
+       const pt = await fetch(tt);
+       if (!pt.ok) throw new Error(`${Jt(tt)}: ${pt.status} ${pt.statusText}`);
+       return createImageBitmap(await pt.blob(), St)
+     }
+     async function pp(tt) {
+       const pt = await tp(tt),
+         ht = new OffscreenCanvas(pt.width, pt.height),
+         Lt = ht.getContext("2d", {
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L303-L306` → after: `L526-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L526-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L526-L594) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L303-L306)

```diff
-     function he(ee, Qe, je) {
-       return ee("achievements:endsIn", {
-         time: Se(ee, Qe, je)
-       })
+     function hp(tt, pt) {
+       return (0, xt.f)(tt, pt.urls, (async () => {
+         const ht = await Promise.all(pt.urls.map((async (tt, ht) => {
+             var Lt, Rt, At, bt, Ut;
+             return null !== (bt = null !== (Rt = null === (At = pt.pixels) || void 0 === At ? void 0 : At[ht]) && void 0 !== Rt ? Rt : null, Ut = pt.layerWidth, Lt = null !== bt && void 0 !== bt && bt.byteLength && Ut && bt.byteLength % (Ut * Ut * 4) === 0 ? {
+               pixels: bt,
+               layerWidth: Ut,
+               layers: bt.byteLength / (Ut * Ut * 4)
+             } : null) && void 0 !== Lt ? Lt : await async function(tt) {
+               const {
+                 pixels: pt,
+                 width: ht
+               } = await pp(tt);
+               return {
+                 pixels: pt,
+                 layerWidth: ht,
+ ... (53 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L309-L314` → after: `L597-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L597-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L597-L605) · [Before (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L309-L314)

```diff
-     function Ge(ee, Qe, je) {
-       return ee("achievements:levelProgress", {
-         value: je.xpIntoLevel.toLocaleString(Qe),
-         target: je.xpForNextLevel.toLocaleString(Qe),
-         next: (je.level + 1).toLocaleString(Qe)
-       })
+     function bp(tt) {
+       const pt = Rp.get(tt);
+       if (!pt) return null;
+       const [ht, Lt, Rt] = pt;
+       return {
+         srcFactor: Lp.get(ht),
+         dstFactor: Lp.get(Lt),
+         operation: Rt
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L316-L341` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L607) · [Before (L316-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L316-L341)

```diff
-   },
-   39875: (ee, Qe, je) => {
-     const le = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
-     (0, je(1412).c)(le)
-   },
-   39909: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ve,
-       d: () => fe,
-       h: () => Se
-     });
-     var le = je(69),
-       Me = je(2009),
-       ae = je.n(Me),
-       Re = je(713),
-       ne = je(735),
- ... (10 more removed lines; see GitHub link above)
+     let Up = null;
```

#### 27. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L343-L345` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L609-L610) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L343-L345)

```diff
-     function fe() {
-       Ae.clear();
-       for (const ee of we) ee()
+     function Gp(tt) {
+       Up = tt
```

#### 28. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L349-L350` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L615) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L349-L350)

```diff
-       var Qe, je, le;
-       return `${null!==(Qe=ee.playerUrlId)&&void 0!==Qe?Qe:""}|${null!==(je=ee.playerLowerCaseName)&&void 0!==je?je:""}|${null!==(le=ee.achScope)&&void 0!==le?le:""}|${!0===ee.achAll}`
+       return ep.has(tt)
```

#### 29. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L356-L363` → after: `L618-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L618-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L618-L729) · [Before (L356-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L356-L363)

```diff
-     function ce(ee, Qe) {
-       const je = Ne(Qe),
-         le = Ae.get(je);
-       if ((null === le || void 0 === le ? void 0 : le.userContext) === ee) return le.response;
-       const Me = async function(ee, Qe) {
-         try {
-           return await ee()
-         } catch (le) {
+     function mp(tt, pt, ht, Lt) {
+       let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       var At;
+       kp(tt) || (null === (At = Up) || void 0 === At || At(pt, ht, Lt, Rt))
+     }
+     class Tp {
+       constructor(tt) {
+         this.resources = tt, this.matrixKey = {
+           capacity: 0
+         }, this.attributesKey = {
+           capacity: 0
+         }, this.inputs = Object.create(null);
+         for (let pt = 0; pt < 4; pt++) this.inputs[`world${pt}`] = new fp(this.matrixKey, 16 * pt, 64, 4)
+       }
+       release() {
+         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
+ ... (96 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L365-L367` → after: `L731-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L731-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L731-L733) · [Before (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L365-L367)

```diff
-           if (!(le instanceof Re.c) || 429 !== le.httpCode) throw le;
-           if (await (0, ne.P)((0, oe.h)(Math.max(pe, null !== (je = le.retryAfterMs) && void 0 !== je ? je : 0))), !Qe()) throw me.add(le), le;
-           return ee()
+           const pt = null !== (Gt = bt[Ut[et]]) && void 0 !== Gt ? Gt : 0,
+             ht = tt * this.rowStride + this.offsets[et];
+           pt.toArray ? pt.toArray(At, ht) : pt.copyToArray ? pt.copyToArray(At, ht) : At[ht] = pt
```

#### 31. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L369-L388` → after: `L735-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L735-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L735-L752) · [Before (L369-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L369-L388)

```diff
-       }((() => re.b.makeSocialApiRequest("/social/get-player-achievements", ee, Qe)), (() => {
-         var ee;
-         return (null === (ee = Ae.get(je)) || void 0 === ee ? void 0 : ee.response) === Me
-       })).then((ee => function(ee) {
-         var Qe, je;
-         return null === ee.achView ? ee : {
-           ...ee,
-           achReleasedScopes: null !== (Qe = ee.achReleasedScopes) && void 0 !== Qe ? Qe : [],
-           achOwnAll: null !== (je = ee.achOwnAll) && void 0 !== je ? je : null
-         }
-       }(ee)));
-       return Ae.set(je, {
-         userContext: ee,
-         response: Me
-       }), Me.catch((ee => {
-         var Qe;
- ... (4 more removed lines; see GitHub link above)
+       }
+     }
+     class fp {
+       constructor(tt, pt, ht, Lt) {
+         let Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
+           bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         this.key = tt, this.byteOffset = pt, this.byteStride = ht, this.size = Lt, this.instanced = Rt, this.type = At, this.normalized = bt
+       }
+       getBuffer() {
+         return this.key
+       }
+       getSize() {
+         return this.size
+       }
+       getIsInstanced() {
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L391-L393` → after: `L762-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L762-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L762-L777) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L391-L393)

```diff
-     function ve(ee) {
-       return ee.urlId ? {
-         playerUrlId: ee.urlId
+     function op(tt, pt, ht) {
+       var Lt;
+       let Rt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+         At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qp;
+       const bt = null !== (Lt = pt._colorFormat) && void 0 !== Lt ? Lt : "bgra8unorm",
+         Ut = Rt ? 15 : 0;
+       return ht ? {
+         ...tt,
+         targets: [{
+           format: bt,
+           blend: {
+             color: ht,
+             alpha: At
+           },
+           writeMask: Ut
+         }]
```

#### 33. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L395` → after: `L779-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L779-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L779-L787) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L395)

```diff
-         playerLowerCaseName: ee.name.toLowerCase()
+         ...tt,
+         constants: {
+           ...tt.constants,
+           [Kp]: 1
+         },
+         targets: [{
+           format: bt,
+           writeMask: Ut
+         }]
```

#### 34. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L401-L452` → after: `L903-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L903-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/283.js#L903-L915) · [Before (L401-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/283.js#L401-L452)

```diff
-         userContext: Qe,
-         isUserContextUpdating: je
-       } = (0, ie.c)(), Me = null === ee || void 0 === ee ? void 0 : ee.playerUrlId, ae = null === ee || void 0 === ee ? void 0 : ee.playerLowerCaseName, Re = null === ee || void 0 === ee ? void 0 : ee.achScope, ne = null === ee || void 0 === ee ? void 0 : ee.achAll, Ye = ee && Ne … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [Ke, Ae] = (0, le.useState)(0);
-       return (0, le.useEffect)((() => {
-         const ee = () => {
-           Ae((ee => ee + 1))
-         };
-         return we.add(ee), () => {
-           we.delete(ee)
-         }
- ... (36 more removed lines; see GitHub link above)
+         up: Lt,
+         mieDirectionalG: Rt
+       } = tt, At = 1 - Hp(1 - Math.exp(pt[1] / 45e4), 0, 1), bt = tt.rayleigh - (1 - At), Ut = Math.hypot(pt[0], pt[1], pt[2]), Gt = Ut > 0 ? 1 / Ut : 0, et = ht.sunDir;
+       for (let Ot = 0; Ot < 3; Ot++) et[Ot] = pt[Ot] * Gt;
+       const kt = et[0] * Lt[0] + et[1] * Lt[1] + et[2] * Lt[2],
+         mt = 1e3 * Math.max(0, 1 - Math.exp(-(vp - Math.acos(Hp(kt, -1, 1))) / 1.5));
+       ht.sunE = mt;
+       const Tt = .2 * tt.turbidity * 1e-17 * tt.mieCoefficient;
+       for (let Ot = 0; Ot < 3; Ot++) {
+         const tt = Zp[Ot] * bt,
+           pt = yp[Ot] * Tt,
+           Lt = mt / (tt + pt);
+         ht.inScatterR[Ot] = tt * Lt, ht.inScatterM[Ot] = pt * Lt, ht.extinctionBeta[Ot] = 8400 * tt + 1250 * pt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [66, 284];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   39891: (ee, Qe, je) => {
+   42823: (tt, pt, ht) => {
+     var Lt = {
+       "./combat_1.png": 42826,
+       "./dungeon_crumbling_crypt.png": 42835,
+       "./dungeon_frozen_hollow.png": 42843,
+       "./dungeon_wildwood_grove.png": 42852,
+       "./dungeons.png": 42859,
+       "./farming_1.png": 42863,
+       "./fishing_1.png": 42872,
+       "./hub.png": 42877,
+       "./island.png": 42882,
+       "./mining_1.png": 42884,
+       "./mining_1_bridge.png": 42891,
+       "./mining_1_gallery.png": 42893,
+       "./mining_1_hollow.png": 42899,
+       "./mining_1_village.png": 42901
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L8` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L40-L41) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L6-L8)

```diff
-       d: () => oe,
-       h: () => ie,
-       i: () => Ke
+       c: () => Rt,
+       d: () => At
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L10` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L43-L47) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L10)

```diff
-     var le = je(4058);
+     const Lt = new WeakMap;
+ 
+     function Rt(tt, pt) {
+       return Lt.set(tt, pt), tt
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L13` → after: `L50-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L50-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L50-L86) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L13)

```diff
-       return Number.isInteger(ee) && ee > 0 && ee <= le.r
+       var pt;
+       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
+     }
+   },
+   42763: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     class Lt {
+       constructor(tt, pt, ht) {
+         this.bm = tt, this.beforeOpen = pt, this.afterClose = ht, this.open = !1, this.Wr = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.Wr && (this.open = !0, this.beforeOpen(this), this.emit())
+         }, this.close = () => {
+           this.closePanel(!1)
+         }, this.dismiss = () => {
+           this.closePanel(!0)
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L16-L18` → after: `L98-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L98-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L98-L1095) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L16-L18)

```diff
-     function ae(ee, Qe, je, ae) {
-       const Ye = (0, le.mb)(Qe);
-       return void 0 === Qe.reward || ae && Me(Qe.reward) || Ye.push(`reward must be an integer 1-${le.r}, in a set with a reward`), (0, le.ib)(ee) || Ye.push(`id must match ${le.k} and not be a prototype key`), Qe.progress && (Object.hasOwn(je, Qe.progress.counter) || Ye.push(`pr … [truncated]
+     function bt(tt, pt) {
+       if (tt.metaInfo === Lt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
+       if ("Pig" === tt.type) return "sitting" === tt.pose;
+       if ("Person" !== tt.meshKind || void 0 === tt.meshOpts) return !1;
+       let ht = null === pt || void 0 === pt ? void 0 : pt.get(tt.meshOpts);
+       if (void 0 === ht) {
+         var At, bt;
+         const Lt = (0, Rt.l)(tt);
+         ht = !1, "pig_napoleon" === (null === Lt || void 0 === Lt || null === (At = Lt.opts.textures) || void 0 === At ? void 0 : At.head) ? ht = !0 : "npc_pig_head" === (null === Lt || void 0 === Lt || null === (bt = Lt.opts.textures) || void 0 === bt ? void 0 : bt.head) && (ht  … [truncated]
+       }
+       return "sitting" === ht ? "sitting" === tt.pose : ht
+     }(0, At.e)("skyblock", ((tt, pt) => {
+       pt.setFacingTolerance(bt(tt) ? 0 : null)
+     }));
+     class Ut {
+       constructor(tt) {
+ ... (982 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L23` → after: `L1099-L9856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1099-L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L1099-L9856) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L23)

```diff
-       return void 0 === ee || /(Z|[+-]\d\d:\d\d)$/.test(ee) && !Number.isNaN(Date.parse(ee))
+       let {
+         radius: pt,
+         squareness: ht,
+         wobbles: Lt,
+         samples: Rt
+       } = tt;
+       const At = [];
+       for (let bt = 0; bt < Rt; bt++) {
+         const tt = 2 * Math.PI * bt / Rt,
+           Ut = Math.cos(tt),
+           Gt = Math.sin(tt),
+           et = pt * (Math.abs(Ut) ** ht + Math.abs(Gt) ** ht) ** (-1 / ht) * Lt.reduce(((pt, ht) => {
+             let {
+               lobes: Lt,
+               amount: Rt,
+               phase: At
+ ... (8742 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L25-L29` → after: `L9858-L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R9858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L9858-L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L9858-L9919) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L25-L29)

```diff
- 
-     function Ye(ee, Qe) {
-       return void 0 === Qe || void 0 !== ee.retiresAt && Date.parse(ee.retiresAt) <= Date.parse(Qe) ? ee : {
-         ...ee,
-         retiresAt: Qe
+     var MU = ht(2504),
+       CU = ht(42935);
+     const jU = {
+       "Grey Portal": "Gray"
+     };
+     for (const PU of Tt.Tc) jU[`${PU} Portal`] = PU;
+     const lU = Object.keys(jU),
+       XU = Object.fromEntries(lU.map((tt => [tt, (0, Tt.V)(Tt.I[`${(0,Tt.Ue)(jU[tt])}Team`])])));
+     Object.fromEntries(lU.map((tt => [tt, Tt.I[`${(0,Tt.Ue)(jU[tt])}UiText`]])));
+     class sU {
+       constructor(tt, pt) {
+         this.presentation = tt, this.portal = pt, this.unlocked = void 0
+       }
+       dm(tt) {
+         const pt = !1 === this.unlocked && tt;
+         this.unlocked = tt, this.Pm();
+ ... (46 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L32-L40` → after: `L9922-L10068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R9922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L9922-L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L9922-L10068) · [Before (L32-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L32-L40)

```diff
-     const re = function(ee) {
-         var Qe, je, re, oe, Ke;
-         const ie = null !== (Qe = ee.counters) && void 0 !== Qe ? Qe : {},
-           Ae = function(ee) {
-             const Qe = [],
-               je = ee.scope === le.cb;
-             (0, le.ib)(ee.scope) || Qe.push(`scope must match ${le.k} and not be a prototype key`), je !== (ee.games === le.A) ? Qe.push(`games is "${le.A}" exactly for the ${le.cb} set`) : 0 === ee.games.length && Qe.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: Me = null
+     var dU = ht(42810);
+     ht(42792);
+     const WU = {
+         farming_1: {
+           raises: tt => "NPC" === tt.type && "chef" === tt.variation,
+           rise: .4
+         },
+         fishing_1: {
+           raises: tt => "Draugr Warper" === tt.type,
+           rise: .4
+         }
+       },
+       uU = (tt, pt, ht, Lt) => {
+         let {
+           localPlayerId: At
+         } = Lt;
+ ... (131 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L42-L166` → after: `L10070-L10074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10070-L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10070-L10074) · [Before (L42-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L42-L166)

```diff
-             null === Me || Number.isInteger(Me) && Me > 0 || Qe.push("seedVersion must be a positive integer");
-             for (const ae in ee.counters) {
-               (0, le.ib)(ae) || Qe.push(`counter ${ae} must match ${le.k} and not be a prototype key`);
-               const {
-                 kind: Me = "sum",
-                 mirrorsStat: Re,
-                 mirrorsMatch: ne,
-                 maxPerMinute: Ye,
-                 counts: re,
-                 skipsCreative: oe,
-                 showsMaxPerMinute: Ke
-               } = ee.counters[ae];
-               oe && !je && Qe.push(`counter ${ae}: only the ${le.cb} set's counters skip creative (achievementsPlugin)`), "derived" !== Me || je && le.E.includes(ae) || Qe.push(`counter ${ae}: only the ${le.cb} set has derived counters, named ${le.E.join(", ")}`), void 0 === Re | … [truncated]
-             }
-             return Qe
-           }(ee),
- ... (109 more removed lines; see GitHub link above)
+             st.sendMessageToServer("skyblockForgeSword", {
+               forgeBlade: pt,
+               forgeGuard: ht,
+               forgeHandle: Lt
+             })
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L168-L205` → after: `L10076-L10077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10076-L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10076-L10077) · [Before (L168-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L168-L205)

```diff
-           games_25: {
-             title: "Back for More",
-             description: "Play 25 games",
-             category: "general",
-             progress: {
-               counter: "games_played",
-               target: 25
-             },
-             addedAt: "2026-12-04"
-           },
-           games_100: {
-             title: "Seasoned Player",
-             description: "Play 100 games",
-             category: "general",
-             progress: {
-               counter: "games_played",
- ... (22 more removed lines; see GitHub link above)
+           requestDialogue: () => {
+             st.sendMessageToServer("skyblockQuestDialogue", null)
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L207-L234` → after: `L10079-L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10079-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10079-L10083) · [Before (L207-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L207-L234)

```diff
-           play_3_hours: {
-             title: "Getting Comfy",
-             description: "Play for 3 hours in total",
-             category: "general",
-             progress: {
-               counter: "play_minutes",
-               target: 180
-             },
-             addedAt: "2026-12-04"
-           },
-           play_10_hours: {
-             title: "Time Flies",
-             description: "Play for 10 hours in total",
-             category: "general",
-             progress: {
-               counter: "play_minutes",
- ... (12 more removed lines; see GitHub link above)
+           requestSmuggle: (tt, pt) => {
+             st.sendMessageToServer("skyblockSmugglerBuy", {
+               smugglerDay: tt,
+               smugglerSlot: pt
+             })
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L236-L252` → after: `L10085-L10108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10085-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10085-L10108) · [Before (L236-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L236-L252)

```diff
-           wins_25: {
-             title: "On a Roll",
-             description: "Win 25 games",
-             category: "mastery",
-             progress: {
-               counter: "wins",
-               target: 25
-             },
-             difficulty: "medium"
-           },
-           wins_250: {
-             title: "Champion",
-             description: "Win 250 games",
-             category: "mastery",
-             progress: {
-               counter: "wins",
- ... (1 more removed lines; see GitHub link above)
+           requestKeepersChairAim: tt => {
+             st.sendMessageToServer("skyblockKeepersChairAim", {
+               keepersChairAimIsland: tt
+             })
+           },
+           requestReachLogOpen: () => {
+             st.sendMessageToServer("skyblockReachLogOpen", null)
+           },
+           requestLampLight: tt => {
+             st.sendMessageToServer("skyblockLampLightCommand", tt)
+           },
+           requestTravel: tt => {
+             st.sendMessageToServer("skyblockMapTravel", tt)
+           }
+         });
+         let Ut, Gt, et, mt, Ot, rt, ot, It, Qt, Yt, Mt, jt, Xt, st, dt = null;
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L254-L262` → after: `L10110-L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10110-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10110-L10111) · [Before (L254-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L254-L262)

```diff
-             difficulty: "hard"
-           },
-           try_again: {
-             title: "Try, Try Again",
-             description: "Play on through 10 lost matches. Every loss is practice!",
-             category: "general",
-             progress: {
-               counter: "losses",
-               target: 10
+             playParticles: tt => {
+               st.playParticleEffect(tt)
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L264-L274` → after: `L10113-L10114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10113-L10114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10113-L10114) · [Before (L264-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L264-L274)

```diff
-             secret: !0,
-             hint: "Keep going, even when it doesn't go your way",
-             addedAt: "2026-11-12"
-           },
-           losses_100: {
-             title: "Never Give Up",
-             description: "Play on through 100 lost matches",
-             category: "general",
-             progress: {
-               counter: "losses",
-               target: 100
+             vibrate: tt => {
+               zt.g.play("fishBite", tt)
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L276-L287` → after: `L10116-L10123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10116-L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10116-L10123) · [Before (L276-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L276-L287)

```diff
-             difficulty: "medium",
-             secret: !0,
-             hint: "Get back up, again and again",
-             addedAt: "2026-12-04"
-           },
-           losses_1000: {
-             title: "Unbreakable",
-             description: "Play on through 1,000 lost matches",
-             category: "general",
-             progress: {
-               counter: "losses",
-               target: 1e3
+             now: () => performance.now()
+           }),
+           Nt = new OU({
+             getLineOwner: tt => st.checkValid(tt) ? st.getLineOwner(tt) : null,
+             isLocalPlayer: tt => st.isLocalPlayer(tt),
+             getHookPosition: tt => {
+               const [pt, , ht] = st.EY(tt);
+               return [pt, ht]
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L289-L309` → after: `L10125-L10127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10125-L10127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10125-L10127) · [Before (L289-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L289-L309)

```diff
-             difficulty: "hard",
-             secret: !0,
-             hint: "Nothing keeps you down for long",
-             addedAt: "2026-12-04"
-           },
-           blocks_placed_100: {
-             title: "Builder",
-             description: "Place 100 blocks",
-             category: "building",
-             progress: {
-               counter: "blocks_placed",
-               target: 100
-             }
-           },
-           blocks_placed_10000: {
-             title: "Master Builder",
- ... (5 more removed lines; see GitHub link above)
+             isHushWaiting: () => {
+               var tt;
+               return "waiting" === (null === (tt = bt.hushWait.getSnapshot()) || void 0 === tt ? void 0 : tt.phase)
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L311-L319` → after: `L10129-L10130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10129-L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10129-L10130) · [Before (L311-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L311-L319)

```diff
-             difficulty: "medium"
-           },
-           blocks_placed_100000: {
-             title: "Grand Architect",
-             description: "Place 100,000 blocks",
-             category: "building",
-             progress: {
-               counter: "blocks_placed",
-               target: 1e5
+             onCastLanded: (tt, pt) => {
+               bt.tideCharts.castLanded(tt, pt)
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L321-L339` → after: `L10132-L10133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10132-L10133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10132-L10133) · [Before (L321-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L321-L339)

```diff
-             difficulty: "hard",
-             addedAt: "2026-12-04"
-           },
-           blocks_broken_100: {
-             title: "Breaking Ground",
-             description: "Break 100 blocks",
-             category: "building",
-             progress: {
-               counter: "blocks_broken",
-               target: 100
-             }
-           },
-           blocks_broken_10000: {
-             title: "Demolition Expert",
-             description: "Break 10,000 blocks",
-             category: "building",
- ... (3 more removed lines; see GitHub link above)
+             onLocalHookSettled: () => {
+               yt.onLocalHookSettled()
```

#### 20. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L341-L349` → after: `L10135-L10136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10135-L10136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10135-L10136) · [Before (L341-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L341-L349)

```diff
-             difficulty: "medium"
-           },
-           blocks_broken_100000: {
-             title: "Wrecking Ball",
-             description: "Break 100,000 blocks",
-             category: "building",
-             progress: {
-               counter: "blocks_broken",
-               target: 1e5
+             onLocalWaitEnded: tt => {
+               yt.onLocalWaitEnded(tt)
```

#### 21. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L351-L361` → after: `L10138-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10138-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10138-L10153) · [Before (L351-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L351-L361)

```diff
-             difficulty: "hard",
-             addedAt: "2026-12-04"
-           },
-           items_crafted_50: {
-             title: "Crafty",
-             description: "Craft 50 times",
-             category: "building",
-             progress: {
-               counter: "items_crafted",
-               target: 50
-             }
+             now: () => performance.now()
+           }),
+           Et = new DU({
+             now: () => performance.now(),
+             playerPosition: () => st.checkValid(At) ? st.EY(At) : null,
+             play: (tt, pt, ht, Lt, Rt, bt) => st.playSound(At, tt, pt, 1, {
+               gA: ht,
+               maxHearDist: Lt,
+               refDistance: Rt
+             }, bt)
+           }),
+           St = new Map;
+         let Jt;
+         return {
+           plugins: {
+             lavaParticles: (0, Ht.e)(At, (() => !Et.listsLava))
```

#### 22. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L363-L391` → after: `L10155-L10170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10155-L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10155-L10170) · [Before (L363-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L363-L391)

```diff
-           items_crafted_1000: {
-             title: "Artisan",
-             description: "Craft 1,000 times",
-             category: "building",
-             progress: {
-               counter: "items_crafted",
-               target: 1e3
-             },
-             difficulty: "medium",
-             addedAt: "2026-12-04"
-           },
-           items_crafted_10000: {
-             title: "Crafting Legend",
-             description: "Craft 10,000 times",
-             category: "building",
-             progress: {
- ... (13 more removed lines; see GitHub link above)
+           onCreate: tt => {
+             st = tt, dt = new CU.SkyblockEntityFacing(tt, ut ? nt : null), bt.portalTransit.resumeArrival(null !== ht && void 0 !== ht ? ht : null), (null !== ht && void 0 !== ht ? ht : Rt) === Rt && (Jt = ct.m.subscribe("toggleMenu", (tt => {
+               "inventory|Workbench" === tt && "cross_to_hub" === bt.quests.getTrackedQuestId() && st.sendMessageToServer("skyblockWorkbenchOpened", null)
+             })));
+             for (const [Lt, Rt] of Object.entries(null !== (pt = Pt[null !== ht && void 0 !== ht ? ht : ""]) && void 0 !== pt ? pt : {})) {
+               var pt;
+               St.set(Lt, new sU({
+                 hasChunk: (pt, ht, Lt) => tt.isBlockInLoadedChunk(pt, ht, Lt),
+                 FQ: (pt, ht, Lt) => tt.blockIdToBlockName(tt.getBlockId(pt, ht, Lt)),
+                 Li: (pt, ht, Lt, Rt) => {
+                   tt.Li(pt, ht, Lt, Rt)
+                 },
+                 playParticles: pt => {
+                   tt.playParticleEffect(pt)
+                 }
+               }, Rt))
```

#### 23. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L394-L452` → after: `L10204-L10220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10204-L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10204-L10220) · [Before (L394-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L394-L452)

```diff
-           player_kills_50: {
-             title: "Contender",
-             description: "Defeat 50 players",
-             category: "combat",
-             progress: {
-               counter: "player_kills",
-               target: 50
-             },
-             difficulty: "medium",
-             addedAt: "2026-12-04"
-           },
-           player_kills_500: {
-             title: "Battle Hardened",
-             description: "Defeat 500 players",
-             category: "combat",
-             progress: {
- ... (43 more removed lines; see GitHub link above)
+           onAfterRender: (tt, pt) => {
+             const ht = st.checkValid(At) ? st.EY(At) : null;
+             bt.navigation.afterRender(ht, performance.now(), pt), bt.glowtide.afterRender(ht, pt.cameraHeading), bt.tideCharts.afterRender(ht), Nt.afterRender()
+           },
+           onClose: () => {
+             var tt, pt, ht, Lt, Rt, At, kt, Tt, rt, ft, Kt, it, qt, Bt, Dt;
+             Jt && ct.m.unsubscribe(Jt), null === (tt = Xt) || void 0 === tt || tt(), Et.dispose(), null === (pt = dt) || void 0 === pt || pt.dispose(), Nt.dispose(), bt.dispose(), null === (ht = Ut) || void 0 === ht || ht(), null === (Lt = Gt) || void 0 === Lt || Lt(), null === ( … [truncated]
+           },
+           onPlayerChangeBlock: (tt, pt, Lt, Rt, Ut, Gt) => {
+             if (tt === At && "Air" === Gt) {
+               const tt = st.getClientOption(At, "creative");
+               bt.skills.predictBlock([pt, Lt, Rt], Ut, tt);
+               const Gt = function(tt, pt) {
+                   if ("hub" === pt || "farming_1" === pt || "mining_1" === pt) return !vt.has(tt) || "hub" !== pt && "mining_1" !== pt ? Object.hasOwn(Ft, tt) ? Ft[tt] : void 0 : gt
+                 }(Ut, ht),
+                 et = ("hub" === ht || "mining_1" === ht) && (Tt.Od.some((tt => tt === Ut)) || Object.hasOwn(Zt, Ut) || "mining_1" === ht && "Block of Coal" === Ut);
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L455-L520` → after: `L10223-L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10223-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10223-L10308) · [Before (L455-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L455-L520)

```diff
-           fish_100: {
-             title: "Catch of the Day",
-             description: "Catch 100 fish",
-             category: "exploration",
-             progress: {
-               counter: "fish_caught",
-               target: 100
-             },
-             difficulty: "medium",
-             addedAt: "2026-12-04"
-           },
-           fish_1000: {
-             title: "Master Angler",
-             description: "Catch 1,000 fish",
-             category: "exploration",
-             progress: {
- ... (50 more removed lines; see GitHub link above)
+           onPlayerAttackEntity: (tt, pt) => {
+             if (tt !== At || "Player" !== st.getEntityType(pt)) return;
+             const [ht, Lt, Rt] = st.EY(pt);
+             st.burstParticlePreset("critical", [ht, Lt + 1, Rt], 10)
+           },
+           onChangeBlockFail: tt => {
+             for (const {
+                 AA: pt
+               }
+               of tt) bt.skills.rejectBlock(pt)
+           },
+           onReceivedMessageFromServer: (tt, pt) => {
+             if ("skyblockGatedPortal" === tt) {
+               var ht;
+               const [tt, Lt] = pt;
+               return void(null === (ht = St.get(tt)) || void 0 === ht || ht.dm(Lt))
+ ... (70 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L523-L682` → after: `L10418-L10421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10418-L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10418-L10421) · [Before (L523-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L523-L682)

```diff
-           jumps_25000: {
-             title: "Spring Loaded",
-             description: "Jump 25,000 times",
-             category: "exploration",
-             progress: {
-               counter: "jumps",
-               target: 25e3
-             },
-             difficulty: "medium",
-             addedAt: "2026-12-04"
-           },
-           jumps_250000: {
-             title: "Defying Gravity",
-             description: "Jump 250,000 times",
-             category: "exploration",
-             progress: {
- ... (144 more removed lines; see GitHub link above)
+           Pm: () => {
+             var tt;
+             for (const pt of St.values()) pt.Pm();
+             Et.Pm(), null === (tt = dt) || void 0 === tt || tt.Pm(), bt.skills.Pm(), bt.quests.Pm(), bt.dailyReward.Pm(), bt.mailbox.Pm(), bt.map.Pm()
```

#### 26. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L685` → after: `L10424-L10432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10424-L10432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10424-L10432) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L685)

```diff
-       }),
+       }
+   },
+   42756: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At,
+       g: () => Rt
+     });
+     var Lt = ht(432);
+     const Rt = (0, Lt.Mb)([0, 0, -1]),
```

#### 27. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L687-L694` → after: `L10434-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10434-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10434-L10452) · [Before (L687-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L687-L694)

```diff
-         set: re
-       }],
-       Ke = oe.map((ee => {
-         let {
-           set: Qe
-         } = ee;
-         return Qe.scope
-       }));
+         name: "S",
+         bearing: (0, Lt.Mb)([0, 0, 1])
+       }, {
+         name: "E",
+         bearing: (0, Lt.Mb)([-1, 0, 0])
+       }, {
+         name: "N",
+         bearing: Rt
+       }, {
+         name: "W",
+         bearing: (0, Lt.Mb)([1, 0, 0])
+       }]
+   },
+   42748: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L696-L700` → after: `L10454-L10463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10454-L10463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10454-L10463) · [Before (L696-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L696-L700)

```diff
-     function ie(ee, Qe) {
-       var je;
-       let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const Me = null === (je = oe.find((Qe => Qe.set.scope === ee))) || void 0 === je ? void 0 : je.set;
-       return void 0 !== Me && Object.hasOwn("achievement" === le ? Me.achievements : Me.counters, Qe)
+     function Rt(tt, pt, ht) {
+       return [100 * (ht.mapMaxX - tt) / (ht.mapMaxX - ht.mapMinX), 100 * (pt - ht.mapMinZ) / (ht.mapMaxZ - ht.mapMinZ)]
+     }
+ 
+     function At(tt, pt, ht, At) {
+       const [bt, Ut] = Rt(tt, pt, At), Gt = Lt.g - ht;
+       return {
+         rotation: Gt,
+         transform: `rotate(${Gt}rad) translate(-${bt}%, -${Ut}%)`
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L703` → after: `L10466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10466) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L703)

```diff
-   39922: (ee, Qe, je) => {
+   42771: (tt, pt, ht) => {
```

#### 30. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L705-L707` → after: `L10468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10468) · [Before (L705-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L705-L707)

```diff
-       c: () => Me,
-       f: () => we,
-       h: () => Ke
+       e: () => wt
```

#### 31. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L709-L720` → after: `L10470-L10558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10470-L10558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10470-L10558) · [Before (L709-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L709-L720)

```diff
-     var le = je(37218);
-     const Me = !1,
-       ae = 12e3,
-       Re = 101,
-       ne = le.c,
-       Ye = (() => {
-         const ee = (ae / 1e3) ** (1 / (Re - 2)),
-           Qe = 1e3 / ne,
-           je = [0, 0];
-         for (let le = 2; le <= Re; le++) je.push(je[le - 1] + Math.round(Qe * ee ** (le - 2)) * ne);
-         return je
-       })();
+     var Lt = ht(900),
+       Rt = ht(97),
+       At = ht(3658),
+       bt = ht(41982),
+       Ut = ht(42776),
+       Gt = ht(864),
+       et = ht(40308),
+       kt = ht(26);
+     const mt = [.5, .75],
+       Tt = [.9, 1.1],
+       Ot = Gt.e.Di * Gt.e.playerEyeToHeightRatio;
+     class rt {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kt;
+         this.localPlayerId = tt, this.ambientLoops = pt, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
+           [0, 0, 0],
+ ... (73 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L722-L723` → after: `L10560-L10561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10560-L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10560-L10561) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L722-L723)

```diff
-     function re(ee) {
-       return ee < Re ? Ye[ee + 1] - Ye[ee] : ae
+     function Kt() {
+       return !0
```

#### 33. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L726-L727` → after: `L10564-L10565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10564-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10564-L10565) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L726-L727)

```diff
-     function oe(ee) {
-       return ee <= Re ? Ye[Math.max(ee, 1)] : Ye[Re] + (ee - Re) * ae
+     function it(tt, pt, ht, Lt) {
+       return (tt - Lt[0]) ** 2 + (pt - Lt[1]) ** 2 + (ht - Lt[2]) ** 2
```

#### 34. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L730-L760` → after: `L10568-L10574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10568-L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10568-L10574) · [Before (L730-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L730-L760)

```diff
-     function Ke(ee) {
-       let Qe;
-       if (ee >= Ye[Re]) Qe = Re + Math.floor((ee - Ye[Re]) / ae);
-       else
-         for (Qe = 1; Ye[Qe + 1] <= ee;) Qe++;
-       return {
-         level: Qe,
-         xpIntoLevel: ee - oe(Qe),
-         xpForNextLevel: re(Qe)
-       }
-     }
-     const ie = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
- ... (15 more removed lines; see GitHub link above)
+     function qt(tt, pt) {
+       tt[0] = pt[0], tt[1] = pt[1], tt[2] = pt[2]
+     }
+ 
+     function ot(tt, pt, ht, Lt) {
+       tt[0] = pt, tt[1] = ht, tt[2] = Lt
+     }
```

#### 35. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L763-L769` → after: `L10577-L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10577-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10577-L10578) · [Before (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L763-L769)

```diff
-       return Ae[function(ee) {
-         var Qe;
-         return (null !== (Qe = ie.findLast((Qe => {
-           let [, je] = Qe;
-           return ee >= je
-         }))) && void 0 !== Qe ? Qe : ie[0])[0]
-       }(ee)]
+       let [pt, ht] = tt;
+       return pt + Math.random() * (ht - pt)
```

#### 36. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L771-L786` → after: `L10580-L10581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10580-L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10580-L10581) · [Before (L771-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L771-L786)

```diff
-   },
-   39906: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Ye,
-       f: () => ne,
-       j: () => ie,
-       k: () => re,
-       o: () => Ae
-     });
-     var le = je(151),
-       Me = je(4056),
-       ae = je(4058),
-       Re = je(4052);
-     const ne = 3,
-       Ye = 64,
-       re = 20,
+     const Qt = 17,
+       Yt = Math.ceil(4.25),
```

#### 37. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L788-L789` → after: `L10583-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10583-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10583-L10653) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L788-L789)

```diff
-       Ke = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+       Dt = 6 - .3 * Math.SQRT2,
+       Mt = {
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+         lift: -.1,
+         spread: .3,
+         count: 1,
+         blendMode: At.h.Add,
+         soft: !1
+       },
+ ... (55 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L793-L804` → after: `L10657-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10657-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10657-L10661) · [Before (L793-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L793-L804)

```diff
-         unlocks: (0, le.h)(),
-         claims: (0, le.h)(),
-         counters: (0, le.h)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, le.h)(),
-         companions: (0, le.h)(),
-         announcedOutOfGame: [],
-         schema: Ke,
-         unknownFields: (0, le.h)()
+         xs: new Int32Array(Bt),
+         ys: new Int32Array(Bt),
+         zs: new Int32Array(Bt),
+         blockIds: new Uint16Array(Bt),
+         surfaceYs: new Float32Array(Bt)
```

#### 39. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L827-L840` → after: `L10666-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10666-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10666-L10687) · [Before (L827-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L827-L840)

```diff
-         this.sets = ee, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const Qe = ee.filter((ee => ee.games === Me.A));
-         if (1 !== Qe.length) throw new Error(`Expected one global achievement set, got ${Qe.length}`);
-         this.globalSet = Qe[0];
-         for (const je of ee) this.add(je);
-         for (const je of this.setsByGame.values()) je.sort(((ee, Qe) => ee.games.length - Qe.games.length))
-       }
-       add(ee) {
-         if (this.setByScope.has(ee.scope) || (0, le.i)(ee.scope)) throw new Error(`Achievement set scope ${ee.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(ee.scope, ee), ee.games !== Me.A)
-           for (const je of ee.games) {
-             var Qe;
-             const le = null !== (Qe = this.setsByGame.get(je)) && void 0 !== Qe ? Qe : [];
-             le.push(ee), this.setsByGame.set(je, le)
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = tt, this.sounds = pt, this.lava = new Uint8Array(65536), this.fluidColumn = (0, bt.q)(), this.embers = new Ut.f(Mt, Pt, Xt), this.pops = new Ut.f(Ct, gt, st), this.popSmoke = new Ut.f(jt, Ft, dt), this.smoke = new Ut.f(lt, nt, Wt), this.live = Zt(), t … [truncated]
+         for (const ht of (0, bt.i)("lava")) this.lava[ht] = 1
+       }
+       get sourceCount() {
+         return this.count
+       }
+       drawNoParticles() {
+         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
+       }
+       onAfterRender(tt, pt) {
+         this.frame++;
+         const ht = tt.particlesEnabled();
+         if (ht || this.sounds) {
+           if (this.band < 4) this.sweepBand(tt);
+           else {
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L843-L845` → after: `L10692-L10693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10692-L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10692-L10693) · [Before (L843-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L843-L845)

```diff
-       getAchievementSet(ee) {
-         var Qe;
-         return null !== (Qe = this.setByScope.get(ee)) && void 0 !== Qe ? Qe : null
+       dispose() {
+         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
```

#### 41. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L847` → after: `L10695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10695) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L847)

```diff
-       getAchievementSetsForGame(ee) {
+       reset() {
```

#### 42. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L849-L853` → after: `L10697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10697) · [Before (L849-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L849-L853)

```diff
-         return null !== (Qe = this.setsByGame.get(ee)) && void 0 !== Qe ? Qe : []
-       }
-       getModeKey(ee) {
-         var Qe, je;
-         return null !== (Qe = null === (je = this.getAchievementSetsForGame(ee)[0]) || void 0 === je ? void 0 : je.scope) && void 0 !== Qe ? Qe : ee
+         this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (tt = this.sounds) || void 0 === tt || tt.stop()
```

#### 43. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L855-L858` → after: `L10699-L10701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10699-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10699-L10701) · [Before (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L855-L858)

```diff
-       getDefinition(ee) {
-         const Qe = (0, le.j)(ee),
-           je = Qe && this.getAchievementSet(Qe.scope);
-         return je && Object.hasOwn(je.achievements, Qe.name) ? je.achievements[Qe.name] : null
+       startSweep(tt) {
+         var pt;
+         this.x0 = Math.floor(tt[0]) - 8, this.y0 = Math.floor(tt[1]) - 5, this.z0 = Math.floor(tt[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = tt[0], this.ear[1] = tt[1] + Ot, this.ear[2] = tt[2], this.feetY = tt[1], this.band = 0, null === (pt = this.sounds) || void  … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L860-L863` → after: `L10703-L10737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10703-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10703-L10737) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L860-L863)

```diff
-       getReward(ee) {
-         const Qe = (0, le.j)(ee),
-           je = Qe && this.getAchievementSet(Qe.scope);
-         return je ? (0, Me.V)(je, Qe.name) : null
+       sweepBand(tt) {
+         const {
+           ids: pt,
+           heights: ht,
+           next: Lt,
+           nearNext: Rt,
+           ear: At,
+           x0: Ut,
+           y0: Gt
+         } = this, et = this.z0 + this.band * Yt, kt = Math.min(et + Yt, this.z0 + Qt), mt = (kt - et) * Qt;
+         tt.readColumnTops(Ut, et, Ut + Qt, kt, Gt, Gt + 5 + 3 + 1, this.lava, pt, ht);
+         const Tt = tt.drawsLoweredFluidTops();
+         for (let ft = 0; ft < mt; ft++) {
+           var Ot;
+           const Gt = pt[ft];
+           if (0 === Gt) continue;
+ ... (19 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L865` → after: `L10739-L10741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10739-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10739-L10741) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L865)

```diff
-       isClaimableIn(ee, Qe) {
+       emit(tt, pt, ht) {
+         const Lt = this.count;
+         if (0 === Lt) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
```

#### 46. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L867-L869` → after: `L10743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10743) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L867-L869)

```diff
-         if (null === this.getReward(ee)) return !0;
-         const Me = null === (je = (0, le.j)(ee)) || void 0 === je ? void 0 : je.scope;
-         return void 0 !== Me && Qe.includes(Me)
+         (this.emberBudget = Nt(this.emberBudget, Lt, 3, 4, pt), this.popBudget = Nt(this.popBudget, this.nearCount, 14, .5, pt), this.smokeBudget = Nt(this.smokeBudget, Lt, 6, .6, pt), ht && this.emberBudget >= 1 && this.pickCell(tt, this.live, Lt, 0) && this.embers.emit(tt, this … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L871-L872` → after: `L10745-L10752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10745-L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10745-L10752) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L871-L872)

```diff
-       getKnownKeys(ee) {
-         return ee.filter((ee => null !== this.getDefinition(ee)))
+       pickCell(tt, pt, ht, Lt) {
+         const Rt = Math.floor(Math.random() * ht),
+           At = pt.xs[Rt],
+           bt = pt.ys[Rt],
+           Ut = pt.zs[Rt];
+         if (tt.getBlockId(At, bt, Ut) !== pt.blockIds[Rt] || 0 !== tt.getBlockId(At, bt + 1, Ut)) return !1;
+         const Gt = this.centre;
+         return Gt[0] = At + .5 + Lt * (2 * Math.random() - 1), Gt[1] = pt.surfaceYs[Rt], Gt[2] = Ut + .5 + Lt * (2 * Math.random() - 1), !0
```

#### 48. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L875-L880` → after: `L10755-L10829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10755-L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/284.js#L10755-L10829) · [Before (L875-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/284.js#L875-L880)

```diff
-     const ne = new Re(ae.d.map((ee => {
-       let {
-         set: Qe
-       } = ee;
-       return Qe
-     })).sort(((ee, Qe) => Number(Qe.games === Me.A) - Number(ee.games === Me.A) || (ee.scope < Qe.scope ? -1 : ee.scope > Qe.scope ? 1 : 0))))
+ 
+     function Nt(tt, pt, ht, Lt, Rt) {
+       return Math.min(tt + Math.min(pt / ht, Lt) * Rt, 2)
+     }
+ 
+     function wt(tt, pt) {
+       let ht;
+       const At = new yt(tt, new rt(tt, pt));
+       return {
+         onCreate(tt) {
+           ht = tt,
+             function() {
+               return "undefined" !== typeof window && (tt = (0, Rt.isMobile)(), pt = (0, Lt.b)(), tt && null !== pt && xt.has(pt));
+               var tt, pt
+             }() && At.drawNoParticles()
+         },
+ ... (59 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/285.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/285.js#L4-L6)

```diff
-   39957: (ee, Qe, je) => {
-     je.d(Qe, {
-       showInterestPopup: () => Ye
+   40201: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => Bt
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8-L13` → after: `L8-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L8-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/285.js#L8-L157) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/285.js#L8-L13)

```diff
-     je(6280);
-     var le = je(69),
-       Me = je(1638),
-       ae = je(6284),
-       Re = je(5843),
-       ne = je(1515);
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(1857),
+       bt = ht(1324),
+       Ut = ht(123),
+       Gt = ht(1418),
+       et = ht(1762),
+       kt = ht(1847),
+       mt = ht(5976),
+       Tt = ht(1679),
+       Ot = ht(5911),
+       rt = ht(1504);
+     const ft = 2;
+ 
+     function Kt(tt) {
+       return "firstPartyGame" === tt.type ? {
+ ... (134 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L16-L24` → after: `L160-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L160-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/285.js#L160-L187) · [Before (L16-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/285.js#L16-L24)

```diff
-       const ee = {
-         saved: !1
-       };
-       return Me.NotificationProvider.showCustomPopup({
-         body: Qe => (0, ne.jsx)(re, {
-           onSave: je => {
-             ee.saved = !0, (0, Re.j)(je), Qe()
-           },
-           onSkip: Qe
+       var tt;
+       const {
+         t: pt
+       } = (0, Gt.A)(), ht = (0, At.w)(), Lt = (0, Yt.t)(), Tt = (0, mt.c)({
+         refresh: !0
+       }), Ot = ht.customGamePlace;
+       if (!(0, bt.j)(Ot)) return (0, rt.jsx)(kt.NavigatePreserveSearch, {
+         to: "/"
+       });
+       const ft = Ut.d[Ot],
+         Kt = bt.c[Ot],
+         it = null !== (tt = null === Tt || void 0 === Tt ? void 0 : Tt[Ot]) && void 0 !== tt ? tt : null,
+         ot = Qt[Ot],
+         Bt = Kt.map(((tt, ht) => {
+           var Lt;
+           return {
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L26-L45` → after: `L189-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L189-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/285.js#L189-L211) · [Before (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/285.js#L26-L45)

```diff
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           ee.saved || (0, Re.m)("popup")
-         }
-       })
-     }
- 
-     function re(ee) {
-       let {
-         onSave: Qe,
-         onSkip: je
-       } = ee;
-       return (0, le.useEffect)((() => {
-         (0, Re.g)()
- ... (4 more removed lines; see GitHub link above)
+         children: [(0, rt.jsx)("div", {
+           className: "BackgroundImage",
+           style: {
+             backgroundImage: `url(/textures/games/${Ot}/${ft.largePicture}.png)`
+           }
+         }), (0, rt.jsx)("h1", {
+           className: "VisuallyHidden",
+           children: pt(ft.title)
+         }), (0, rt.jsx)("div", {
+           className: "CustomGamePlaceHeaderContainer",
+           children: (0, rt.jsx)(et.c, {
+             onClick: () => (0, kt.navigatePreserveSearch)("/"),
+             children: pt("homePage:backToGames")
+           })
+         }), !Lt && (0, rt.jsx)(It, {
+           place: Ot,
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   39981: (ee, Qe, je) => {
+   40222: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L8` → after: `L6-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L6-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L6-L151) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L6-L8)

```diff
-       e: () => rQ,
-       f: () => cQ,
-       i: () => wQ,
+       e: () => it
+     });
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(40227),
+       Ut = ht(4129),
+       Gt = ht(4137);
+     const et = new Map([
+       [Gt.db, () => ht.e(355).then((() => ht(55356))).then((tt => tt.default))]
+     ]);
+     var kt = ht(1679),
+       mt = ht(1504);
+     const Tt = new Map;
+ 
+     function Ot(tt) {
+ ... (130 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L13` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/286.js#L157-L158) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/286.js#L13)

```diff
-       u: () => iQ,
+       t: () => bt,
+       v: () => Kt,
```
